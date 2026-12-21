'use client';

import { useMemo } from 'react';
import { format, isToday, isWeekend as checkIsWeekend } from 'date-fns';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';
import { SPAN_LANE_HEIGHT } from '@/lib/cross-day-utils';

interface Task {
  id: string;
  title: string;
  status: string;
  level?: {
    id: string;
    name: string;
    value: number;
  } | null;
}

interface CalendarCellProps {
  date: Date;
  /** 日期字符串（YYYY-MM-DD），作为跨天长条层的测量锚点 */
  dateStr: string;
  isCurrentMonth: boolean;
  tasks: Task[];
  holiday?: {
    name: string;
    isHoliday: boolean;
  };
  maxVisibleTasks?: number;
  /** 需为跨天长条预留的行数（0 表示无长条经过该格子） */
  reservedLanes?: number;
  onClick?: () => void;
  onTaskClick?: (taskId: string) => void;
  onMoreClick?: () => void;
}

// 获取任务等级对应的颜色（使用 value 而非 name，支持 i18n）
function getTaskColor(level?: { name: string; value: number } | null) {
  if (!level) return 'bg-muted';
  if (level.value === 3) return 'bg-red-500';
  if (level.value === 2) return 'bg-yellow-500';
  return 'bg-gray-400';
}

export function CalendarCell({
  date,
  dateStr,
  isCurrentMonth,
  tasks,
  holiday,
  maxVisibleTasks = 4,
  reservedLanes = 0,
  onClick,
  onTaskClick,
  onMoreClick,
}: CalendarCellProps) {
  const t = useTranslations();
  const isTodayDate = isToday(date);
  const isWeekendDay = checkIsWeekend(date);

  // 判断是否是休息日（用于显示红色）
  // 优先使用节假日数据，否则使用周末判断
  const isRestDay = holiday !== undefined
    ? holiday.isHoliday  // 有节假日数据时，以数据为准
    : isWeekendDay;      // 无数据时，周末为休息日

  // 判断是否是调休工作日（周末但需要上班）
  const isAdjustedWorkday = holiday && !holiday.isHoliday && isWeekendDay;

  // 按优先级排序任务（使用 memoization）
  const sortedTasks = useMemo(() => {
    return [...tasks].sort((a, b) => {
      const aValue = a.level?.value || 0;
      const bValue = b.level?.value || 0;
      return bValue - aValue;
    });
  }, [tasks]);

  const visibleTasks = sortedTasks.slice(0, maxVisibleTasks);
  const hiddenCount = sortedTasks.length - maxVisibleTasks;

  return (
    <div
      data-cell-date={dateStr}
      className={cn(
        'min-w-[68px] min-h-[80px] sm:min-w-0 sm:min-h-[90px] lg:min-h-[120px] p-2 sm:p-2.5 border rounded-lg cursor-pointer transition-colors',
        'hover:bg-muted/50 hover:border-primary/50',
        !isCurrentMonth && 'bg-muted/20 opacity-40',
        isCurrentMonth && 'bg-card hover:shadow-sm',
        isTodayDate && 'ring-2 ring-primary ring-offset-1'
      )}
      onClick={onClick}
    >
      {/* 日期头部 */}
      <div className="flex items-start justify-between mb-1">
        <span
          className={cn(
            'inline-flex items-center justify-center w-6 h-6 text-sm rounded-full',
            !isCurrentMonth && 'text-muted-foreground',
            // 使用 isRestDay 判断是否显示红色（休息日）
            isRestDay && isCurrentMonth && !isTodayDate && 'text-red-500',
            // 调休工作日特殊标记（周末但上班）
            isAdjustedWorkday && 'text-foreground',
            isTodayDate && 'bg-primary text-primary-foreground font-bold'
          )}
        >
          {format(date, 'd')}
        </span>

        {/* 节假日标记 */}
        {holiday && (
          <span
            className={cn(
              'text-[10px] px-1 py-0.5 rounded whitespace-nowrap',
              holiday.isHoliday
                ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400'
                : 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
            )}
          >
            {holiday.name}
          </span>
        )}
      </div>

      {/* 跨天长条占位区（长条层绝对定位渲染于此） */}
      {reservedLanes > 0 && (
        <div
          data-cell-span-area={dateStr}
          style={{ height: reservedLanes * SPAN_LANE_HEIGHT + 2 }}
          aria-hidden="true"
        />
      )}

      {/* 任务列表 - 支持滚动查看更多 */}
      {tasks.length > 0 && (
        <div className="space-y-0.5 overflow-y-auto max-h-[40px] sm:max-h-[50px] lg:max-h-[70px] calendar-cell-scroll">
          {visibleTasks.map((task) => (
            <div
              key={task.id}
              className={cn(
                'text-[11px] sm:text-xs truncate px-1.5 sm:px-2 py-0.5 rounded cursor-pointer transition-colors',
                'hover:bg-muted/80',
                task.status === 'completed'
                  ? 'line-through text-muted-foreground bg-muted/30'
                  : 'text-foreground bg-muted/20'
              )}
              onClick={(e) => {
                e.stopPropagation();
                onTaskClick?.(task.id);
              }}
            >
              <span
                className={cn(
                  'inline-block w-1.5 h-1.5 rounded-full mr-0.5 sm:mr-1',
                  getTaskColor(task.level)
                )}
              />
              {task.title}
            </div>
          ))}

          {/* 更多任务提示 - 可点击打开完整任务列表 */}
          {hiddenCount > 0 && (
            <div
              className="text-[9px] sm:text-[10px] text-muted-foreground hover:text-primary px-1.5 sm:px-2 py-0.5 bg-muted/10 rounded cursor-pointer transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                onMoreClick?.();
              }}
            >
              +{hiddenCount} {t('calendar.more')}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
