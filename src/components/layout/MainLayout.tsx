'use client';

import { ReactNode, useEffect, useState } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { Footer } from './Footer';
import { SecurityBanner } from './SecurityBanner';
import { QuickCaptureButton } from '@/components/inbox/QuickCaptureButton';
import { FloatTodoButton } from '@/components/pip/FloatTodoButton';
import { TaskDetailDialog } from '@/components/task/TaskDetailDialog';
import { NotificationPermissionPrompt } from '@/components/reminder/NotificationPermissionPrompt';
import { useApplyPriorityColors } from '@/hooks/use-priority-colors';

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  // 将用户自定义的优先级颜色注入全局 CSS 变量
  useApplyPriorityColors();

  // PiP 悬浮窗请求深度编辑的任务 id（通过 CustomEvent 接收）
  const [pipDetailTaskId, setPipDetailTaskId] = useState<string | null>(null);

  // 监听 PiP 窗口的深度编辑请求（PiPManager 收到 OPEN_TASK_DETAIL 后派发）
  useEffect(() => {
    const handler = (e: Event) => {
      const taskId = (e as CustomEvent<{ taskId: string }>).detail?.taskId;
      if (taskId) setPipDetailTaskId(taskId);
    };
    window.addEventListener('pip:open-task-detail', handler);
    return () => window.removeEventListener('pip:open-task-detail', handler);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <SecurityBanner />
      <div className="flex-1 flex">
        {/* Sidebar - always rendered, visibility controlled by CSS */}
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <Header />
          <main className="flex-1 overflow-auto">
            {children}
          </main>
          <Footer />
        </div>
      </div>
      {/* 全局捕获按钮 */}
      <QuickCaptureButton />
      {/* 悬浮待办按钮 */}
      <FloatTodoButton />
      {/* 通知权限提示 */}
      <NotificationPermissionPrompt />
      {/* PiP 悬浮窗跳转的深度编辑对话框（直接进入编辑模式） */}
      {pipDetailTaskId && (
        <TaskDetailDialog
          open={!!pipDetailTaskId}
          taskId={pipDetailTaskId}
          initialEditing={true}
          onClose={() => setPipDetailTaskId(null)}
        />
      )}
    </div>
  );
}
