'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Check, Palette, RotateCcw, AlertTriangle } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  usePriorityColorsStore,
  normalizeHex,
  findPriorityColorConflicts,
  DEFAULT_PRIORITY_COLORS,
  type PriorityColors,
  type PriorityKey,
} from '@/hooks/use-priority-colors';
import { cn } from '@/lib/utils';

/** 标准预设色板 */
const PRESET_COLORS = [
  '#f43f5e', '#ef4444', '#f97316', '#f59e0b', '#84cc16',
  '#22c55e', '#14b8a6', '#0ea5e9', '#3b82f6', '#8b5cf6',
  '#a855f7', '#ec4899', '#64748b',
];

const PRIORITY_ITEMS: Array<{ key: PriorityKey; labelKey: string }> = [
  { key: 'high', labelKey: 'settings.levelHigh' },
  { key: 'medium', labelKey: 'settings.levelMedium' },
  { key: 'low', labelKey: 'settings.levelLow' },
];

export function PriorityColorManager() {
  const t = useTranslations();

  const { colors: savedColors, setColors, resetColors } = usePriorityColorsStore();
  const [draft, setDraft] = useState<PriorityColors>({ ...DEFAULT_PRIORITY_COLORS });
  const [hydrated, setHydrated] = useState(false);

  // store hydration 完成后同步一次到本地草稿
  useEffect(() => {
    if (!hydrated) {
      setDraft(savedColors);
      setHydrated(true);
    }
  }, [savedColors, hydrated]);

  /** 冲突检测：不同优先级颜色按归一化编码比较，编码完全相同视为冲突 */
  const conflicts = findPriorityColorConflicts(draft);
  const hasConflict = conflicts.length > 0;

  const updateDraft = (key: PriorityKey, hex: string) => {
    setDraft((prev) => ({ ...prev, [key]: hex }));
  };

  const handleSave = () => {
    if (hasConflict) {
      toast.error(t('settings.priorityColorConflict'));
      return;
    }
    const ok = setColors(draft);
    if (ok) {
      toast.success(t('settings.priorityColorsSaved'));
    } else {
      toast.error(t('settings.priorityColorConflict'));
    }
  };

  const handleReset = () => {
    resetColors();
    setDraft({ ...DEFAULT_PRIORITY_COLORS });
    toast.success(t('settings.priorityColorsReset'));
  };

  const conflictText = (pair: [PriorityKey, PriorityKey]) => {
    const label = (k: PriorityKey) =>
      t(PRIORITY_ITEMS.find((i) => i.key === k)?.labelKey || 'settings.levelLow');
    return `${label(pair[0])} = ${label(pair[1])}`;
  };

  const isDirty =
    normalizeHex(draft.high) !== normalizeHex(savedColors.high) ||
    normalizeHex(draft.medium) !== normalizeHex(savedColors.medium) ||
    normalizeHex(draft.low) !== normalizeHex(savedColors.low);

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('settings.priorityColors')}</CardTitle>
        <CardDescription>{t('settings.priorityColorsDesc')}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {PRIORITY_ITEMS.map(({ key, labelKey }) => {
          const normalized = normalizeHex(draft[key]);
          return (
            <div
              key={key}
              className="flex flex-col sm:flex-row sm:items-center gap-3 p-4 rounded-lg border bg-card"
            >
              {/* 名称 + 当前颜色预览 */}
              <div className="flex items-center gap-3 sm:w-36">
                <div
                  className="w-10 h-10 rounded-lg border border-border flex-shrink-0"
                  style={{ backgroundColor: draft[key] }}
                />
                <div>
                  <div className="font-medium">{t(labelKey)}</div>
                  <div className="text-xs text-muted-foreground font-mono uppercase">
                    {normalized || draft[key]}
                  </div>
                </div>
              </div>

              {/* 预设色板 + 调色板 */}
              <div className="flex flex-wrap items-center gap-2 flex-1">
                {PRESET_COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    aria-label={c}
                    className={cn(
                      'w-6 h-6 rounded-full border-2 transition-transform',
                      normalized === c
                        ? 'border-foreground scale-110'
                        : 'border-transparent hover:scale-110'
                    )}
                    style={{ backgroundColor: c }}
                    onClick={() => updateDraft(key, c)}
                  />
                ))}

                {/* 调色板自定义 */}
                <label
                  className="relative inline-flex items-center justify-center w-6 h-6 rounded-full border border-dashed border-muted-foreground/50 cursor-pointer hover:scale-110 transition-transform"
                  title={t('settings.customColor')}
                >
                  <Palette className="w-3.5 h-3.5 text-muted-foreground" />
                  <input
                    type="color"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    value={draft[key]}
                    onChange={(e) => updateDraft(key, e.target.value)}
                  />
                </label>
              </div>
            </div>
          );
        })}

        {/* 冲突提示 */}
        {hasConflict && (
          <div className="flex items-start gap-2 p-3 rounded-lg border border-destructive/50 bg-destructive/10 text-destructive text-sm">
            <AlertTriangle className="h-4 w-4 mt-0.5 flex-shrink-0" />
            <div>
              {t('settings.priorityColorConflict')}
              <div className="text-xs mt-1">
                {conflicts.map((pair) => conflictText(pair)).join('、')}
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center gap-2 pt-1">
          <Button onClick={handleSave} disabled={hasConflict || !isDirty}>
            <Check className="h-4 w-4 mr-1" />
            {t('settings.savePriorityColors')}
          </Button>
          <Button
            variant="outline"
            onClick={handleReset}
            disabled={normalizeHex(savedColors.high) === DEFAULT_PRIORITY_COLORS.high &&
              normalizeHex(savedColors.medium) === DEFAULT_PRIORITY_COLORS.medium &&
              normalizeHex(savedColors.low) === DEFAULT_PRIORITY_COLORS.low}
          >
            <RotateCcw className="h-4 w-4 mr-1" />
            {t('settings.resetPriorityColors')}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
