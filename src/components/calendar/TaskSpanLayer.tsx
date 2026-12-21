'use client';

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type RefObject,
} from 'react';
import { TaskSpanBar } from './TaskSpanBar';
import type { SpanSegment } from '@/lib/cross-day-utils';
import { SPAN_LANE_HEIGHT } from '@/lib/cross-day-utils';

// 服务端渲染退化为 useEffect，客户端用 useLayoutEffect 避免首帧错位
const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

interface PositionedSegment extends SpanSegment {
  style: CSSProperties;
}

interface TaskSpanLayerProps {
  /** 相对定位的网格包裹层 ref（长条层挂载在其内部） */
  containerRef: RefObject<HTMLDivElement | null>;
  segments: SpanSegment[];
  /** 网格日期字符串数组（与格子的 data-cell-date 一一对应） */
  gridDates: string[];
  onTaskClick?: (taskId: string) => void;
  /** 传入时长条显示完成勾选 */
  onToggle?: (taskId: string) => void;
}

/**
 * 跨天任务长条覆盖层。
 * 通过 getBoundingClientRect 实测每个格子的位置（响应式高度 / gap / 横向滚动自适应），
 * ResizeObserver 跟踪布局变化并重算。
 */
export function TaskSpanLayer({
  containerRef,
  segments,
  gridDates,
  onTaskClick,
  onToggle,
}: TaskSpanLayerProps) {
  const [positioned, setPositioned] = useState<PositionedSegment[]>([]);
  const gridDatesRef = useRef(gridDates);
  gridDatesRef.current = gridDates;

  const measure = useCallback(() => {
    const container = containerRef.current;
    if (!container || segments.length === 0) {
      setPositioned([]);
      return;
    }
    const containerRect = container.getBoundingClientRect();
    const cellRects = new Map<string, DOMRect>();
    const spanAreaRects = new Map<string, DOMRect>();
    container.querySelectorAll<HTMLElement>('[data-cell-date]').forEach((el) => {
      const date = el.getAttribute('data-cell-date');
      if (date) cellRects.set(date, el.getBoundingClientRect());
    });
    container.querySelectorAll<HTMLElement>('[data-cell-span-area]').forEach((el) => {
      const date = el.getAttribute('data-cell-span-area');
      if (date) spanAreaRects.set(date, el.getBoundingClientRect());
    });

    const dates = gridDatesRef.current;
    const result: PositionedSegment[] = [];
    for (const segment of segments) {
      const rowStartIdx = segment.gridRow * 7;
      const startRect = cellRects.get(dates[rowStartIdx + segment.colStart]);
      const endRect = cellRects.get(dates[rowStartIdx + segment.colEnd]);
      const spanArea = spanAreaRects.get(dates[rowStartIdx + segment.colStart]);
      if (!startRect || !endRect || !spanArea) continue;
      result.push({
        ...segment,
        style: {
          left: startRect.left - containerRect.left + 3,
          width: endRect.right - startRect.left - 6,
          top: spanArea.top - containerRect.top + 2 + segment.lane * SPAN_LANE_HEIGHT,
        },
      });
    }
    setPositioned(result);
  }, [containerRef, segments]);

  useIsomorphicLayoutEffect(() => {
    let raf = 0;
    let observer: ResizeObserver | null = null;

    const setup = () => {
      const container = containerRef.current;
      if (!container) return false;
      measure();
      observer = new ResizeObserver(() => measure());
      observer.observe(container);
      container.querySelectorAll<HTMLElement>('[data-cell-date]').forEach((el) => {
        observer!.observe(el);
      });
      return true;
    };

    // React 的 commit 冒泡顺序：子组件 layoutEffect 先于父级 host 元素 ref attach，
    // 初次挂载时 containerRef.current 可能为 null，用 rAF 等待 attach 后再测量
    if (!setup()) {
      raf = requestAnimationFrame(() => {
        if (!setup()) {
          raf = requestAnimationFrame(setup);
        }
      });
    }
    window.addEventListener('resize', measure);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      observer?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [measure, containerRef]);

  return (
    <div className="absolute inset-0 pointer-events-none z-10">
      {positioned.map((segment) => (
        <TaskSpanBar
          key={`${segment.taskId}-${segment.gridRow}-${segment.colStart}`}
          segment={segment}
          style={segment.style}
          onTaskClick={onTaskClick}
          onToggle={onToggle}
        />
      ))}
    </div>
  );
}
