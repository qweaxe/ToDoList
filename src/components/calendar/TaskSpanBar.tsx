'use client';

import type { CSSProperties } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { SpanSegment } from '@/lib/cross-day-utils';

function getLevelDotClass(level?: { value: number } | null): string {
  if (level?.value === 3) return 'bg-red-500';
  if (level?.value === 2) return 'bg-yellow-500';
  return 'bg-gray-400';
}

function getBarBackgroundClass(level?: { value: number } | null): string {
  if (level?.value === 3) {
    return 'bg-red-100/95 border-red-300 dark:bg-red-950/50 dark:border-red-900';
  }
  if (level?.value === 2) {
    return 'bg-amber-100/95 border-amber-300 dark:bg-amber-950/50 dark:border-amber-900';
  }
  return 'bg-muted/95 border-border';
}

interface TaskSpanBarProps {
  segment: SpanSegment;
  style: CSSProperties;
  onTaskClick?: (taskId: string) => void;
  /** 传入时显示完成勾选（周视图） */
  onToggle?: (taskId: string) => void;
}

export function TaskSpanBar({ segment, style, onTaskClick, onToggle }: TaskSpanBarProps) {
  const isCompleted = segment.status === 'completed';

  return (
    <div
      className={cn(
        'absolute h-6 min-w-[52px] px-1.5 flex items-center gap-1',
        'pointer-events-auto cursor-pointer border shadow-sm',
        'transition-shadow hover:shadow-md',
        !segment.continuesBefore && 'rounded-l-md',
        !segment.continuesAfter && 'rounded-r-md',
        getBarBackgroundClass(segment.level),
        isCompleted && 'opacity-60'
      )}
      style={style}
      title={segment.title}
      onClick={(e) => {
        e.stopPropagation();
        onTaskClick?.(segment.taskId);
      }}
    >
      {segment.continuesBefore && (
        <ChevronLeft className="h-3 w-3 flex-shrink-0 text-muted-foreground" aria-hidden />
      )}
      {onToggle ? (
        <div
          role="checkbox"
          aria-checked={isCompleted}
          tabIndex={0}
          className="flex-shrink-0 p-0.5 rounded cursor-pointer hover:bg-black/5 dark:hover:bg-white/10"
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
              isCompleted
                ? 'bg-primary border-primary text-primary-foreground'
                : 'border-input bg-background'
            )}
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
        <span
          className={cn('h-3.5 w-1 rounded-sm flex-shrink-0', getLevelDotClass(segment.level))}
          aria-hidden
        />
      )}
      <span
        className={cn(
          'text-[11px] leading-none truncate select-none',
          isCompleted && 'line-through text-muted-foreground'
        )}
      >
        {segment.title}
      </span>
      {segment.continuesAfter && (
        <ChevronRight className="h-3 w-3 flex-shrink-0 text-muted-foreground ml-auto" aria-hidden />
      )}
    </div>
  );
}
