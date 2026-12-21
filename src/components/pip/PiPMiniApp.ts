import { apiFetch } from '@/lib/api-client';
import { localDateString } from '@/lib/date-utils';
// PiP 窗口迷你应用 - 纯 vanilla JS，在 PiP 窗口的独立 document 中运行
// 不使用 React，因为 PiP 窗口无法进行 hydration

import { PipTaskItem, PipSubTask, PipCategory, PipLevel, PipStrings, DEFAULT_PIP_STRINGS } from './pip-types';
import { PipSyncChannel } from './broadcast-sync';
import { pipStyles } from './pip-styles';

export class PiPMiniApp {
  private pipWindow: Window;
  private syncChannel: PipSyncChannel;
  private strings: PipStrings = DEFAULT_PIP_STRINGS;
  private tasks: PipTaskItem[] = [];
  private categories: PipCategory[] = [];
  private levels: PipLevel[] = [];
  private date: string = '';
  private isLoading: boolean = true;
  private isPinned: boolean = true;
  /** 当前展开显示子任务的任务 id 集合（render 重建 DOM 后保持展开状态） */
  private expandedTaskIds: Set<string> = new Set();

  // DOM 元素引用
  private taskListEl: HTMLElement | null = null;
  private statsEl: HTMLElement | null = null;
  private addInputEl: HTMLInputElement | null = null;
  private addBtnEl: HTMLButtonElement | null = null;
  private categorySelectEl: HTMLSelectElement | null = null;
  private levelSelectEl: HTMLSelectElement | null = null;
  private pinBtnEl: HTMLButtonElement | null = null;

  constructor(pipWindow: Window) {
    this.pipWindow = pipWindow;
    // 独立的 BroadcastChannel 实例：
    // BroadcastChannel 不会把消息投递给发送方自己的实例，
    // 因此 PiP 侧必须持有与主窗口侧（PiPManager）不同的实例，双方才能互通。
    this.syncChannel = new PipSyncChannel();
  }

  // 初始化迷你应用：注入样式、构建 DOM、绑定事件
  init(initialIsDark: boolean = false, strings?: PipStrings) {
    const doc = this.pipWindow.document;

    // 应用当前 locale 的文案
    if (strings) this.strings = strings;

    // 应用初始主题
    if (initialIsDark) {
      doc.documentElement.classList.add('dark');
    }

    // 注入 CSS（仅一次）
    const styleEl = doc.createElement('style');
    styleEl.textContent = pipStyles;
    doc.head.appendChild(styleEl);

    // 构建 UI（语言切换时可重复调用重建）
    this.buildUI();

    // 注册 broadcast 消息处理器（仅一次）
    this.syncChannel.onMessage((message) => {
      switch (message.type) {
        case 'INIT':
          this.tasks = message.tasks;
          this.categories = message.categories;
          this.levels = message.levels;
          this.date = message.date;
          this.isLoading = false;
          if (message.isDark !== undefined) {
            this.applyTheme(message.isDark);
          }
          this.setDate(this.date);
          this.renderCategoryOptions();
          this.renderLevelOptions();
          this.render();
          break;
        case 'DATA_REFRESH':
          this.tasks = message.tasks;
          this.categories = message.categories;
          this.levels = message.levels;
          this.isLoading = false;
          this.renderCategoryOptions();
          this.renderLevelOptions();
          this.render();
          break;
        case 'STRINGS_UPDATE':
          // 用户切换语言：更新文案并重建 UI（任务数据保留）
          this.strings = message.strings;
          this.buildUI();
          this.renderCategoryOptions();
          this.renderLevelOptions();
          this.render();
          break;
        case 'TASK_TOGGLE':
          if ('newStatus' in message) {
            this.handleToggleFromMain(message.taskId, message.newStatus as string);
          }
          break;
        case 'TASK_CREATED':
          if ('task' in message) {
            this.tasks.push(message.task as PipTaskItem);
            this.render();
          }
          break;
        case 'THEME_CHANGE':
          this.applyTheme(message.isDark);
          break;
        case 'PING':
          this.syncChannel.sendToMain({ type: 'PONG' });
          break;
      }
    });

    // 通知主窗口 PiP 已准备好接收数据
    this.syncChannel.sendToMain({ type: 'PIP_READY' });

    // 同时直接 fetch API 获取数据（作为备份）
    this.fetchDailyTodos();

    // 显示加载状态
    this.renderLoading();
  }

  // 构建 UI（header/统计/任务列表/添加栏），语言切换时重建
  private buildUI() {
    const doc = this.pipWindow.document;
    const s = this.strings;

    // 设置标题
    doc.title = s.title;

    // 构建 DOM 结构
    const body = doc.body;
    body.innerHTML = '';

    // 标题栏
    const header = doc.createElement('div');
    header.className = 'pip-header';
    header.innerHTML = `
      <div class="pip-header-title">
        <svg class="pip-header-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M19 11h-1.7c0 .74.16 1.43.43 2.05.22.49.57.95 1.27.95.7 0 1.05-.46 1.27-.95.27-.62.43-1.31.43-2.05H19zm-8.5 0h-1.7c0 .74.16 1.43.43 2.05.22.49.57.95 1.27.95.7 0 1.05-.46 1.27-.95.27-.62.43-1.31.43-2.05H10.5zM21 3H3c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H3V5h18v14z"/>
        </svg>
        <span>${this.escapeHtml(s.title)}</span>
        <span class="pip-header-date" id="pip-date"></span>
      </div>
      <div class="pip-header-actions">
        <button class="pip-pin-btn pinned" id="pip-pin-btn" title="${this.escapeHtml(s.pinToggle)}">
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="14" height="14">
            <path d="M16 12V4h1V2H7v2h1v8l-2 2v2h5.2v6h1.6v-6H18v-2l-2-2z" fill="currentColor"/>
          </svg>
        </button>
      </div>
    `;
    body.appendChild(header);

    // 统计行
    const stats = doc.createElement('div');
    stats.className = 'pip-stats';
    stats.id = 'pip-stats';
    body.appendChild(stats);
    this.statsEl = stats;

    // 任务列表容器
    const taskList = doc.createElement('div');
    taskList.className = 'pip-task-list';
    taskList.id = 'pip-task-list';
    body.appendChild(taskList);
    this.taskListEl = taskList;

    // 快速添加栏（标题 + 分类/等级）
    const addBar = doc.createElement('div');
    addBar.className = 'pip-add-bar';
    addBar.innerHTML = `
      <div class="pip-add-row">
        <input class="pip-add-input" id="pip-add-input" type="text" placeholder="${this.escapeHtml(s.addPlaceholder)}" />
        <button class="pip-add-btn" id="pip-add-btn">${this.escapeHtml(s.add)}</button>
      </div>
      <div class="pip-add-row">
        <select class="pip-add-select" id="pip-category-select" title="${this.escapeHtml(s.category)}">
          <option value="">${this.escapeHtml(s.category)}</option>
        </select>
        <select class="pip-add-select" id="pip-level-select" title="${this.escapeHtml(s.priority)}">
          <option value="">${this.escapeHtml(s.priority)}</option>
        </select>
      </div>
    `;
    body.appendChild(addBar);

    // 获取元素引用
    this.addInputEl = doc.getElementById('pip-add-input') as HTMLInputElement;
    this.addBtnEl = doc.getElementById('pip-add-btn') as HTMLButtonElement;
    this.categorySelectEl = doc.getElementById('pip-category-select') as HTMLSelectElement | null;
    this.levelSelectEl = doc.getElementById('pip-level-select') as HTMLSelectElement | null;
    this.pinBtnEl = doc.getElementById('pip-pin-btn') as HTMLButtonElement;

    // 绑定置顶按钮
    this.pinBtnEl?.addEventListener('click', () => this.handlePinToggle());

    // 绑定快速添加
    this.addBtnEl?.addEventListener('click', () => this.handleCreateTask());
    this.addInputEl?.addEventListener('keydown', (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        this.handleCreateTask();
      }
    });

    // 设置日期显示
    this.setDate(this.date);
  }

  // 应用主题
  private applyTheme(isDark: boolean) {
    const html = this.pipWindow.document.documentElement;
    if (isDark) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }

  // 处理置顶按钮点击
  private handlePinToggle() {
    this.isPinned = !this.isPinned;
    if (this.pinBtnEl) {
      this.pinBtnEl.className = this.isPinned ? 'pip-pin-btn pinned' : 'pip-pin-btn unpinned';
    }
    // 通知主窗口置顶状态变化
    this.syncChannel.sendToMain({ type: 'PIN_TOGGLE', isPinned: this.isPinned });
    // 尝试 focus 窗口以恢复置顶效果
    if (this.isPinned) {
      this.pipWindow.focus();
    }
  }

  // 更新任务数据（由 PiPManager 调用）
  updateTasks(tasks: PipTaskItem[]) {
    this.tasks = tasks;
    this.isLoading = false;
    this.render();
  }

  // 设置日期
  setDate(date: string) {
    this.date = date;
    const dateEl = this.pipWindow.document.getElementById('pip-date');
    if (dateEl) {
      dateEl.textContent = date ? this.formatDateFromString(date) : this.formatDate(new Date());
    }
  }

  // 更新分类下拉选项
  private renderCategoryOptions() {
    if (!this.categorySelectEl) return;
    let html = `<option value="">${this.escapeHtml(this.strings.category)}</option>`;
    for (const cat of this.categories) {
      html += `<option value="${cat.id}">${cat.emoji || ''} ${cat.name}</option>`;
    }
    this.categorySelectEl.innerHTML = html;
  }

  // 更新等级下拉选项
  private renderLevelOptions() {
    if (!this.levelSelectEl) return;
    let html = `<option value="">${this.escapeHtml(this.strings.priority)}</option>`;
    for (const level of this.levels) {
      html += `<option value="${level.id}">${level.name}</option>`;
    }
    this.levelSelectEl.innerHTML = html;
  }

  // 渲染任务列表
  private render() {
    if (!this.taskListEl) return;

    const pending = this.tasks.filter(t => t.status === 'pending');
    const completed = this.tasks.filter(t => t.status === 'completed');

    // 更新统计
    this.renderStats(pending.length, completed.length);

    // 构建 HTML
    let html = '';

    // 待办任务
    if (pending.length > 0) {
      pending.forEach(task => {
        html += this.renderTaskItem(task);
      });
    }

    // 已完成任务
    if (completed.length > 0) {
      html += `<div style="height:1px;background:var(--pip-border);margin:8px 12px;"></div>`;
      completed.forEach(task => {
        html += this.renderTaskItem(task);
      });
    }

    // 无任务
    if (this.tasks.length === 0) {
      html = `<div class="pip-empty">${this.escapeHtml(this.strings.noTasks)}</div>`;
    }

    this.taskListEl.innerHTML = html;

    // 绑定 checkbox 事件
    const checkboxes = this.taskListEl.querySelectorAll<HTMLInputElement>('.pip-checkbox');
    checkboxes.forEach(cb => {
      cb.addEventListener('change', () => {
        const taskId = cb.dataset.id!;
        this.handleToggleTask(taskId);
      });
    });

    // 绑定标题点击展开/收起子任务
    const taskTitles = this.taskListEl.querySelectorAll<HTMLElement>('.pip-task-title[data-task-id]');
    taskTitles.forEach(titleEl => {
      titleEl.addEventListener('click', () => {
        if (!this.taskListEl) return;
        const taskId = titleEl.dataset.taskId!;
        // 更新展开状态集合，render 重建 DOM 后仍保持
        if (this.expandedTaskIds.has(taskId)) {
          this.expandedTaskIds.delete(taskId);
        } else {
          this.expandedTaskIds.add(taskId);
        }
        const subtaskList = this.taskListEl.querySelector<HTMLElement>(`.pip-subtask-list[data-task-id="${taskId}"]`);
        if (subtaskList) {
          subtaskList.style.display = this.expandedTaskIds.has(taskId) ? 'block' : 'none';
        }
      });
    });

    // 绑定子任务 checkbox 事件
    const subtaskCheckboxes = this.taskListEl.querySelectorAll<HTMLInputElement>('.pip-subtask-checkbox');
    subtaskCheckboxes.forEach(cb => {
      cb.addEventListener('change', () => {
        const taskId = cb.dataset.taskId!;
        const subtaskId = cb.dataset.subtaskId!;
        this.handleToggleSubTask(taskId, subtaskId, cb.checked);
      });
    });

    // 绑定删除按钮事件
    const deleteButtons = this.taskListEl.querySelectorAll<HTMLElement>('.pip-delete-btn');
    deleteButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const taskId = btn.dataset.taskId!;
        this.handleDeleteTask(taskId);
      });
    });

    // 绑定编辑按钮事件（跳转主窗口深度编辑）
    const editButtons = this.taskListEl.querySelectorAll<HTMLElement>('.pip-edit-btn');
    editButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const taskId = btn.dataset.taskId!;
        this.handleEditTask(taskId);
      });
    });
  }

  // 处理删除任务
  private async handleDeleteTask(taskId: string) {
    // 乐观删除：立即从列表移除
    this.tasks = this.tasks.filter(t => t.id !== taskId);
    this.expandedTaskIds.delete(taskId);
    this.render();

    try {
      const res = await apiFetch(`/api/todos/${taskId}`, {
        method: 'DELETE',
      });
      if (!res.ok) {
        // 删除失败：重新拉取数据恢复
        await this.fetchDailyTodos();
        return;
      }
      // 通知主窗口删除
      this.syncChannel.sendToMain({ type: 'TASK_DELETED', taskId });
    } catch {
      await this.fetchDailyTodos();
    }
  }

  // 处理编辑任务（跳转主窗口打开详情编辑）
  private handleEditTask(taskId: string) {
    this.syncChannel.sendToMain({ type: 'OPEN_TASK_DETAIL', taskId });
  }

  // 渲染单个任务项
  private renderTaskItem(task: PipTaskItem): string {
    const isCompleted = task.status === 'completed';
    const emoji = task.categoryEmoji || '';
    const levelLabel = task.levelValue === 3 ? 'high' : task.levelValue === 2 ? 'medium' : task.levelValue === 1 ? 'low' : '';
    const levelTag = levelLabel ? `<span class="pip-task-level ${levelLabel}">${task.levelValue === 3 ? 'H' : task.levelValue === 2 ? 'M' : 'L'}</span>` : '';

    const hasSubTasks = task.subTasks && task.subTasks.length > 0;
    const subTaskIndicator = hasSubTasks ? `<span class="pip-subtask-indicator" data-task-id="${task.id}">${task.subTasks!.filter(s => s.isDone).length}/${task.subTasks!.length}</span>` : '';
    const isExpanded = this.expandedTaskIds.has(task.id);
    const subTaskHtml = hasSubTasks ? `<div class="pip-subtask-list" data-task-id="${task.id}" style="display:${isExpanded ? 'block' : 'none'};">
      ${task.subTasks!.map(st => `
        <div class="pip-subtask-item ${st.isDone ? 'done' : ''}">
          <input type="checkbox" class="pip-subtask-checkbox" data-task-id="${task.id}" data-subtask-id="${st.id}" ${st.isDone ? 'checked' : ''} />
          <span>${this.escapeHtml(st.text)}</span>
        </div>
      `).join('')}
    </div>` : '';

    return `
      <div class="pip-task-item ${isCompleted ? 'completed' : ''} ${hasSubTasks ? 'has-subtasks' : ''}" data-task-id="${task.id}">
        <input type="checkbox" class="pip-checkbox" data-id="${task.id}" ${isCompleted ? 'checked' : ''} />
        <span class="pip-task-emoji">${emoji}</span>
        <span class="pip-task-title" data-task-id="${task.id}">${this.escapeHtml(task.title)}</span>
        ${subTaskIndicator}
        ${levelTag}
        <span class="pip-task-actions">
          <button class="pip-action-btn pip-edit-btn" data-task-id="${task.id}" title="${this.escapeHtml(this.strings.edit)}">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>
            </svg>
          </button>
          <button class="pip-action-btn pip-delete-btn" data-task-id="${task.id}" title="${this.escapeHtml(this.strings.delete)}">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
            </svg>
          </button>
        </span>
      </div>
      ${subTaskHtml}
    `;
  }

  // 渲染统计信息
  private renderStats(pending: number, completed: number) {
    if (!this.statsEl) return;
    const s = this.strings;
    this.statsEl.innerHTML = `
      <span>${pending} ${this.escapeHtml(s.pending)}</span>
      <span>${completed} ${this.escapeHtml(s.done)}</span>
    `;
  }

  // 渲染加载状态
  private renderLoading() {
    if (!this.taskListEl) return;
    this.taskListEl.innerHTML = `
      <div class="pip-loading">
        <div class="pip-loading-spinner"></div>
      </div>
    `;
  }

  // 处理 checkbox 切换
  private async handleToggleTask(taskId: string) {
    // 乐观更新：立即在本地切换状态
    const task = this.tasks.find(t => t.id === taskId);
    if (!task) return;
    const newStatus = task.status === 'completed' ? 'pending' : 'completed';
    task.status = newStatus;
    this.render();

    // 调用 API
    try {
      const res = await apiFetch('/api/todos/toggle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: taskId }),
      });
      if (!res.ok) {
        // 回滚
        task.status = newStatus === 'completed' ? 'pending' : 'completed';
        this.render();
        return;
      }
      // 通知主窗口
      this.syncChannel.sendToMain({ type: 'TASK_TOGGLE', taskId, newStatus });
    } catch {
      // 回滚
      task.status = newStatus === 'completed' ? 'pending' : 'completed';
      this.render();
    }
  }

  // 处理主窗口的 toggle 通知
  private handleToggleFromMain(taskId: string, newStatus: string) {
    const task = this.tasks.find(t => t.id === taskId);
    if (!task) return;
    task.status = newStatus as 'pending' | 'completed';
    this.render();
  }

  // 处理子任务 checkbox 切换
  private async handleToggleSubTask(taskId: string, subtaskId: string, isChecked: boolean) {
    const task = this.tasks.find(t => t.id === taskId);
    if (!task || !task.subTasks) return;

    // 乐观更新
    const subtask = task.subTasks.find(s => s.id === subtaskId);
    if (!subtask) return;
    subtask.isDone = isChecked;
    this.render();

    // 调用 API（注意：子任务更新接口仅支持 PUT）
    try {
      const res = await apiFetch(`/api/todos/${taskId}/subtask`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        // 注意：接口 schema 字段为 subTaskId（大写 T），与主窗口 useUpdateSubTask 保持一致
        body: JSON.stringify({ subTaskId: subtaskId, isDone: isChecked }),
      });
      if (res.ok) {
        // 全部子任务完成时接口会自动完成主任务，同步本地状态并通知主窗口
        const result: any = await res.json().catch(() => null);
        const serverStatus = result?.data?.status;
        if (serverStatus && serverStatus !== task.status) {
          const newStatus: 'pending' | 'completed' = serverStatus === 'completed' ? 'completed' : 'pending';
          task.status = newStatus;
          this.syncChannel.sendToMain({ type: 'TASK_TOGGLE', taskId, newStatus });
        } else {
          this.syncChannel.sendToMain({ type: 'SUBTASK_UPDATED', taskId });
        }
        this.render();
      } else {
        subtask.isDone = !isChecked;
        this.render();
      }
    } catch {
      subtask.isDone = !isChecked;
      this.render();
    }
  }

  // 处理快速创建任务
  private async handleCreateTask() {
    if (!this.addInputEl || !this.addBtnEl) return;
    const title = this.addInputEl.value.trim();
    if (!title) return;

    // 禁用按钮防止重复提交
    this.addBtnEl.disabled = true;
    this.addInputEl.value = '';

    const today = localDateString();
    const categoryId = this.categorySelectEl?.value || undefined;
    const levelId = this.levelSelectEl?.value || undefined;

    // 重置选择器
    if (this.categorySelectEl) this.categorySelectEl.value = '';
    if (this.levelSelectEl) this.levelSelectEl.value = '';

    try {
      const res = await apiFetch('/api/todos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          startDate: today,
          dueDate: today,
          priority: 0,
          categoryId,
          levelId,
        }),
      });

      if (res.ok) {
        const result: any = await res.json();
        if (result.success && result.data) {
          // 构造 PipTaskItem 发回主窗口
          const pipTask: PipTaskItem = {
            id: result.data.id,
            title: result.data.title,
            status: result.data.status === 'completed' ? 'completed' : 'pending',
            categoryEmoji: result.data.category?.emoji ?? null,
            levelValue: result.data.level?.value ?? null,
            subTasks: null,
          };
          // 通知主窗口（发完整 task 数据，不再只发 title）
          this.syncChannel.sendToMain({ type: 'TASK_CREATED', task: pipTask });
          // 本地也加入新任务
          this.tasks.push(pipTask);
          this.render();
        }
      }
    } catch {
      // 恢复输入
      this.addInputEl.value = title;
    }

    this.addBtnEl.disabled = false;
    // 仅当 PiP 窗口仍持有焦点时才把焦点还给输入框（支持连续快速添加）；
    // 用户已切到其他窗口时绝不抢回焦点，避免打断其他窗口的输入
    if (this.pipWindow.document.hasFocus()) {
      this.addInputEl.focus();
    }
  }

  // 直接从 API 获取当日任务数据
  private async fetchDailyTodos() {
    // 使用本地日历日（而非 UTC 日期，避免东八区 0-8 点查到"昨天"）
    const today = localDateString();
    try {
      const res = await apiFetch(`/api/todos/daily?date=${today}`);
      if (res.ok) {
        const result: any = await res.json();
        if (result.success && result.data) {
          const parseSubTasks = (raw: string | null | undefined): PipSubTask[] | null => {
            if (!raw) return null;
            try {
              return JSON.parse(raw).map((st: { id: string; text: string; isDone: boolean }) => ({
                id: st.id, text: st.text, isDone: st.isDone,
              }));
            } catch { return null; }
          };

          const pending: PipTaskItem[] = result.data.today.pending.map((t: any) => ({
            id: t.id,
            title: t.title,
            status: 'pending',
            categoryEmoji: t.category?.emoji ?? null,
            levelValue: t.level?.value ?? null,
            subTasks: parseSubTasks(t.subTasks),
          }));
          const completed: PipTaskItem[] = result.data.today.completed.map((t: any) => ({
            id: t.id,
            title: t.title,
            status: 'completed',
            categoryEmoji: t.category?.emoji ?? null,
            levelValue: t.level?.value ?? null,
            subTasks: parseSubTasks(t.subTasks),
          }));
          this.tasks = [...pending, ...completed];
          this.isLoading = false;
          this.render();
        }
      }

      // 兜底获取 categories 和 levels
      if (this.categories.length === 0) {
        try {
          const catRes = await apiFetch('/api/categories');
          if (catRes.ok) {
            const catResult: any = await catRes.json();
            if (catResult.success && catResult.data) {
              this.categories = catResult.data.map((c: any) => ({
                id: c.id, name: c.name, emoji: c.emoji ?? null,
              }));
              this.renderCategoryOptions();
            }
          }
        } catch {}
      }
      if (this.levels.length === 0) {
        try {
          const lvRes = await apiFetch('/api/levels');
          if (lvRes.ok) {
            const lvResult: any = await lvRes.json();
            if (lvResult.success && lvResult.data) {
              this.levels = lvResult.data.map((l: any) => ({
                id: l.id, name: l.name, value: l.value,
              }));
              this.renderLevelOptions();
            }
          }
        } catch {}
      }
    } catch {
      // API 请求失败，等待主窗口 broadcast 提供数据
    }
  }

  // HTML 转义
  private escapeHtml(text: string): string {
    const div = this.pipWindow.document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // 日期格式化（跟随用户语言）
  private formatDate(date: Date): string {
    if (this.strings.locale === 'zh') {
      return `${date.getMonth() + 1}月${date.getDate()}日`;
    }
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[date.getMonth()]} ${date.getDate()}`;
  }

  private formatDateFromString(dateStr: string): string {
    const d = new Date(dateStr + 'T12:00:00');
    return this.formatDate(d);
  }

  // 销毁迷你应用
  destroy() {
    // 关闭 PiP 侧同步通道
    this.syncChannel.close();
    this.taskListEl = null;
    this.statsEl = null;
    this.addInputEl = null;
    this.addBtnEl = null;
    this.categorySelectEl = null;
    this.levelSelectEl = null;
    this.pinBtnEl = null;
  }
}