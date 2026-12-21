'use client';

import { useMemo, useRef } from 'react';
import { startOfMonth, endOfMonth, startOfWeek, endOfWeek, addDays, isSameMonth } from 'date-fns';
import { useTranslations } from 'next-intl';
import { Skeleton } from '@/components/ui/skeleton';
import { CalendarCell } from './CalendarCell';
import { TaskSpanLayer } from './TaskSpanLayer';
import { formatDate } from '@/lib/date-utils';
import { computeSpanLayout } from '@/lib/cross-day-utils';

interface Task {
  id: string;
  title: string;
  status: string;
  startDate: string;
  dueDate: string;
  level?: {
    id: string;
    name: string;
    value: number;
  } | null;
  category?: {
    id: string;
    name: string;
    emoji?: string | null;
  } | null;
}

interface CalendarGridProps {
  year: number;
  month: number;
  tasks: Record<string, Task[]>;
  holidays?: Record<string, { name: string; isHoliday: boolean }>;
  isLoading?: boolean;
  onDateClick?: (date: string) => void;
  onTaskClick?: (taskId: string) => void;
  onMoreClick?: (date: string) => void;
  maxVisibleTasks?: number;
}

// 每行最多显示的跨天长条行数，超出的任务退回格子内常规显示
const MAX_SPAN_LANES = 3;

export function CalendarGrid({
  year,
  month,
  tasks,
  holidays,
  isLoading,
  onDateClick,
  onTaskClick,
  onMoreClick,
  maxVisibleTasks = 4,
}: CalendarGridProps) {
  const t = useTranslations();
  const gridWrapperRef = useRef<HTMLDivElement>(null);

  // 获取日历网格日期 (7x6 = 42天)
  const calendarDates = useMemo(() => {
    const firstDay = new Date(year, month - 1, 1);
    const lastDay = endOfMonth(firstDay);
    const calendarStart = startOfWeek(firstDay, { weekStartsOn: 1 });
    const calendarEnd = endOfWeek(lastDay, { weekStartsOn: 1 });

    const dates: Date[] = [];
    let currentDate = calendarStart;

    while (currentDate <= calendarEnd) {
      dates.push(new Date(currentDate));
      currentDate = addDays(currentDate, 1);
    }

    return dates;
  }, [year, month]);

  // 网格日期字符串数组（与格子一一对应）
  const gridDates = useMemo(() => calendarDates.map((date) => formatDate(date)), [calendarDates]);

  // 计算跨天任务长条布局（加载中也需要调用，保持 hooks 顺序稳定）
  const spanLayout = useMemo(
    () => computeSpanLayout(tasks, gridDates, MAX_SPAN_LANES),
    [tasks, gridDates]
  );

  // 当前月份的Date对象
  const currentMonth = useMemo(() => new Date(year, month - 1, 1), [year, month]);

  // 判断日期是否在当前月份
  const isInCurrentMonth = (date: Date) => {
    return isSameMonth(date, currentMonth);
  };

  // 星期标签
  const WEEKDAYS = [
    t('weekday.monShort'),
    t('weekday.tueShort'),
    t('weekday.wedShort'),
    t('weekday.thuShort'),
    t('weekday.friShort'),
    t('weekday.satShort'),
    t('weekday.sunShort')
  ];

  if (isLoading) {
    return (
      <div className="space-y-2">
        {/* 星期头部 */}
        <div className="grid grid-cols-7 gap-1">
          {WEEKDAYS.map((day, index) => (
            <div
              key={day}
              className={`text-center text-sm font-medium py-2 ${
                index >= 5 ? 'text-red-500' : 'text-muted-foreground'
              }`}
            >
              {t('weekday.weekPrefix')}{day}
            </div>
          ))}
        </div>
        {/* 日历骨架 */}
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: 42 }).map((_, i) => (
            <Skeleton key={i} className="h-[60px] sm:h-[80px] lg:h-[100px]" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {/* 星期头部 */}
      <div className="grid grid-cols-7 gap-1">
        {WEEKDAYS.map((day, index) => (
          <div
            key={day}
            className={`text-center text-xs sm:text-sm font-medium py-1.5 sm:py-2 ${
              index >= 5 ? 'text-red-500' : 'text-muted-foreground'
            }`}
          >
            {t('weekday.weekPrefix')}{day}
          </div>
        ))}
      </div>

      {/* 日历网格 - 移动端支持横向滚动 */}
      <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0 pb-2">
        <div ref={gridWrapperRef} className="relative min-w-[490px] sm:min-w-0">
          <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
            {calendarDates.map((date, index) => {
              const dateStr = gridDates[index];
              const dayTasks = (tasks[dateStr] || []).filter(
                (task) => !spanLayout.spannedTaskIds.has(task.id)
              );
              const holiday = holidays?.[dateStr];

              return (
                <CalendarCell
                  key={index}
                  date={date}
                  dateStr={dateStr}
                  isCurrentMonth={isInCurrentMonth(date)}
                  tasks={dayTasks}
                  holiday={holiday}
                  maxVisibleTasks={maxVisibleTasks}
                  reservedLanes={spanLayout.cellLaneCounts[dateStr] || 0}
                  onClick={() => onDateClick?.(dateStr)}
                  onTaskClick={onTaskClick}
                  onMoreClick={() => onMoreClick?.(dateStr)}
                />
              );
            })}
          </div>

          {/* 跨天任务长条覆盖层 */}
          <TaskSpanLayer
            containerRef={gridWrapperRef}
            segments={spanLayout.segments}
            gridDates={gridDates}
            onTaskClick={onTaskClick}
          />
        </div>
      </div>
    </div>
  );
}
