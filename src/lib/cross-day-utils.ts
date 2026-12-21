// 跨天任务长条（span bar）计算工具
// 月历（42 格网格）与周视图（7 列网格）共用：
// 提取跨天任务 -> 截断到网格 -> 按周行拆分片段 -> 贪心分配行（lane）避免重叠

/** 每条长条占用的行高（px）：24px 条高 + 2px 间距 */
export const SPAN_LANE_HEIGHT = 26;

/** 单个跨天任务的最小可见天数（不足则退回格子内常规显示） */
export const MIN_SPAN_VISIBLE_DAYS = 2;

export interface SpanTask {
  id: string;
  title: string;
  status: string;
  startDate: string;
  dueDate: string;
  level?: { id: string; name: string; value: number } | null;
  category?: { id: string; name: string; emoji?: string | null } | null;
}

/** 一个渲染片段：任务在某一行（周）内的连续区间 */
export interface SpanSegment {
  taskId: string;
  title: string;
  status: string;
  level?: { id: string; name: string; value: number } | null;
  category?: { id: string; name: string; emoji?: string | null } | null;
  /** 网格行索引（月历 0-5，周视图恒为 0） */
  gridRow: number;
  /** 行内起始列（0-6，含） */
  colStart: number;
  /** 行内结束列（0-6，含） */
  colEnd: number;
  /** 行内车道索引（0-based，用于避免重叠） */
  lane: number;
  /** 是否从网格外（或上一行）延续进来 */
  continuesBefore: boolean;
  /** 是否延续到网格外（或下一行） */
  continuesAfter: boolean;
}

export interface SpanLayout {
  /** 所有片段（含跨行拆分后的） */
  segments: SpanSegment[];
  /** 成功渲染为长条的任务 id 集合（格子内应过滤掉这些任务） */
  spannedTaskIds: Set<string>;
  /** 每个日期格子需要为长条预留的 lane 数 */
  cellLaneCounts: Record<string, number>;
}

/** 从 ISO 字符串中提取 YYYY-MM-DD 日期部分 */
export function getDateOnly(iso: string): string {
  return iso.length > 10 ? iso.substring(0, 10) : iso;
}

function isLaneOccupied(
  rowLanes: Map<number, [number, number][][]>,
  gridRow: number,
  lane: number,
  colStart: number,
  colEnd: number
): boolean {
  const lanes = rowLanes.get(gridRow);
  const occupied = lanes?.[lane];
  if (!occupied) return false;
  return occupied.some(([s, e]) => !(colEnd < s || colStart > e));
}

function occupyLane(
  rowLanes: Map<number, [number, number][][]>,
  gridRow: number,
  lane: number,
  colStart: number,
  colEnd: number
): void {
  let lanes = rowLanes.get(gridRow);
  if (!lanes) {
    lanes = [];
    rowLanes.set(gridRow, lanes);
  }
  if (!lanes[lane]) lanes[lane] = [];
  lanes[lane].push([colStart, colEnd]);
}

/**
 * 计算跨天任务长条布局。
 *
 * 规则：
 * - 按 startDate 与 dueDate 的日期部分是否相同判定跨天（与 estimatedDuration 无关）
 * - 区间截断到网格范围；网格内可见天数不足 MIN_SPAN_VISIBLE_DAYS 的退回格子内显示
 * - 跨行的任务拆分为多个行内片段，行内 lane 贪心分配避免重叠，超过 maxLanes 放不下的整体退回格子内
 * - 周期任务实例恒为单天，天然不会生成长条
 *
 * @param tasksByDate 按日期分组的任务（同一跨天任务会在多个日期下重复出现，内部按 id 去重）
 * @param gridDates   网格日期字符串数组（月历 42 个、周视图 7 个，均从周一列开始）
 * @param maxLanes    每行最多显示的长条行数
 */
export function computeSpanLayout(
  tasksByDate: Record<string, SpanTask[]>,
  gridDates: string[],
  maxLanes = 3
): SpanLayout {
  const empty: SpanLayout = { segments: [], spannedTaskIds: new Set(), cellLaneCounts: {} };
  if (gridDates.length === 0) return empty;

  const gridFirst = gridDates[0];
  const gridLast = gridDates[gridDates.length - 1];
  const dateIndex = new Map<string, number>();
  gridDates.forEach((date, index) => dateIndex.set(date, index));

  // 1. 按 id 去重提取跨天任务
  const seen = new Set<string>();
  const crossDayTasks: SpanTask[] = [];
  for (const date of gridDates) {
    const tasks = tasksByDate[date];
    if (!tasks) continue;
    for (const task of tasks) {
      if (seen.has(task.id) || !task.startDate || !task.dueDate) continue;
      seen.add(task.id);
      const start = getDateOnly(task.startDate);
      const end = getDateOnly(task.dueDate);
      // 与网格有交集才可能显示
      if (start !== end && start <= gridLast && end >= gridFirst) {
        crossDayTasks.push(task);
      }
    }
  }

  // 2. 截断到网格，计算可见区间；可见天数不足的跳过
  interface Prepared {
    task: SpanTask;
    visibleStart: number;
    visibleEnd: number;
    visibleDays: number;
    continuesBefore: boolean;
    continuesAfter: boolean;
  }
  const prepared: Prepared[] = [];
  for (const task of crossDayTasks) {
    const start = getDateOnly(task.startDate);
    const end = getDateOnly(task.dueDate);
    const iStart = dateIndex.get(start < gridFirst ? gridFirst : start);
    const iEnd = dateIndex.get(end > gridLast ? gridLast : end);
    if (iStart === undefined || iEnd === undefined || iEnd < iStart) continue;
    const visibleDays = iEnd - iStart + 1;
    if (visibleDays < MIN_SPAN_VISIBLE_DAYS) continue;
    prepared.push({
      task,
      visibleStart: iStart,
      visibleEnd: iEnd,
      visibleDays,
      continuesBefore: start < gridFirst,
      continuesAfter: end > gridLast,
    });
  }

  // 3. 长区间优先分配 lane，减少碎片化
  prepared.sort((a, b) => b.visibleDays - a.visibleDays || a.visibleStart - b.visibleStart);

  const segments: SpanSegment[] = [];
  const spannedTaskIds = new Set<string>();
  const rowLanes = new Map<number, [number, number][][]>();
  const columnsPerRow = 7;

  for (const item of prepared) {
    // 按周行拆分片段
    const fragments: Array<{
      gridRow: number;
      colStart: number;
      colEnd: number;
      continuesBefore: boolean;
      continuesAfter: boolean;
    }> = [];
    let idx = item.visibleStart;
    while (idx <= item.visibleEnd) {
      const gridRow = Math.floor(idx / columnsPerRow);
      const rowEndIdx = Math.min(item.visibleEnd, (gridRow + 1) * columnsPerRow - 1);
      const isFirstFragment = idx === item.visibleStart;
      const isLastFragment = rowEndIdx === item.visibleEnd;
      fragments.push({
        gridRow,
        colStart: idx % columnsPerRow,
        colEnd: rowEndIdx % columnsPerRow,
        continuesBefore: isFirstFragment ? item.continuesBefore : true,
        continuesAfter: isLastFragment ? item.continuesAfter : true,
      });
      idx = rowEndIdx + 1;
    }

    // 尝试所有片段使用同一 lane（跨行视觉更连贯）
    let fragLanes: number[] | null = null;
    for (let lane = 0; lane < maxLanes; lane++) {
      if (
        fragments.every((f) => !isLaneOccupied(rowLanes, f.gridRow, lane, f.colStart, f.colEnd))
      ) {
        fragLanes = fragments.map(() => lane);
        break;
      }
    }
    // 统一 lane 放不下时逐片段独立分配
    if (!fragLanes) {
      fragLanes = [];
      for (const f of fragments) {
        let placed = false;
        for (let lane = 0; lane < maxLanes; lane++) {
          if (!isLaneOccupied(rowLanes, f.gridRow, lane, f.colStart, f.colEnd)) {
            fragLanes.push(lane);
            placed = true;
            break;
          }
        }
        if (!placed) {
          fragLanes = null;
          break;
        }
      }
    }
    // 放不下（超过 maxLanes）则整体退回格子内显示
    if (!fragLanes) continue;

    fragments.forEach((f, i) => {
      occupyLane(rowLanes, f.gridRow, fragLanes![i], f.colStart, f.colEnd);
      segments.push({
        taskId: item.task.id,
        title: item.task.title,
        status: item.task.status,
        level: item.task.level,
        category: item.task.category,
        gridRow: f.gridRow,
        colStart: f.colStart,
        colEnd: f.colEnd,
        lane: fragLanes![i],
        continuesBefore: f.continuesBefore,
        continuesAfter: f.continuesAfter,
      });
    });
    spannedTaskIds.add(item.task.id);
  }

  // 4. 计算每个格子的 lane 占用数（用于格子内占位）
  const cellLaneCounts: Record<string, number> = {};
  for (const seg of segments) {
    const rowStartIdx = seg.gridRow * columnsPerRow;
    for (let col = seg.colStart; col <= seg.colEnd; col++) {
      const dateStr = gridDates[rowStartIdx + col];
      if (dateStr) {
        cellLaneCounts[dateStr] = Math.max(cellLaneCounts[dateStr] || 0, seg.lane + 1);
      }
    }
  }

  return { segments, spannedTaskIds, cellLaneCounts };
}
