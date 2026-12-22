// cron-parser v5 的运行时导出为 CronExpressionParser（CJS），
// 旧代码引用的 parseExpression 在 5.x 中不存在（运行时为 undefined，会静默返回空数组）
import { CronExpressionParser } from 'cron-parser';
import { addMonths, addYears, addDays, addWeeks, startOfWeek } from 'date-fns';
import { formatDate, parseDateString, isDateBefore, isDateAfter, normalizeTimeZone } from './date-utils';
import type { Frequency } from '@/types';

// ==================== Cron 表达式工具 ====================

/**
 * 解析 cron 表达式并获取指定范围内的执行日期
 * @param timeZone 可选，用户 IANA 时区。cron 的"0 点"等时刻按该时区解释；
 *                 不传时使用运行环境本地时区（服务器为 UTC）。
 */
export function getCronDates(
  cronExpr: string,
  startDate: Date,
  endDate: Date,
  timeZone?: string | null
): Date[] {
  const tz = normalizeTimeZone(timeZone);
  try {
    const interval = CronExpressionParser.parse(cronExpr, {
      // cron-parser 的 next() 严格大于 currentDate（不含等于），
      // 若直接传窗口起点会跳过首日（当天/规则起始日的实例永不生成），
      // 回退 1ms 使窗口首日 00:00 时刻被包含
      currentDate: new Date(startDate.getTime() - 1),
      endDate: endDate,
      ...(tz ? { tz } : {}),
    });

    const dates: Date[] = [];
    while (true) {
      try {
        const next = interval.next();
        dates.push(next.toDate());
      } catch {
        break;
      }
    }
    return dates;
  } catch (error) {
    console.error('Invalid cron expression:', error);
    return [];
  }
}

/**
 * 验证 cron 表达式是否有效
 */
export function isValidCronExpression(cronExpr: string): boolean {
  try {
    CronExpressionParser.parse(cronExpr);
    return true;
  } catch {
    return false;
  }
}

// ==================== 预设频率转换 ====================

/**
 * 将预设频率转换为 cron 表达式
 */
export function frequencyToCron(
  frequency: Frequency,
  interval: number = 1,
  byDay?: number[]
): string {
  switch (frequency) {
    case 'DAILY':
      // 每N天执行一次，默认在每天的0点
      return `0 0 */${interval} * *`;

    case 'WEEKLY':
      // 每周的指定几天执行
      if (byDay && byDay.length > 0) {
        // cron 中 0=周日, 1=周一... 我们的定义: 0=周日, 1=周一...
        const days = byDay.join(',');
        return `0 0 * * ${days}`;
      }
      // 无 byDay 时为"每周一次"：cron 的 `1/1` 语义是"从周一起每天"，
      // 会退化成每天执行，固定为每周一。
      // （interval > 1 的场景在 calculateOccurrenceDates 中走算术递增路径，不会进入这里）
      return '0 0 * * 1';

    case 'MONTHLY':
      // 每N个月的第1天执行
      return `0 0 1 */${interval} *`;

    case 'YEARLY':
      // 每年的1月1日执行
      return `0 0 1 1 */${interval}`;

    case 'CUSTOM':
      // 自定义，需要直接提供 cron 表达式
      throw new Error('CUSTOM frequency requires a cron expression');

    default:
      return '0 0 * * *'; // 默认每天
  }
}

/**
 * 根据周期规则计算指定时间窗口内的执行日期
 * @param timeZone 可选，用户 IANA 时区（来自请求 X-Timezone 头），
 *                 cron 时刻与周期边界均按该时区解释
 */
export function calculateOccurrenceDates(
  rule: {
    frequency: Frequency;
    interval: number;
    byDay?: number[] | null;
    cronExpr?: string | null;
    startDate: string;
    endDate?: string | null;
  },
  windowStart: Date,
  windowEnd: Date,
  timeZone?: string | null
): Date[] {
  const ruleStartDate = parseDateString(rule.startDate);
  const ruleEndDate = rule.endDate ? parseDateString(rule.endDate) : null;

  // 确定有效的开始和结束日期
  const effectiveStart = isDateAfter(ruleStartDate, windowStart) ? ruleStartDate : windowStart;
  const effectiveEnd = ruleEndDate && isDateBefore(ruleEndDate, windowEnd) ? ruleEndDate : windowEnd;

  // 如果有效范围无效，返回空数组
  if (isDateAfter(effectiveStart, effectiveEnd)) {
    return [];
  }

  // MONTHLY / YEARLY：从规则 startDate 按月/年递增，生成日期
  // 使用添月/添年语义，而非 cron 的「每月/年固定第 N 天」
  if (rule.frequency === 'MONTHLY') {
    return generateSteppedDates(
      ruleStartDate, effectiveStart, effectiveEnd,
      (o, k) => addMonths(o, k * rule.interval)
    );
  }
  if (rule.frequency === 'YEARLY') {
    return generateSteppedDates(
      ruleStartDate, effectiveStart, effectiveEnd,
      (o, k) => addYears(o, k * rule.interval)
    );
  }

  // DAILY interval>1：cron 的 `0 0 */N * *` 语义是「每月能被 N 整除的日子」，
  // 并非「每 N 天」，改为从 startDate 按天递增生成
  if (rule.frequency === 'DAILY' && rule.interval > 1) {
    return generateSteppedDates(
      ruleStartDate, effectiveStart, effectiveEnd,
      (o, k) => addDays(o, k * rule.interval)
    );
  }

  // WEEKLY interval>1：cron 的 `1/N` 语义是「一周内多个日历位」，并非「每 N 周」，
  // 改为从 startDate 按周递增生成；若指定 byDay，则在每个锚点周内展开指定星期
  if (rule.frequency === 'WEEKLY' && rule.interval > 1) {
    // includeBeforeStart：锚点本身可能落在窗口起点之前，
    // 但该锚点周的 byDay（非锚点日）仍可能落在窗口内，不能提前按窗口过滤锚点
    const anchors = generateSteppedDates(
      ruleStartDate, effectiveStart, effectiveEnd,
      (o, k) => addWeeks(o, k * rule.interval),
      true
    );
    if (!rule.byDay || rule.byDay.length === 0) {
      return anchors;
    }
    const dates: Date[] = [];
    for (const anchor of anchors) {
      const weekStart = startOfWeek(anchor, { weekStartsOn: 1 });
      for (const day of rule.byDay) {
        // byDay: 0=周日, 1=周一...6=周六；周一起始的周内偏移：周日=6，其余 day-1
        const occ = addDays(weekStart, day === 0 ? 6 : day - 1);
        if (!isDateBefore(occ, effectiveStart) && !isDateAfter(occ, effectiveEnd)) {
          dates.push(occ);
        }
      }
    }
    return dates.sort((a, b) => a.getTime() - b.getTime());
  }

  // 其余（DAILY/WEEKLY interval=1、CUSTOM）继续走 cron 路径，按用户时区解释
  let cronExpr: string;

  if (rule.frequency === 'CUSTOM' && rule.cronExpr) {
    cronExpr = rule.cronExpr;
  } else {
    cronExpr = frequencyToCron(rule.frequency, rule.interval, rule.byDay || undefined);
  }

  return getCronDates(cronExpr, effectiveStart, effectiveEnd, timeZone);
}

/**
 * 从 originDate 锚定递增生成日期序列：第 k 项 = stepFromOrigin(origin, k)（k 从 0 起），
 * 收集落在 [effectiveStart, effectiveEnd] 内的日期。
 *
 * 锚定而非链式：链式推进（current = step(current)）在月末日期会永久漂移
 * （如 1/31 每月：1/31 → 2/28 → 3/28 → 4/28…，第 3 期起漂到 28 号），
 * 锚定每次从 origin 加 k 步，月末逐次独立收敛（3/31、4/30、5/31…）。
 *
 * @param includeBeforeStart 为 true 时窗口起点之前的项也保留
 *   （供调用方在窗口过滤前先完成二次展开，如 WEEKLY>1 + byDay）
 */
function generateSteppedDates(
  originDate: Date,
  effectiveStart: Date,
  effectiveEnd: Date,
  stepFromOrigin: (origin: Date, k: number) => Date,
  includeBeforeStart = false
): Date[] {
  const dates: Date[] = [];

  // 日期字符串（YYYY-MM-DD）比较判定边界，与既有行为一致
  const effectiveStartStr = formatDate(effectiveStart);
  const effectiveEndStr = formatDate(effectiveEnd);

  // 安全上限：防止无限循环（最多 1000 次，远超正常使用）
  const MAX_ITERATIONS = 1000;

  for (let k = 0; k < MAX_ITERATIONS; k++) {
    const current = k === 0 ? new Date(originDate) : stepFromOrigin(originDate, k);
    const currentStr = formatDate(current);
    if (currentStr > effectiveEndStr) break;
    if (includeBeforeStart || currentStr >= effectiveStartStr) {
      dates.push(current);
    }
  }

  return dates;
}

// ==================== 用户友好的频率描述 ====================

/**
 * 获取频率的中文描述
 */
export function getFrequencyDescription(
  frequency: Frequency,
  interval: number = 1,
  byDay?: number[] | null
): string {
  const dayNames = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

  switch (frequency) {
    case 'DAILY':
      return interval === 1 ? '每天' : `每${interval}天`;

    case 'WEEKLY':
      if (byDay && byDay.length > 0) {
        const days = byDay.map(d => dayNames[d]).join('、');
        return `每${interval}周的${days}`;
      }
      return interval === 1 ? '每周' : `每${interval}周`;

    case 'MONTHLY':
      return interval === 1 ? '每月' : `每${interval}个月`;

    case 'YEARLY':
      return interval === 1 ? '每年' : `每${interval}年`;

    case 'CUSTOM':
      return '自定义周期';

    default:
      return '未知频率';
  }
}

// ==================== 快速预设 ====================

export const QUICK_PRESETS = [
  { label: '每天', frequency: 'DAILY' as Frequency, interval: 1 },
  { label: '工作日', frequency: 'WEEKLY' as Frequency, interval: 1, byDay: [1, 2, 3, 4, 5] },
  { label: '周末', frequency: 'WEEKLY' as Frequency, interval: 1, byDay: [0, 6] },
  { label: '每周', frequency: 'WEEKLY' as Frequency, interval: 1 },
  { label: '每月', frequency: 'MONTHLY' as Frequency, interval: 1 },
  { label: '每年', frequency: 'YEARLY' as Frequency, interval: 1 },
];
