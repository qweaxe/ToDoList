/**
 * 周期任务同步服务
 *
 * 根据 RecurrenceRule 自动生成周期任务实例
 *
 * 模板/实例语义：
 * - 模板任务：recurrenceRuleId = rule.id 且 parentRuleId IS NULL（用户创建的那条）
 * - 实例：recurrenceRuleId = rule.id 且 parentRuleId = rule.id（sync 生成的）
 * - 查重按 recurrenceRuleId + 用户时区日历日 + title：模板本身即为首个日期的
 *   "实例"，不再重复生成（模板与首日实例并存显示的 bug）
 * - 模板任务完成后仍是模板（JOIN/查询不看 status），规则不会停摆；
 *   停止生成只能通过规则的 isActive 开关
 */

import { getDb } from '@/lib/db';
import { getD1Client, IS_EDGE } from '@/lib/d1';
import { calculateOccurrenceDates } from '@/lib/cron-utils';
import { formatDate, zonedDateString, localDayStart } from '@/lib/date-utils';
import { parseDateString } from '@/lib/date-utils';
import type { Frequency } from '@/types';

// 将周期任务发生日期格式化为日历日字符串：
// cron 路径生成的 Date 是"用户时区墙钟时刻"，必须按同一时区格式化才能得到正确的日历日；
// 算术递增路径生成的 Date 本身即 UTC 零点表示的日历日，无时区参数时按运行环境格式化（既有行为）。
function occurrenceDateString(d: Date, timeZone?: string | null): string {
  return timeZone ? zonedDateString(d, timeZone) : formatDate(d);
}

// 查重键：title 与"用户时区日历日"拼接（\u0000 分隔避免标题含 ∅ 时碰撞）
function occurrenceKey(title: string, dateStr: string): string {
  return `${title}\u0000${dateStr}`;
}

/**
 * 同步周期任务 - D1 原生 SQL 实现（生产环境）
 */
async function syncRecurringTasksD1(
  windowStart: Date,
  windowEnd: Date,
  userId: string,
  timeZone?: string | null
): Promise<{ created: number; skipped: number }> {
  const result = { created: 0, skipped: 0 };

  try {
    const d1 = await getD1Client();

    // 单次 JOIN 查询：获取所有活跃规则及其模板任务（避免 N+1）
    // 模板 = recurrenceRuleId 指向规则且 parentRuleId IS NULL；不看 status：
    // 模板被完成后规则继续生成（否则规则停摆），且已生成的实例不再被误当模板繁衍
    const rows = await d1.all<{
      rule_id: string; rule_freq: string; rule_interval: number;
      rule_byDay: string | null; rule_cron: string | null;
      rule_start: string; rule_end: string | null;
      todo_id: string | null; todo_title: string | null; todo_desc: string | null;
      todo_categoryId: string | null; todo_levelId: string | null;
      todo_priority: number | null; todo_isMilestone: number | null;
    }>(
      `SELECT rr.id as rule_id, rr.frequency as rule_freq, rr.interval as rule_interval,
              rr.byDay as rule_byDay, rr.cronExpr as rule_cron,
              rr.startDate as rule_start, rr.endDate as rule_end,
              t.id as todo_id, t.title as todo_title, t.description as todo_desc,
              t.categoryId as todo_categoryId, t.levelId as todo_levelId,
              t.priority as todo_priority, t.isMilestone as todo_isMilestone
       FROM recurrence_rules rr
       LEFT JOIN todos t ON t.recurrenceRuleId = rr.id AND t.parentRuleId IS NULL
       WHERE rr.isActive = 1 AND rr.userId = ?`,
      userId
    );

    // 将扁平结果重组为 rule → todos 结构
    const rulesMap = new Map<string, {
      id: string; frequency: string; interval: number;
      byDay: string | null; cronExpr: string | null;
      startDate: string; endDate: string | null;
      todos: Array<{ id: string; title: string; description: string | null; categoryId: string | null; levelId: string | null; priority: number; isMilestone: boolean }>;
    }>();

    for (const row of rows) {
      if (!rulesMap.has(row.rule_id)) {
        rulesMap.set(row.rule_id, {
          id: row.rule_id,
          frequency: row.rule_freq,
          interval: row.rule_interval,
          byDay: row.rule_byDay,
          cronExpr: row.rule_cron,
          startDate: row.rule_start,
          endDate: row.rule_end,
          todos: [],
        });
      }
      if (row.todo_id && row.todo_title) {
        rulesMap.get(row.rule_id)!.todos.push({
          id: row.todo_id,
          title: row.todo_title,
          description: row.todo_desc,
          categoryId: row.todo_categoryId,
          levelId: row.todo_levelId,
          priority: row.todo_priority ?? 0,
          isMilestone: Boolean(row.todo_isMilestone),
        });
      }
    }

    for (const rule of rulesMap.values()) {
      if (rule.todos.length === 0) continue;

      const ruleEndDate = rule.endDate ? new Date(rule.endDate) : null;
      const effectiveEnd = ruleEndDate && ruleEndDate < windowEnd ? ruleEndDate : windowEnd;

      const byDayArray = rule.byDay ? JSON.parse(rule.byDay) : null;
      const occurrenceDates = calculateOccurrenceDates(
        {
          frequency: rule.frequency as Frequency,
          interval: rule.interval,
          byDay: byDayArray,
          cronExpr: rule.cronExpr,
          // 规则起始/结束日按用户时区取日历日：
          // D1 存储为 ISO UTC，直接 substring(0,10) 截取对非 UTC 用户会错一天
          startDate: zonedDateString(rule.startDate, timeZone),
          endDate: rule.endDate ? zonedDateString(rule.endDate, timeZone) : null,
        },
        windowStart,
        effectiveEnd,
        timeZone
      );

      // 一次性拉取该规则全部任务的 (title, dueDate)，内存按用户时区日历日查重：
      // 模板与其生成的实例同日同标题时不再重复生成（模板即首个日期的实例）
      const existingRows = await d1.all<{ title: string; dueDate: string }>(
        `SELECT title, dueDate FROM todos WHERE recurrenceRuleId = ? AND userId = ?`,
        rule.id, userId
      );
      const existingSet = new Set(
        existingRows.map((r) => occurrenceKey(r.title, zonedDateString(r.dueDate, timeZone)))
      );

      for (const templateTodo of rule.todos) {
        for (const occurrenceDate of occurrenceDates) {
          const dateStr = occurrenceDateString(occurrenceDate, timeZone); // YYYY-MM-DD

          if (existingSet.has(occurrenceKey(templateTodo.title, dateStr))) {
            result.skipped++;
            continue;
          }

          // 创建新任务实例
          // INSERT OR IGNORE：依赖唯一索引 idx_todos_rule_date_title(recurrenceRuleId, dueDate, title)，
          // 并发场景下唯一冲突被静默跳过（幂等）；唯一索引对 recurrenceRuleId 为 NULL 的手动任务不生效
          const id = crypto.randomUUID();
          // 实例日期 = 用户时区当日零点对应的 UTC 时刻（替代 UTC 零点，
          // 与 daily 查询边界 localDayStart 语义一致，非 UTC 时区用户日期不再错位）
          const occISO = localDayStart(dateStr, timeZone).toISOString();
          const now = new Date().toISOString();
          const insertRes = await d1.run(
            `INSERT OR IGNORE INTO todos (id, title, description, status, startDate, dueDate,
             categoryId, levelId, priority, isMilestone, isCycleTask,
             recurrenceRuleId, parentRuleId, userId, createdAt, updatedAt)
             VALUES (?, ?, ?, 'pending', ?, ?, ?, ?, ?, ?, 1, ?, ?, ?, ?, ?)`,
            id, templateTodo.title, templateTodo.description ?? null,
            occISO, occISO,
            templateTodo.categoryId ?? null, templateTodo.levelId ?? null,
            templateTodo.priority, templateTodo.isMilestone ? 1 : 0,
            rule.id, rule.id, userId, now, now
          );
          // 统计口径：meta.changes=0 表示被 OR IGNORE 静默忽略（并发唯一冲突），计 skipped
          if (insertRes?.meta?.changes === 0) {
            result.skipped++;
          } else {
            result.created++;
            // 写入内存查重集：同一规则多模板/后续循环不再对同日同标题重复插入
            existingSet.add(occurrenceKey(templateTodo.title, dateStr));
          }
        }
      }
    }

    return result;
  } catch (error) {
    console.error('Sync recurring tasks (D1) error:', error);
    return result;
  }
}

/**
 * 同步周期任务
 * 检查所有激活的周期规则，为缺失的日期生成任务实例
 *
 * @param windowStart 时间窗口开始日期
 * @param windowEnd 时间窗口结束日期
 * @param userId 用户ID，仅同步该用户的规则
 */
export async function syncRecurringTasks(
  windowStart: Date,
  windowEnd: Date,
  userId: string,
  timeZone?: string | null
): Promise<{ created: number; skipped: number }> {
  if (IS_EDGE) {
    return syncRecurringTasksD1(windowStart, windowEnd, userId, timeZone);
  }

  const result = { created: 0, skipped: 0 };

  try {
    const db = await getDb();
    // 获取该用户所有激活的周期规则及其模板任务
    // 模板 = parentRuleId IS NULL；不看 status：模板完成后仍是模板，规则不会停摆
    const activeRules = await db.recurrenceRule.findMany({
      where: {
        isActive: true,
        userId,
      },
      include: {
        todos: {
          where: {
            parentRuleId: null,
          },
        },
      },
    });

    for (const rule of activeRules) {
      // 跳过没有模板任务的规则
      if (rule.todos.length === 0) continue;

      // 计算规则的有效结束日期
      const ruleEndDate = rule.endDate;
      const effectiveEnd = ruleEndDate && ruleEndDate < windowEnd ? ruleEndDate : windowEnd;

      // 计算此规则在时间窗口内的执行日期
      const byDayArray = rule.byDay ? JSON.parse(rule.byDay) : null;

      const occurrenceDates = calculateOccurrenceDates(
        {
          frequency: rule.frequency as Frequency,
          interval: rule.interval,
          byDay: byDayArray,
          cronExpr: rule.cronExpr,
          // 规则起始/结束日按用户时区取日历日（运行环境为 UTC 时按 UTC 截取会错一天）
          startDate: zonedDateString(rule.startDate, timeZone),
          endDate: rule.endDate ? zonedDateString(rule.endDate, timeZone) : null,
        },
        windowStart,
        effectiveEnd,
        timeZone
      );

      // 一次性拉取该规则全部任务做内存查重（与 D1 路径语义一致）：
      // 模板与其生成的实例同日同标题时不再重复生成（模板即首个日期的实例）
      const existingTodos = await db.todo.findMany({
        where: { recurrenceRuleId: rule.id, userId },
        select: { title: true, dueDate: true },
      });
      const existingSet = new Set(
        existingTodos.map((r) => occurrenceKey(r.title, zonedDateString(r.dueDate, timeZone)))
      );

      // 为每个模板任务和每个执行日期创建任务实例
      for (const templateTodo of rule.todos) {
        for (const occurrenceDate of occurrenceDates) {
          const dateStr = occurrenceDateString(occurrenceDate, timeZone);

          if (existingSet.has(occurrenceKey(templateTodo.title, dateStr))) {
            result.skipped++;
            continue;
          }

          // 实例日期 = 用户时区当日零点对应的 UTC 时刻（与查询边界 localDayStart 语义一致）
          const occISO = localDayStart(dateStr, timeZone);

          try {
            await db.todo.create({
              data: {
                title: templateTodo.title,
                description: templateTodo.description,
                status: 'pending',
                startDate: occISO,
                dueDate: occISO,
                categoryId: templateTodo.categoryId,
                levelId: templateTodo.levelId,
                priority: templateTodo.priority,
                isMilestone: templateTodo.isMilestone,
                isCycleTask: true,
                recurrenceRuleId: rule.id,
                parentRuleId: rule.id,
                userId,
              },
            });
            result.created++;
            existingSet.add(occurrenceKey(templateTodo.title, dateStr));
          } catch (error) {
            // 并发插入撞唯一索引（idx_todos_rule_date_title）时静默跳过（幂等）；
            // 其他错误（字段超长等）记录日志后上抛，不吞
            if (String(error).includes('UNIQUE')) {
              result.skipped++;
              continue;
            }
            console.error('Failed to create recurring task instance:', error);
            throw error;
          }
        }
      }
    }

    return result;
  } catch (error) {
    console.error('Sync recurring tasks error:', error);
    return result;
  }
}

/**
 * 同步指定日期的周期任务
 */
export async function syncDate(date: Date, userId: string, timeZone?: string | null): Promise<{ created: number; skipped: number }> {
  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);

  const endOfDay = new Date(date);
  endOfDay.setHours(23, 59, 59, 999);

  return syncRecurringTasks(startOfDay, endOfDay, userId, timeZone);
}
