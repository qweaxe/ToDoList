/// <reference types="bun-types" />
/**
 * 周期任务实例存量去重脚本（一次性，配合唯一索引 idx_todos_rule_date_title）
 *
 * 背景：历史并发（PiP 悬浮窗 + 主窗口同时触发 sync）导致生产 D1 的 todos 表
 * 存在重复行，直接 CREATE UNIQUE INDEX 会失败。
 *
 * 唯一索引键（recurrenceRuleId, dueDate, title）：查重键为 recurrenceRuleId，
 * 涵盖模板（parentRuleId IS NULL）与实例（parentRuleId = rule.id）——
 * 模板本身即首个日期的"实例"，同日同标题不再重复生成。
 *
 * 保留规则：每组重复中模板优先保留；无模板时保留 createdAt 最晚的实例
 *（并列时 id 较大者），删除更早的。手动任务（recurrenceRuleId 为 NULL）
 * 不参与唯一约束，本脚本不触碰。
 *
 * 用法（bun 运行，不加新依赖，使用 bun 内置 sqlite）：
 *   bun scripts/dedup-recurrence-instances.ts <sqlite-db-path>            # dry-run（默认）：只读统计 + 输出待删明细 + 可执行 SQL
 *   bun scripts/dedup-recurrence-instances.ts <sqlite-db-path> --apply    # 实际执行删除（不可逆，先备份）
 *
 * 生产 D1：dry-run 输出的 SQL 在 D1 控制台执行（顺序：删旧索引 → 去重 → 建新唯一索引）。
 * 本地开发库：直接 --apply 对 SQLite 文件执行。
 */

import { Database } from 'bun:sqlite';

// ---------- 可执行 SQL（dry-run 输出、--apply 执行，同一段） ----------

// 待删明细（每组重复中优先级较低的行；供人工审核）
// 保留优先级：模板（parentRuleId IS NULL）> createdAt 最晚 > id 较大
const SELECT_VICTIMS_SQL = `
SELECT id, parentRuleId, title, dueDate, status, createdAt
FROM (
  SELECT id, parentRuleId, title, dueDate, status, createdAt,
         ROW_NUMBER() OVER (
           PARTITION BY recurrenceRuleId, dueDate, title
           ORDER BY (parentRuleId IS NULL) DESC, createdAt DESC, id DESC
         ) AS rn
  FROM todos
  WHERE recurrenceRuleId IS NOT NULL
)
WHERE rn > 1
ORDER BY dueDate, title, createdAt`;

// 只读统计：重复组数与涉及的行数
const STATS_SQL = `
SELECT COUNT(*) AS dup_groups, COALESCE(SUM(c - 1), 0) AS rows_to_delete
FROM (
  SELECT COUNT(*) AS c
  FROM todos
  WHERE recurrenceRuleId IS NOT NULL
  GROUP BY recurrenceRuleId, dueDate, title
  HAVING c > 1
)`;

// 删除语句（幂等：重复执行第二次无行可删）
const DELETE_SQL = `
DELETE FROM todos
WHERE recurrenceRuleId IS NOT NULL
  AND id IN (
    SELECT id FROM (
      SELECT id,
             ROW_NUMBER() OVER (
               PARTITION BY recurrenceRuleId, dueDate, title
               ORDER BY (parentRuleId IS NULL) DESC, createdAt DESC, id DESC
             ) AS rn
      FROM todos
      WHERE recurrenceRuleId IS NOT NULL
    )
    WHERE rn > 1
  )`;

// 删除旧表达式索引（键为 parentRuleId，已被新索引取代）
const DROP_OLD_INDEX_SQL = `
DROP INDEX IF EXISTS idx_todos_rule_date_title`;

// 建唯一索引（去重完成后执行；建失败说明仍有重复，回到 dry-run 排查）
const CREATE_INDEX_SQL = `
CREATE UNIQUE INDEX IF NOT EXISTS idx_todos_rule_date_title
    ON todos(recurrenceRuleId, dueDate, title)`;

// ---------- 主流程 ----------

function printUsageAndExit(code = 1): never {
  console.error('用法: bun scripts/dedup-recurrence-instances.ts <sqlite-db-path> [--apply]');
  process.exit(code);
}

const args = process.argv.slice(2);
const apply = args.includes('--apply');
const dbPath = args.find((a) => !a.startsWith('--'));
if (!dbPath) printUsageAndExit();

// 注意：显式传入 options 对象时 bun 不会套用默认标志，
// dry-run 必须显式 readonly；--apply 需显式 readwrite（不 create，防误建空库）
const db = new Database(dbPath, apply ? { readwrite: true } : { readonly: true });

interface DupStats {
  dup_groups: number;
  rows_to_delete: number;
}

interface VictimRow {
  id: string;
  parentRuleId: string;
  title: string;
  dueDate: string;
  status: string;
  createdAt: string;
}

try {
  // 1. 只读统计
  const stats = (db.query(STATS_SQL).get() ?? {
    dup_groups: 0,
    rows_to_delete: 0,
  }) as DupStats;
  console.log(`重复组数: ${stats.dup_groups}，待删除行数: ${stats.rows_to_delete}`);

  // 2. 待删明细（人工审核）
  const victims = db.query(SELECT_VICTIMS_SQL).all() as unknown as VictimRow[];

  if (victims.length === 0) {
    console.log('无重复数据，可直接切换唯一索引。');
  } else {
    for (const v of victims) {
      console.log(
        `  将删除: id=${v.id} rule=${v.parentRuleId} title="${v.title}" dueDate=${v.dueDate} status=${v.status} createdAt=${v.createdAt}`
      );
    }
  }

  // 3. 输出可执行 SQL（生产 D1 在控制台执行）
  console.log('\n以下 SQL 用于生产 D1 控制台（顺序：删旧索引 → 去重 → 建新唯一索引）：\n');
  console.log('-- ① 删除旧表达式索引（键为 parentRuleId）');
  console.log(DROP_OLD_INDEX_SQL.trim() + ';');
  console.log('\n-- ② 去重（模板优先保留；无模板时保留 createdAt 最晚的行）');
  console.log(DELETE_SQL.trim() + ';');
  console.log('\n-- ③ 建新唯一索引');
  console.log(CREATE_INDEX_SQL.trim() + ';');

  // 4. --apply：对本地 SQLite 实际执行
  if (apply) {
    db.run(DROP_OLD_INDEX_SQL);
    const deleted = db.run(DELETE_SQL).changes;
    db.run(CREATE_INDEX_SQL);
    console.log(`\n[--apply] 已删除 ${deleted} 行，唯一索引已切换。`);
  } else {
    console.log('\n[dry-run] 未执行任何写操作。确认无误后追加 --apply（或对生产 D1 执行上述 SQL）。');
  }
} finally {
  db.close();
}
