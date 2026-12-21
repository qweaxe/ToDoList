'use client';

import type { CSSProperties } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { SpanSegment } from '@/lib/cross-day-utils';
import { priorityColorVar } from '@/hooks/use-priority-colors';

interface TaskSpanBarProps {
  segment: SpanSegment;
  style: CSSProperties;
  onTaskClick?: (taskId: string) => void;
  /** 传入时显示完成勾选（周视图） */
  onToggle?: (taskId: string) => void;
}

export function TaskSpanBar({ segment, style, onTaskClick, onToggle }: TaskSpanBarProps) {
  const isCompleted = segment.status === 'completed';
  const color = priorityColorVar(segment.level);

  return (
    <div
      className={cn(
        'absolute h-6 min-w-[52px] px-1.5 flex items-center gap-1',
        'pointer-events-auto cursor-pointer border shadow-sm text-white',
        'transition-shadow hover:shadow-md',
        !segment.continuesBefore && 'rounded-l-md',
        !segment.continuesAfter && 'rounded-r-md',
        isCompleted && 'opacity-60'
      )}
      style={{ ...style, backgroundColor: color, borderColor: color }}
      title={segment.title}
      onClick={(e) => {
        e.stopPropagation();
        onTaskClick?.(segment.taskId);
      }}
    >
      {segment.continuesBefore && (
        <ChevronLeft className="h-3 w-3 flex-shrink-0 text-white/70" aria-hidden />
      )}
      {onToggle ? (
        <div
          role="checkbox"
          aria-checked={isCompleted}
          tabIndex={0}
          className="flex-shrink-0 p-0.5 rounded cursor-pointer hover:bg-black/10"
          onClick={(e) => {
            e.stopPropagation();
            onToggle(segment.taskId);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              e.stopPropagation();
              onToggle(segment.taskId);
            }
          }}
        >
          <span
            className={cn(
              'block h-3.5 w-3.5 rounded border flex items-center justify-center',
              isCompleted ? 'bg-white border-white' : 'border-white/90 bg-transparent'
            )}
            style={isCompleted ? { color } : undefined}
          >
            {isCompleted && (
              <svg
                viewBox="0 0 12 12"
                className="h-2.5 w-2.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="M2.5 6.5 5 9l4.5-5.5" />
              </svg>
            )}
          </span>
        </div>
      ) : (
        <span className="h-3.5 w-1 rounded-sm flex-shrink-0 bg-white/90" aria-hidden />
      )}
      <span
        className={cn(
          'text-[11px] leading-none truncate select-none',
          isCompleted && 'line-through text-white/70'
        )}
      >
        {segment.title}
      </span>
      {segment.continuesAfter && (
        <ChevronRight className="h-3 w-3 flex-shrink-0 text-white/70 ml-auto" aria-hidden />
      )}
    </div>
  );
}
