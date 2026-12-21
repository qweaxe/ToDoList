'use client';

import { useEffect } from 'react';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface PriorityColors {
  high: string;
  medium: string;
  low: string;
}

export type PriorityKey = 'high' | 'medium' | 'low';

/**
 * 优先级默认颜色（按等级值：高=3 / 中=2 / 低=1）
 */
export const DEFAULT_PRIORITY_COLORS: PriorityColors = {
  high: '#F43F5E', // rose
  medium: '#8B5CF6', // violet
  low: '#0EA5E9', // sky
};

/**
 * 归一化十六进制颜色编码：统一小写、6 位、补 #。
 * 非法输入返回空字符串（用于比较时视为不相等）。
 */
export function normalizeHex(hex: string): string {
  if (typeof hex !== 'string') return '';
  let h = hex.trim().replace(/^#/, '').toLowerCase();
  if (h.length === 3 && /^[0-9a-f]{3}$/.test(h)) {
    h = h
      .split('')
      .map((c) => c + c)
      .join('');
  }
  if (!/^[0-9a-f]{6}$/.test(h)) return '';
  return `#${h}`;
}

/**
 * 检测优先级颜色冲突（按归一化后的编码比较）。
 * 返回冲突的优先级键对列表；无冲突返回 null。
 */
export function findPriorityColorConflicts(colors: PriorityColors): Array<[PriorityKey, PriorityKey]> {
  const keys: PriorityKey[] = ['high', 'medium', 'low'];
  const normalized = keys.map((k) => normalizeHex(colors[k]));
  const conflicts: Array<[PriorityKey, PriorityKey]> = [];
  for (let i = 0; i < keys.length; i++) {
    for (let j = i + 1; j < keys.length; j++) {
      if (normalized[i] && normalized[i] === normalized[j]) {
        conflicts.push([keys[i], keys[j]]);
      }
    }
  }
  return conflicts;
}

/**
 * 根据任务等级返回 CSS 颜色变量引用（SSR 安全，无 hydration mismatch）。
 */
export function priorityColorVar(level?: { value: number } | null): string {
  if (level?.value === 3) return 'var(--priority-high)';
  if (level?.value === 2) return 'var(--priority-medium)';
  return 'var(--priority-low)';
}

interface PriorityColorsState {
  colors: PriorityColors;
  /** 设置颜色（按归一化编码校验重复，冲突时返回 false 且不修改） */
  setColors: (colors: PriorityColors) => boolean;
  /** 恢复默认颜色 */
  resetColors: () => boolean;
}

export const usePriorityColorsStore = create<PriorityColorsState>()(
  persist(
    (set) => ({
      colors: { ...DEFAULT_PRIORITY_COLORS },
      setColors: (next) => {
        if (findPriorityColorConflicts(next).length > 0) {
          return false;
        }
        set({
          colors: {
            high: normalizeHex(next.high) || DEFAULT_PRIORITY_COLORS.high,
            medium: normalizeHex(next.medium) || DEFAULT_PRIORITY_COLORS.medium,
            low: normalizeHex(next.low) || DEFAULT_PRIORITY_COLORS.low,
          },
        });
        return true;
      },
      resetColors: () => {
        set({ colors: { ...DEFAULT_PRIORITY_COLORS } });
        return true;
      },
    }),
    {
      name: 'todo-list-priority-colors',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

/**
 * 将当前优先级颜色写入 documentElement 的 CSS 变量。
 * 在应用顶层（MainLayout）挂载一次即可全局生效。
 */
export function useApplyPriorityColors(): void {
  const colors = usePriorityColorsStore((s) => s.colors);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--priority-high', colors.high);
    root.style.setProperty('--priority-medium', colors.medium);
    root.style.setProperty('--priority-low', colors.low);
  }, [colors]);
}
