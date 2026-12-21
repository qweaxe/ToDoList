// PiP 悬浮窗数据类型定义

// 精简任务结构 - 只传输必要字段，减少跨窗口数据量
export interface PipTaskItem {
  id: string;
  title: string;
  status: 'pending' | 'completed';
  categoryEmoji: string | null;
  levelValue: number | null; // 3=高, 2=中, 1=低
  subTasks: PipSubTask[] | null;
}

// 精简子任务结构
export interface PipSubTask {
  id: string;
  text: string;
  isDone: boolean;
}

// 精简分类结构
export interface PipCategory {
  id: string;
  name: string;
  emoji: string | null;
}

// 精简等级结构
export interface PipLevel {
  id: string;
  name: string;
  value: number; // 3=高, 2=中, 1=低
}

// 主窗口 → PiP 窗口的消息
export type MainToPipMessage =
  | { type: 'INIT'; tasks: PipTaskItem[]; date: string; categories: PipCategory[]; levels: PipLevel[]; isDark: boolean }
  | { type: 'TASK_TOGGLE'; taskId: string; newStatus: string }
  | { type: 'TASK_CREATED'; task: PipTaskItem }
  | { type: 'DATA_REFRESH'; tasks: PipTaskItem[]; categories: PipCategory[]; levels: PipLevel[] }
  | { type: 'STRINGS_UPDATE'; strings: PipStrings }
  | { type: 'THEME_CHANGE'; isDark: boolean }
  | { type: 'PING' };

// PiP 窗口 → 主窗口的消息
export type PipToMainMessage =
  | { type: 'PIP_READY' }
  | { type: 'TASK_TOGGLE'; taskId: string; newStatus: string }
  | { type: 'TASK_CREATED'; task: PipTaskItem }
  | { type: 'TASK_DELETED'; taskId: string }
  | { type: 'SUBTASK_UPDATED'; taskId: string }
  | { type: 'OPEN_TASK_DETAIL'; taskId: string }
  | { type: 'PIP_CLOSED' }
  | { type: 'PONG' }
  | { type: 'PIN_TOGGLE'; isPinned: boolean };

// PiP 窗口文案（由主窗口按当前 locale 构造后注入，实现跟随用户语言）
export interface PipStrings {
  /** 窗口/标题栏标题 */
  title: string;
  /** 置顶按钮提示 */
  pinToggle: string;
  /** 添加输入框占位符 */
  addPlaceholder: string;
  /** 添加按钮文本 */
  add: string;
  /** 分类选择器标签 */
  category: string;
  /** 优先级选择器标签 */
  priority: string;
  /** 无任务提示 */
  noTasks: string;
  /** 统计：待办 */
  pending: string;
  /** 统计：已完成 */
  done: string;
  /** 编辑按钮提示 */
  edit: string;
  /** 删除按钮提示 */
  delete: string;
  /** 日期显示语言 */
  locale: 'zh' | 'en';
}

// PiP 窗口默认文案（英文兜底）
export const DEFAULT_PIP_STRINGS: PipStrings = {
  title: 'Todo List',
  pinToggle: 'Toggle pin',
  addPlaceholder: 'Add a task...',
  add: 'Add',
  category: 'Category',
  priority: 'Priority',
  noTasks: 'No tasks today',
  pending: 'pending',
  done: 'done',
  edit: 'Edit task',
  delete: 'Delete task',
  locale: 'en',
};

// 所有消息类型
export type SyncMessage = MainToPipMessage | PipToMainMessage;

// BroadcastChannel 名称
export const SYNC_CHANNEL_NAME = 'todo-pip-sync';