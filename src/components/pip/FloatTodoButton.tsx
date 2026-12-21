'use client';

import { useState, useCallback, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { PictureInPicture2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useQueryClient } from '@tanstack/react-query';
import { useDailyTodos } from '@/hooks/use-todos';
import { useCategories } from '@/hooks/use-categories';
import { useLevels } from '@/hooks/use-levels';
import { useViewStore } from '@/hooks/use-view-store';
import { useLocale } from 'next-intl';
import { cn } from '@/lib/utils';
import { PiPManager, getPipManager } from './PiPManager';
import { PipCategory, PipLevel, PipStrings } from './pip-types';
import { todoToPipTask } from './broadcast-sync';
import { FloatingPanel } from './FloatingPanel';

// 将 Category 数据转换为 PipCategory
function categoryToPipCategory(cat: { id: string; name: string; emoji: string | null }): PipCategory {
  return { id: cat.id, name: cat.name, emoji: cat.emoji };
}

// 将 Level 数据转换为 PipLevel
function levelToPipLevel(level: { id: string; name: string; value: number }): PipLevel {
  return { id: level.id, name: level.name, value: level.value };
}

// 按当前语言构造 PiP 窗口文案
function buildPipStrings(t: ReturnType<typeof useTranslations>, locale: string): PipStrings {
  return {
    title: t('windowTitle'),
    pinToggle: t('pinToggle'),
    addPlaceholder: t('addPlaceholder'),
    add: t('add'),
    category: t('category'),
    priority: t('priority'),
    noTasks: t('noTasks'),
    pending: t('pending'),
    done: t('done'),
    edit: t('edit'),
    delete: t('delete'),
    locale: locale === 'zh' ? 'zh' : 'en',
  };
}

// 悬浮待办按钮 - 触发 PiP 窗口或回退浮动面板
export function FloatTodoButton() {
  const t = useTranslations('pip');
  const locale = useLocale();
  const queryClient = useQueryClient();
  const { selectedDate, pipWindowOpen, floatingPanelOpen, setPipWindowOpen, setFloatingPanelOpen } = useViewStore();

  const { data: dailyData } = useDailyTodos(selectedDate);
  const { data: categoriesData } = useCategories();
  const { data: levelsData } = useLevels();
  const [isPipSupported, setIsPipSupported] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  // 检测 PiP API 支持（hydration 后）
  useEffect(() => {
    setIsHydrated(true);
    setIsPipSupported(PiPManager.isSupported());
  }, []);

  // 打开 PiP 窗口
  const handleOpenPip = useCallback(async () => {
    if (!isPipSupported) {
      // 非 Chrome 浏览器：切换浮动面板
      setFloatingPanelOpen(!floatingPanelOpen);
      return;
    }

    // Chrome 116+：打开/关闭 PiP 窗口
    if (pipWindowOpen) {
      getPipManager().closePipWindow();
      setPipWindowOpen(false);
      return;
    }

    // 准备初始数据
    const tasks = dailyData?.data?.today?.pending
      ? [
          ...dailyData.data.today.pending.map(todoToPipTask),
          ...dailyData.data.today.completed.map(todoToPipTask),
        ]
      : [];

    const categories = categoriesData?.data?.map(categoryToPipCategory) ?? [];
    const levels = levelsData?.data?.map(levelToPipLevel) ?? [];

    // 按当前语言构造 PiP 窗口文案
    const pipStrings = buildPipStrings(t, locale);

    const manager = getPipManager();
    const success = await manager.openPipWindow(
      queryClient,
      tasks,
      categories,
      levels,
      selectedDate,
      pipStrings,
      () => setPipWindowOpen(false) // PiP 关闭回调
    );

    if (success) {
      setPipWindowOpen(true);
    }
  }, [isPipSupported, pipWindowOpen, floatingPanelOpen, dailyData, categoriesData, levelsData, selectedDate, queryClient, setPipWindowOpen, setFloatingPanelOpen, t, locale]);

  // 当主窗口数据变化时，向 PiP 窗口推送更新
  useEffect(() => {
    if (!pipWindowOpen || !isPipSupported) return;
    const manager = getPipManager();
    if (!manager.isOpen()) return;

    const tasks = dailyData?.data?.today?.pending
      ? [
          ...dailyData.data.today.pending.map(todoToPipTask),
          ...dailyData.data.today.completed.map(todoToPipTask),
        ]
      : [];

    const categories = categoriesData?.data?.map(categoryToPipCategory) ?? [];
    const levels = levelsData?.data?.map(levelToPipLevel) ?? [];

    manager.sendDataRefresh(tasks, categories, levels);
  }, [dailyData, categoriesData, levelsData, pipWindowOpen, isPipSupported]);

  // 语言切换时，若 PiP 窗口开着，动态更新其文案（无需关闭重开）
  useEffect(() => {
    if (!pipWindowOpen || !isPipSupported) return;
    const manager = getPipManager();
    if (!manager.isOpen()) return;
    manager.sendStringsUpdate(buildPipStrings(t, locale));
  }, [locale, pipWindowOpen, isPipSupported, t]);

  // 主窗口刷新时确保 PiP 状态同步
  useEffect(() => {
    const manager = getPipManager();
    if (pipWindowOpen && !manager.isOpen()) {
      setPipWindowOpen(false);
    }
  }, [pipWindowOpen, setPipWindowOpen]);

  // hydration 未完成时不渲染
  if (!isHydrated) return null;

  return (
    <>
      {/* 悬浮按钮 */}
      <Button
        variant={pipWindowOpen || floatingPanelOpen ? 'destructive' : 'default'}
        size="icon"
        className={cn(
          'fixed bottom-6 left-6 md:bottom-8 md:left-8',
          'h-14 w-14 rounded-full shadow-lg',
          'z-40',
          'transition-colors',
        )}
        onClick={handleOpenPip}
        title={isPipSupported
          ? pipWindowOpen ? t('closePip') : t('openPip')
          : floatingPanelOpen ? t('closePanel') : t('openPanel')
        }
      >
        {pipWindowOpen || floatingPanelOpen
          ? <X className="h-6 w-6" />
          : <PictureInPicture2 className="h-6 w-6" />
        }
      </Button>

      {/* 非 Chrome 浏览器的回退浮动面板 */}
      {!isPipSupported && floatingPanelOpen && <FloatingPanel />}
    </>
  );
}