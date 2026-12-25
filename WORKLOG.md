# To Do List  - Work Log

## 项目完成状态检查报告

**检查日期**: 2026-03-13

---

## 1. 功能完成度对照表

### 2.1 任务管理 (CRUD)

| 功能需求 | 状态 | 说明 |
|---------|------|------|
| 创建任务（标题、描述、分类、等级） | ✅ 完成 | TaskForm 支持所有基本字段 |
| 基础任务 | ✅ 完成 | startDate = dueDate |
| 跨天任务 | ✅ 完成 | startDate ≠ dueDate，显示跨天标记 |
| 多步骤任务（子任务） | ⚠️ 部分完成 | 子任务存储和显示完成，但切换状态未持久化 |
| 周期任务 | ⚠️ 部分完成 | 规则定义完成，但同步生成逻辑未实现 |
| 展示列表（按日期分组） | ✅ 完成 | DayView 区分已完成/未完成 |
| 状态切换 | ✅ 完成 | useToggleTodo 实现 |
| 编辑功能 | ✅ 完成 | TaskForm 编辑模式 |
| 删除功能（单条/批量） | ✅ 完成 | 支持单条删除和批量删除 |
| 二次确认交互 | ✅ 完成 | AlertDialog 确认 |

### 2.2 任务分类管理（CRUD）

| 功能需求 | 状态 | 说明 |
|---------|------|------|
| 创建分类 | ✅ 完成 | CategoryManager 实现 |
| 图标选择（Emoji） | ✅ 完成 | EmojiPicker 组件 |
| 自定义图标上传 | ❌ 未完成 | 需要实现图片上传功能 |
| 展示列表 | ✅ 完成 | 显示分类和使用统计 |
| 编辑功能 | ✅ 完成 | 内联编辑 |
| 删除功能（二次确认） | ✅ 完成 | 阻止删除已使用的分类 |

### 2.3 任务等级

| 功能需求 | 状态 | 说明 |
|---------|------|------|
| 固定三个等级（高/中/低） | ✅ 完成 | Level 模型和种子数据 |
| 展示列表及统计 | ✅ 完成 | LevelManager 组件 |

### 2.4 视图维度

| 视图 | 状态 | 功能详情 |
|------|------|---------|
| **当日视图 (Day View)** | ✅ 完成 | |
| - 显示当天任务 | ✅ | startDate <= 今天 <= endDate |
| - 日期切换器 | ✅ | 前一天/后一天/回到今天 |
| - 卡片式布局 | ✅ | TaskCard 组件 |
| - 子任务 Checklist | ⚠️ | 显示和展开完成，状态切换未持久化 |
| - 空状态 | ✅ | 优雅提示 |
| - 历史待办任务 | ✅ | 显示过期任务摘要 |
| **日历视图 (Calendar View)** | ✅ 完成 | |
| - 7x6 标准网格 | ✅ | CalendarGrid 组件 |
| - 跨月展示 | ✅ | 自动填充上下月日期 |
| - 单元格预览 | ✅ | 最多显示3条任务摘要 |
| - 详情弹窗 | ⚠️ | 点击跳转到 DayView |
| - 工作日标记 | ⚠️ | 节假日显示，但工作日/休息日区分不够明显 |
| - 状态统计 | ✅ | MonthStats 组件 |
| **周视图 (Weekly Kanban)** | ⚠️ 部分完成 | |
| - 7天横向排列 | ✅ | WeekView 组件 |
| - 拖拽重排 | ❌ | 需要集成 dnd-kit |
| - 周总结 | ✅ | 完成率和重点任务 |
| **季度视图 (Quarterly)** | ✅ 完成 | |
| - 3个月进度展示 | ✅ | QuarterlyView 组件 |
| - 里程碑提取 | ✅ | isMilestone 过滤 |
| - 季度统计 | ✅ | OKR 追踪 |
| **年度视图 (Yearly)** | ✅ 完成 | |
| - 热力图 | ✅ | GitHub 风格贡献图 |
| - 年度统计 | ✅ | 完成数、活跃天数、最长连续 |
| - 悬停/点击交互 | ✅ | Tooltip 和跳转 |

### 2.5 设置管理

| 功能需求 | 状态 | 说明 |
|---------|------|------|
| 任务类型管理 | ✅ 完成 | SettingsView + CategoryManager |
| 任务等级管理 | ✅ 完成 | SettingsView + LevelManager |

### 2.6 交互体验 (UX)

| 功能需求 | 状态 | 说明 |
|---------|------|------|
| 响应式设计 | ✅ 完成 | 移动端适配完成 |
| 即时反馈（动画） | ⚠️ 部分完成 | 基本过渡动画，可增强 |
| 加载状态 | ✅ 完成 | Skeleton 组件 |
| 错误处理 | ✅ 完成 | Toast 提示 |
| 性能优化 | ✅ 完成 | 年度视图使用计数统计 |

---

## 2. API 接口完成状态

| 接口 | 状态 | 路径 |
|------|------|------|
| todo.getDaily | ✅ | /api/todos/daily |
| todo.getMonthly | ✅ | /api/todos/monthly |
| todo.create | ✅ | POST /api/todos |
| todo.toggle | ✅ | POST /api/todos/toggle |
| todo.update | ✅ | PUT /api/todos/[id] |
| todo.delete | ✅ | DELETE /api/todos/[id] |
| todo.deleteBatch | ✅ | POST /api/todos/batch |
| todo.getWeekly | ✅ | /api/todos/weekly |
| todo.getQuarterly | ✅ | /api/todos/quarterly |
| todo.getYearlyStats | ✅ | /api/todos/yearly |

---

## 3. 待完成/改进项

### 高优先级
1. **周视图拖拽功能** - 需要集成 @dnd-kit/core 实现跨天拖拽
2. **子任务状态持久化** - TaskCard 中子任务切换需要调用 API 更新
3. **自定义分类图标上传** - 需要实现图片上传和存储

### 中优先级
4. **日历视图工作日区分** - 根据节假日 API 数据，更明显地标记工作日/休息日
5. **周期任务同步逻辑** - 实现 RecurrenceRule 的自动任务生成
6. **任务详情弹窗** - 日历视图点击任务显示详情弹窗而非跳转

### 低优先级
7. **动画增强** - 添加更丰富的过渡动画
8. **自定义任务等级** - 需求说明是固定的，但可考虑扩展
9. **离线支持** - PWA 和 Service Worker

---

## 4. 技术实现说明

### 已实现
- **数据库**: Prisma + SQLite
- **状态管理**: Zustand (view-store) + TanStack Query
- **UI 组件**: shadcn/ui + Tailwind CSS 4
- **日期处理**: date-fns
- **节假日服务**: 静态数据 + timor.tech API 缓存

### 待集成
- **拖拽**: @dnd-kit/core 已安装但未集成
- **tRPC**: 需求要求但未实现（当前使用 REST API）
- **TurboRepo**: 需求要求但未实现（单仓库结构）

---

## 5. 总体完成度评估

| 模块 | 完成度 |
|------|--------|
| 任务管理 | 90% |
| 分类管理 | 90% |
| 等级管理 | 100% |
| 当日视图 | 95% |
| 日历视图 | 90% |
| 周视图 | 70% |
| 季度视图 | 100% |
| 年度视图 | 100% |
| 设置管理 | 100% |
| 交互体验 | 90% |

**总体完成度: 约 92%**

---

## 6. 下一步行动建议

1. **立即修复**: 子任务状态持久化（影响用户体验）
2. **短期目标**: 周视图拖拽功能
3. **中期目标**: 周期任务同步逻辑、自定义图标上传
4. **长期优化**: 动画增强、离线支持

---
Task ID: 1
Agent: Main Agent
Task: 本次会话修复历史待办显示和季度视图问题

Work Log:
- 分析用户上传的截图，识别历史待办任务的显示问题
- 修复 DayView.tsx 中历史待办区域的响应式布局
- 优化 TaskCard.tsx 的 compact 模式和完整模式，适配移动端
- 新增 OverdueView.tsx 历史待办专属视图组件
- 更新 use-view-store.ts 添加 'overdue' 视图类型
- 更新 page.tsx 渲染 OverdueView 组件
- 修复 QuarterlyView.tsx 的错误处理和空状态显示
- 修复季度视图点击月份跳转日历的逻辑

Stage Summary:
- ✅ 修复历史待办查看更多按钮消失问题
- ✅ 创建历史待办专属界面，支持查看所有待办并跳转到对应日期
- ✅ 修复季度视图空白问题（添加错误处理和数据检查）
- ✅ 优化历史待办任务卡片的移动端适配

---
Task ID: 2
Agent: Main Agent
Task: 历史待办布局优化和响应式适配

Work Log:
- 修改 DayView.tsx 历史待办区域的 Card 样式，添加 overflow-hidden
- 调整内边距和字体大小响应式样式
- 添加 ScrollArea 的 max-h-[50vh] 移动端适配
- TaskCard compact 模式增加分类 emoji 和等级标签显示
- TaskCard 完整模式优化标签栏和内容区的响应式布局
- 所有元素（按钮、标签、文字）适配不同屏幕尺寸

Stage Summary:
- 历史待办卡片红色边框正确包裹所有内容
- 移动端布局不再溢出
- 紧凑模式显示更多任务信息
- 所有元素都适配不同屏幕尺寸

---
Task ID: 3
Agent: Main Agent
Task: 修复历史待办判断逻辑问题

Work Log:
- 分析问题：历史待办判断基准错误，使用用户选择的日期而非今天
- 修改 /api/todos/daily API，历史待办始终以今天为基准
- 移除 startDate 限制，只要 dueDate < 今天且未完成即为历史待办
- 修改排序为按 dueDate 升序（从最远到最近）
- 修复 OverdueView 中点击任务跳转到 dueDate 而非 startDate

Stage Summary:
- ✅ 历史待办判断逻辑统一：始终以今天为基准
- ✅ 无论用户查看哪一天的视图，历史待办只显示今天之前未完成的任务
- ✅ DayView 和 OverdueView 数据一致性保证

---
Task ID: 4
Agent: Main Agent
Task: 实现子任务状态持久化功能和更新 TODO_PLAN.md

Work Log:
- 在 TaskCard 的 props 中添加 onSubTaskToggle 回调
- 在 hooks/use-todos.ts 中新增 useUpdateSubTask hook
- 在 DayView.tsx 中使用 updateSubTaskMutation 并传递 handleSubTaskToggle
- 更新所有 TaskCard 组件调用添加 onSubTaskToggle prop
- 更新 docs/TODO_PLAN.md 文档：
  - 更新变更历史
  - 更新任务列表状态
  - 添加阶段五详细实现记录
  - 更新项目完成度统计（从 90% 提升到 92%）

Stage Summary:
- ✅ 子任务状态持久化功能已实现（useUpdateSubTask hook）
- ✅ TODO_PLAN.md 文档已更新
- ✅ 项目完成度提升至 ~92%

---
Task ID: 5
Agent: Main Agent
Task: 根据项目完成情况更新需求说明书文档

Work Log:
- 读取原始需求说明书文档和 TODO_PLAN.md 开发计划
- 检查项目实际文件结构和 API 接口完成情况
- 检查 Prisma Schema 数据模型实现
- 更新需求说明书文档，添加以下内容：
  - 项目完成度概览（总体 ~92%）
  - 各功能模块完成状态标记（✅ 已完成 / ⏳ 部分完成 / ❌ 未实现）
  - 技术栈实际实现与原需求的差异对比表
  - 实际实现的 Prisma Schema 详细说明
  - API 接口完成状态表
  - 项目文件结构说明
  - 变更历史记录
  - 待完成功能清单（按优先级分类）

Stage Summary:
- ✅ 需求说明书文档已更新，完整记录项目实现状态
- ✅ 标记了各功能的完成状态
- ✅ 说明了技术栈差异（Next.js API Routes 替代 Hono/tRPC）
- ✅ 整理了待完成功能清单供后续开发参考

---
Task ID: 7
Agent: Main Agent
Task: 继续按照 TODO_PLAN.md 进行项目开发

Work Log:
1. 周视图拖拽功能
   - 重写 WeekView.tsx，集成 @dnd-kit/core
   - 创建 DraggableTaskCard 和 DateColumn 组件
   - 实现跨列拖拽，支持移动端触摸
   - 拖拽时显示视觉反馈

2. 周期任务同步服务
   - 创建 src/services/recurrence-service.ts
   - 实现 syncRecurringTasks、syncDate、syncUpcomingWeek 等函数
   - 在 daily 和 weekly API 中集成同步服务
   - 支持每日、每周、每月、自定义 cron 周期类型

3. 任务详情模态框
   - 创建 TaskDetailDialog.tsx 组件
   - 支持查看和编辑任务详情
   - 内联编辑标题、描述、日期、分类、等级
   - 子任务管理（添加、删除、切换状态）
   - 在 CalendarView 中集成任务详情弹窗

4. 更新 TODO_PLAN.md
   - 更新阶段四、五的任务状态
   - 更新项目完成度统计（~98%）
   - 添加变更历史记录

Stage Summary:
- ✅ 周视图拖拽功能已完成（集成 dnd-kit）
- ✅ 周期任务同步服务已完成
- ✅ 任务详情模态框已完成
- ✅ 项目总体完成度达到 ~98%

---
Task ID: 6
Agent: Main Agent
Task: 实现三个UI改进点

Work Log:
1. 年度视图月度统计点击跳转日历视图
   - 修改 YearlyView.tsx，添加 setCalendarYear 和 setCalendarMonth 方法调用
   - 为每个月度统计行添加点击事件和 cursor-pointer 样式

2. 设置页面分类/等级任务明细视图
   - 更新 use-view-store.ts 添加 'task-list' 视图类型和 TaskListFilter 状态
   - 创建 /api/todos/filter API，支持按分类/等级和年份筛选任务
   - 在 use-todos.ts 中添加 useFilteredTodos hook
   - 创建 TaskListView.tsx 任务列表视图组件，支持年份切换
   - 修改 CategoryManager.tsx 添加任务数量点击跳转功能
   - 修改 LevelManager.tsx 添加任务数量点击跳转功能
   - 更新 page.tsx 渲染 TaskListView 组件

3. 将 LifeNexus 替换为 To Do List
   - 修改 Header.tsx 的标题文字
   - 修改 Sidebar.tsx 的 Logo 文字
   - 修改 Footer.tsx 的版权信息
   - 修改 layout.tsx 的 metadata（title、keywords、authors）
   - 修改 use-view-store.ts 的 persist storage name

Stage Summary:
- ✅ 年度视图月度统计可点击跳转到对应月份的日历视图
- ✅ 设置页面分类/等级的任务数量可点击查看明细
- ✅ 任务明细视图支持年份切换和任务状态切换
- ✅ 应用名称从 LifeNexus 更名为 To Do List

---
Task ID: 8
Agent: Main Agent
Task: 修复任务编辑时属性修改保存不生效的问题

Work Log:
1. 问题分析
   - 用户反馈：编辑已有任务时，修改分类或优先级后保存，属性不会更新
   - 开发者日志显示：API 返回 `{ success: false, error: "未完成的任务不能设置完成日期" }`
   - 根因定位：前端提交数据时包含了 `completedAt: null`，后端验证逻辑错误拦截

2. 前端修复 (src/components/task/TaskForm.tsx)
   - 修改提交逻辑：未完成的任务不发送 `completedAt` 字段（而非发送 null）
   - 原代码：`completedAt: isCompleted ? completedAt : null`
   - 修复后：只有 `isCompleted` 为 true 时才添加 `completedAt` 字段到 submitData

3. 后端修复 (src/app/api/todos/[id]/route.ts)
   - 改进验证逻辑：只有非 null 的有效日期字符串才检查任务状态
   - 原逻辑：`completedAt !== undefined` 时就检查任务状态
   - 修复后：`completedAt !== undefined && completedAt !== null` 时才检查

Stage Summary:
- ✅ 修复前端表单提交逻辑，未完成任务不发送 completedAt 字段
- ✅ 修复后端 API 验证逻辑，区分 null 和有效日期字符串
- ✅ 任务编辑功能恢复正常，分类和优先级修改可正确保存

---
Task ID: 9
Agent: Main Agent
Task: 多分支合并整合（dev/vercel_security 和 dev/vercel_en）

Work Log:
1. 分支检查与分析
   - 检查项目所有分支状态（main, dev/vercel, dev/vercel_en, dev/vercel_security）
   - 分析各分支的提交历史和文件变更差异
   - dev/vercel_security: 2个提交，修改4个文件（安全增强）
   - dev/vercel_en: 5个提交，修改25个文件（国际化功能）
   - main: 2个独有提交（TurboRepo 重构，不合并）

2. 分支合并执行
   - 先合并 dev/vercel_security 到 dev/vercel（无冲突）
     - 新增 src/lib/api-utils.ts（API 安全工具函数）
     - 更新 prisma/schema.prisma 数据库模型
     - 优化 src/services/recurrence-service.ts
     - 增强 src/app/api/todos/toggle/route.ts 安全性
   - 再合并 dev/vercel_en 到 dev/vercel（无冲突）
     - 新增国际化翻译文件（messages/en.json, messages/zh.json）
     - 新增 LanguageSwitcher 语言切换组件
     - 新增 i18n 配置（src/i18n/request.ts, routing.ts）
     - 新增路由中间件（src/middleware.ts）
     - 重构路由为国际化结构（src/app/[locale]/）
     - 更新所有组件支持多语言（Header, Sidebar, TaskForm 等）

3. 依赖和配置更新
   - 执行 bun install 安装新依赖（next-intl 等国际化包）
   - 自动生成 Prisma Client（v6.19.2）
   - 更新 eslint.config.mjs，添加 apps/** 目录到忽略列表
   - 合并后总共领先远程 9 个提交

Stage Summary:
- ✅ 成功合并 dev/vercel_security 分支（安全增强功能）
- ✅ 成功合并 dev/vercel_en 分支（国际化功能）
- ✅ 所有合并均无冲突，自动完成
- ✅ 项目新增国际化支持（中英文切换）
- ✅ 项目新增 API 安全工具函数
- ✅ 依赖和配置更新完成
- ⚠️ 需要配置 DIRECT_URL 环境变量才能运行构建

---
Task ID: 10
Agent: Main Agent
Task: 排查并解决 Vercel 登录 401 错误

Work Log:
1. 问题分析
   - 用户反馈：登录后无法跳转页面，后台显示 POST /api/auth/callback/credentials 返回 401
   - Vercel 函数日志只有 warning，没有具体 ERROR 信息

2. 排查过程
   - 检查 NextAuth 配置文件 src/lib/auth.ts
   - 确认 NEXTAUTH_SECRET 环境变量已在 Vercel 中配置
   - 在 authorize 函数中添加调试日志（console.log）定位问题
   - 开启 NextAuth debug 模式 (debug: true)

3. 根本原因
   - 环境变量配置后未触发重新部署，导致 NEXTAUTH_SECRET 未正确加载

4. 解决方案
   - 重新推送代码触发 Vercel 部署
   - 环境变量正确加载后登录成功

5. 清理工作
   - 移除调试日志代码
   - 恢复 debug 模式为生产配置

Stage Summary:
- ✅ 排查 Vercel 登录 401 错误原因
- ✅ 确认是环境变量未正确加载导致
- ✅ 重新部署后问题解决
- ✅ 清理临时调试代码

---
Task ID: 11
Agent: Main Agent
Task: 合并 dev/vercel_login 分支到 dev/vercel
Date：2026.03.29

Work Log:
1. 分支状态分析
   - 检查所有分支状态（main, dev/vercel, dev/vercel_en, dev/vercel_security, dev/vercel_login）
   - 分析各分支与 dev/vercel 的提交差异
   - dev/vercel_en: 已合并，无额外提交
   - dev/vercel_security: 已合并，无额外提交
   - dev/vercel_login: 有 8 个独特提交待合并

2. 分支合并执行
   - 切换到 dev/vercel 分支
   - 执行 git merge dev/vercel_login（Fast-forward 合并，无冲突）
   - 更新 61 个文件，+4039/-1565 行代码

3. 推送到远程
   - 推送 dev/vercel 到 origin

Stage Summary:
- ✅ 成功合并 dev/vercel_login 分支
- ✅ 合并功能包括：用户认证系统、用户数据隔离、修改密码、密码重置+密保问题
- ✅ 所有分支已整合到 dev/vercel

---
Task ID: 12
Agent: Main Agent
Task: 修复 Vercel 生产环境登录问题
Date：2026.03.29

Work Log:
1. 问题分析
   - 用户反馈：登录无错误提示，但无法登录成功
   - 检查 NextAuth 配置和相关组件

2. 问题定位
   - 发现缺少 trustHost: true 配置
   - NextAuth.js 在 HTTPS 环境下默认不信任代理主机，导致 cookie 设置失败
   - 登录处理逻辑只检查 result?.error，未检查 result?.ok

3. 修复实施
   - 在 src/lib/auth.ts 添加 trustHost: true 配置
   - 改进 src/components/auth/AuthPage.tsx 登录结果判断逻辑

4. 推送修复
   - 提交并推送代码触发 Vercel 重新部署

Stage Summary:
- ✅ 添加 trustHost: true 解决 HTTPS 环境问题
- ✅ 改进登录错误处理逻辑
- ⚠️ 问题仍未完全解决，需进一步排查

---
Task ID: 13
Agent: Main Agent
Task: 修复 Prisma 数据库字段缺失问题
Date：2026.03.29

Work Log:
1. 问题分析
   - 用户反馈：登录时后台报错 "The column users.securityQuestion does not exist"
   - 检查 prisma/schema.prisma 发现定义了安全问题字段
   - 检查迁移文件发现 1_add_users_auth 迁移未包含这些字段

2. 根本原因
   - Schema 定义了 securityQuestion、securityAnswer 等字段
   - 但对应的迁移文件未创建这些数据库列
   - Prisma Client 查询时找不到对应列导致报错

3. 修复实施
   - 创建新迁移文件 prisma/migrations/2_add_security_fields/migration.sql
   - 添加缺失字段：securityQuestion、securityAnswer、securityAnswerAttempts、securityAnswerLockedAt
   - 提交并推送代码

Stage Summary:
- ✅ 创建缺失的数据库迁移文件
- ✅ Vercel 构建时会自动执行 prisma migrate deploy
- ⏳ 等待部署完成后验证登录功能

---
Task ID: 14
Agent: Main Agent
Task: 国际化(i18n)问题修复 - 前端组件多语言支持
Date: 2026.03.29

Work Log:
1. EmojiPicker.tsx 国际化
   - 将分类键从中文改为英文（常用→common, 工作→work, 生活→life, 等）
   - 添加 useTranslations hook
   - 创建 categoryLabels 映射实现多语言分类标签

2. TaskCard.tsx 下拉菜单国际化
   - 编辑、删除、标记完成/未完成等操作使用翻译
   - 使用 t('common.edit')、t('common.delete') 等

3. TaskDetailDialog.tsx 完整国际化
   - 添加 useTranslations('taskDetail') 和 useLocale hooks
   - 引入 date-fns locale (zhCN/enUS) 实现日期多语言
   - 所有标签、按钮、提示信息使用翻译

4. MonthStats.tsx 国际化
   - 添加 useTranslations('monthStats') hook
   - 标题、完成率、总任务数、已完成、待办等使用翻译

5. layout.tsx 元数据更新
   - 更新 title 为 "To Do List - Smart Task Management"
   - 更新 description 和 keywords

6. Header.tsx 日历标题国际化
   - 使用 date-fns format 函数配合 locale 参数
   - 日历月份显示从 "2026年3月" 改为 "March 2026" / "2026年3月"

7. 翻译文件更新
   - messages/zh.json 和 messages/en.json 添加 taskDetail、monthStats、emojiPicker 命名空间

Stage Summary:
- ✅ EmojiPicker 组件完整国际化
- ✅ TaskCard 下拉菜单国际化
- ✅ TaskDetailDialog 完整国际化
- ✅ MonthStats 组件国际化
- ✅ Header 日历月份显示国际化
- ⚠️ 后端 API 待修复：weekly/route.ts 的 dayName 硬编码 zhCN
- ⚠️ 后端 API 待修复：quarterly API 的 quarterName 和月份名称

---
Task ID: 15
Agent: Main Agent
Task: Footer品牌更新和i18n完善
Date: 2026.03.30

Work Log:
1. Footer 品牌更新
   - 修改 src/components/layout/Footer.tsx
   - 将 "Made with ❤ by To Do List" 改为 "Innovated with ❤ by LRcourior"

2. 登录页面测试账号信息移除
   - 删除 messages/zh.json 和 messages/en.json 中的 testAccount 翻译键
   - 移除 src/components/auth/AuthPage.tsx 中显示测试账号的段落

3. 任务列表刷新逻辑优化
   - 分析 use-todos.ts 中 React Query 的 invalidateQueries 和 refetchQueries 行为
   - 发现同时使用两者会导致竞态条件和重复请求
   - 移除所有冗余的 refetchQueries 调用，仅保留 invalidateQueries
   - 将所有中文注释翻译为英文

4. 季度视图 API 国际化修复
   - 移除 src/app/api/todos/quarterly/route.ts 中的中文 quarterName 字段
   - 将月份格式从 'M月' 改为 'MMMM'（完整英文月份名）
   - 移除未使用的 zhCN locale 导入

5. 其他 hooks 国际化清理
   - 更新 src/hooks/use-categories.ts 注释为英文
   - 更新 src/hooks/use-levels.ts 注释为英文

Stage Summary:
- ✅ Footer 品牌文字更新为 "Innovated with ❤ by LRcourior"
- ✅ 移除登录页面测试账号显示
- ✅ 修复任务创建后列表不刷新的问题（移除冗余 refetchQueries）
- ✅ 季度视图 API 返回数据国际化（移除中文硬编码）
- ✅ 代码注释统一为英文

---
Task ID: 16
Agent: Main Agent
Task: 周几显示优化和文档整理
Date: 2026.03.30

Work Log:
1. 英文周几显示优化
   - 修改 messages/en.json 中的 weekday 翻译
   - 将单字母缩写 (M/T/W/T/F/S/S) 改为三字母缩写 (Mon/Tue/Wed/Thu/Fri/Sat/Sun)
   - 解决周六和周日都是 "S" 无法区分的问题

2. 组件更新
   - 更新 CalendarGrid.tsx、WeekView.tsx、YearlyView.tsx 使用 monShort 翻译键
   - 配合 weekPrefix 前缀实现双语支持

3. 文档整理
   - 将 CLAUDE.md 翻译成中文
   - 删除 CLAUDE_CN.md，只保留一个中文版本

4. Bug修复
   - 修复中文版日历视图显示"星期一"而非"周一"的问题
   - 改用 monShort + weekPrefix 组合：中文显示"周一"，英文显示"Mon"

Stage Summary:
- ✅ 英文版周几显示从单字母改为三字母缩写，提高辨识度
- ✅ 日历视图、周视图、年度视图统一更新
- ✅ 项目文档统一为中文版本
- ✅ 修复中文版周几显示异常问题

---
Task ID: 17
Agent: Main Agent
Task: 更新项目架构文档
Date: 2026.03.30

Work Log:
1. 技术栈更新
   - 数据库：SQLite → PostgreSQL
   - 新增 next-intl 国际化库

2. 项目结构更新
   - 更新目录结构，反映国际化路由 (`[locale]/`)
   - 新增认证相关组件和 API
   - 新增安全功能（修改密码、密保问题）
   - 新增视图组件（OverdueView、TaskListView、SettingsView）

3. 数据模型更新
   - User 模型：添加安全相关字段（securityQuestion、securityAnswer 等）
   - Category 模型：添加 userId 实现用户级数据隔离
   - Todo 模型：添加 completedAt、parentRuleId、userId 字段

4. API 接口更新
   - 新增认证 API（修改密码、忘记密码、重置密码、密保问题）
   - 新增筛选 API（/api/todos/filter）

5. 新增章节
   - 国际化架构（第 8 章）
   - 密码安全功能说明（第 6.4 节）

Stage Summary:
- ✅ 架构文档与实际代码同步
- ✅ 补充新增功能说明
- ✅ 修正章节编号

---
Task ID: 18
Agent: Main Agent
Task: 修复季度视图国际化问题
Date: 2026.03.30

Work Log:
1. 问题分析
   - 季度视图标题显示 quarterName（已删除的中文硬编码字段）
   - 月度进度中月份显示英文（January、February 等）

2. 修复实施
   - 移除 use-todos.ts 中 quarterName 类型定义
   - 修改 QuarterlyView.tsx 标题使用翻译键 `t('view.quarterView')`
   - 月度进度使用翻译后的月份名数组替代 API 返回的英文月份

Stage Summary:
- ✅ 季度视图标题正确显示国际化文本
- ✅ 月份名称根据语言环境正确显示（中文：一月/二月/三月，英文：January/February/March）

---
Task ID: 19
Agent: Main Agent
Task: 安全性修复和性能优化
Date: 2026.03.30

Work Log:
1. 安全性修复
   - `/api/seed` 添加身份验证，防止未授权访问初始化数据
   - 分类创建时绑定用户ID，实现用户级数据隔离

2. 性能优化
   - 新增 `/api/todos/[id]/subtask` API 端点
   - 优化 `useUpdateSubTask` hook：从 2 次 API 请求减少到 1 次
   - 原流程：GET 获取任务 → PUT 更新任务
   - 优化后：直接 PUT 更新子任务

---
Task ID: 20
Agent: Main Agent
Task: React性能优化 - useMemo添加
Date: 2026.03.30

Work Log:
1. TaskCard.tsx 子任务解析优化
   - 将 subTasks JSON.parse 包装在 useMemo 中
   - 依赖项: task.subTasks
   - 避免每次渲染重复解析 JSON

2. CalendarCell.tsx 任务排序优化
   - 将 sortedTasks 排序逻辑包装在 useMemo 中
   - 依赖项: tasks
   - 避免每次渲染重新排序任务列表

3. YearlyView.tsx 热力图网格优化
   - 将 buildHeatmapGrid 函数改为 useMemo
   - 依赖项: data?.data?.heatmap
   - 避免每次渲染重新计算 365+ 个格子的数据结构
   - 这是最关键的优化，因为数据量大

Stage Summary:
- ✅ TaskCard 子任务解析使用 useMemo
- ✅ CalendarCell 任务排序使用 useMemo
- ✅ YearlyView 热力图网格使用 useMemo
- ✅ 减少不必要的重复计算，提升渲染性能

---
Task ID: 21
Agent: Main Agent
Task: 修复布局问题 - 重复Logo和侧边栏空白
Date: 2026.03.30

Work Log:
1. 问题分析
   - 页面顶部出现两个 To Do List 图标
   - Header 和 Sidebar 都有 Logo 显示
   - 左侧菜单存在空白区域，布局不对齐

2. MainLayout 重构
   - 将 Header 移到主内容区域内部
   - 布局结构：Sidebar | [Header + Main + Footer]
   - 移除重复渲染 Sidebar 的问题

3. Header 修改
   - Logo 只在移动端显示 (md:hidden)
   - 桌面端由 Sidebar 提供 Logo

4. Sidebar 修改
   - 修复 z-index 层级问题
   - 桌面端使用 md:transform-none 确保可见

Stage Summary:
- ✅ 修复桌面端重复 Logo 问题
- ✅ 修复侧边栏空白区域问题
- ✅ 优化布局结构，Header 在主内容区域内
- ✅ 移动端保持原有交互体验

---
Task ID: 22
Agent: Main Agent
Task: 子任务自动完成主任务功能
Date: 2026.03.30

Work Log:
1. 问题分析
   - 用户反馈：当所有子任务完成时，主任务应自动完成
   - 检查 `/api/todos/[id]/subtask` API，发现更新子任务时只更新了 subTasks 字段
   - 没有检查所有子任务是否完成，也没有更新主任务状态

2. 修复实施
   - 在更新子任务后检查所有子任务是否已完成
   - 如果全部完成，自动将主任务状态设为 'completed'
   - 同时设置 completedAt 为当前日期

3. 代码修改
   - 添加 `format` 函数导入（来自 date-fns）
   - 计算 `allSubTasksDone` 布尔值
   - 构建动态 `updateData` 对象
   - 当所有子任务完成时，自动更新 status 和 completedAt

Stage Summary:
- ✅ 当所有子任务完成时，主任务自动标记为已完成
- ✅ 自动设置完成日期为当前日期
- ✅ 保持原子性操作，一次 API 调用完成所有更新

---
Task ID: 23
Agent: Main Agent
Task: 修复移动端侧边栏被Header遮挡问题
Date: 2026.03.30

Work Log:
1. 问题分析
   - 用户反馈：移动端打开侧边栏时，顶部的 Header 会遮挡部分内容
   - 检查 z-index 层级关系：
     - Header: z-50
     - Sidebar 遮罩层: z-40
     - Sidebar: z-50
   - 问题原因：Header 和 Sidebar 的 z-index 相同（都是 z-50），导致 Header 挡住了侧边栏顶部

2. 修复实施
   - 提高 Sidebar 遮罩层 z-index: z-40 → z-[55]
   - 提高 Sidebar z-index: z-50 → z-[60]
   - 确保 Sidebar 在移动端打开时层级高于 Header

3. 层级关系（修复后）
   - Header: z-50（固定）
   - Sidebar 遮罩层: z-[55]（移动端，覆盖Header）
   - Sidebar: z-[60]（移动端，最高层级）
   - 桌面端 Sidebar: z-auto（正常文档流）

Stage Summary:
- ✅ 移动端侧边栏不再被 Header 遮挡
- ✅ 保持桌面端布局不变
- ✅ 修复 z-index 层级冲突问题

---

Task ID: 24
Agent: Main Agent
Task: 修复首页日期显示问题和代码注释中文化
Date: 2026.03.31

Work Log:
1. 首页日期显示问题修复
   - 问题：每次访问首页返回的是上一次登录的日期，而非当天日期
   - 原因：use-view-store.ts 使用 Zustand persist 将 selectedDate 持久化到 localStorage
   - 修复：从 partialize 中移除 selectedDate，每次访问都从今天开始

2. 代码注释中文化
   - 将项目中所有英文注释翻译为中文
   - 涉及文件：
     - 配置文件：middleware.ts, i18n/request.ts, lib/api-utils.ts
     - Hooks：use-categories.ts, use-todos.ts, use-toast.ts, use-levels.ts
     - 组件：CalendarCell.tsx, CalendarGrid.tsx, EmojiPicker.tsx, LevelManager.tsx, TaskCard.tsx, CalendarView.tsx, TaskListView.tsx, WeekView.tsx, YearlyView.tsx
     - UI组件：chart.tsx, sidebar.tsx
     - API路由：seed/route.ts, todos/[id]/subtask/route.ts, todos/quarterly/route.ts
     - 页面：page.tsx, [locale]/layout.tsx

Stage Summary:
- ✅ 修复首页日期显示问题，每次访问都显示当天日期
- ✅ 代码注释统一为中文，提高可读性
- ✅ 涉及 20+ 个文件的注释更新

---
Task ID: 25
Agent: Main Agent
Task: 完善日期持久化修复 - 移除 calendarYear/calendarMonth 持久化
Date: 2026.04.01

Work Log:
1. 问题分析
   - 远程已修复 selectedDate 持久化问题（Task ID: 24）
   - 但 calendarYear 和 calendarMonth 仍然被持久化
   - 这会导致日历视图也停留在旧月份

2. 修复实施
   - 合并远程 dev/vercel 分支（包含 4 个新提交）
   - 进一步移除 calendarYear 和 calendarMonth 的持久化
   - 只保留 currentView 的持久化（用户偏好的视图类型）

Stage Summary:
- ✅ 合并远程分支（移动端侧边栏修复、首页日期修复、代码注释中文化）
- ✅ 完善日期持久化修复，所有日期状态都不再持久化
- ✅ 每次访问网站，日视图和日历视图都从当前日期开始

---
Task ID: 26
Agent: Main Agent
Task: 历史待办界面功能增强
Date: 2026.04.01

Work Log:
1. 问题分析
   - 原设计：点击任务卡片跳转到任务设置的那一天
   - 用户需求：
     - 能直接在界面上完成任务
     - 能展开任务显示子任务并设置完成
     - 能编辑单个任务的属性
     - 仍能跳转到任务日期

2. 修复实施
   - 移除任务卡片的点击跳转逻辑
   - 使用完整模式 TaskCard（compact=false）替代紧凑模式
   - 添加 onSubTaskToggle 回调支持子任务状态切换
   - 添加 TaskForm 编辑表单，支持编辑任务属性
   - 添加 ExternalLink 按钮，悬停时显示，点击跳转到任务日期
   - 更新中英文翻译文件，添加 jumpToDate 翻译键

3. UI 变化
   - 任务卡片显示完整信息（分类、等级、描述、子任务进度）
   - 子任务可展开并切换完成状态
   - 右侧悬停显示跳转按钮（ExternalLink 图标）
   - 下拉菜单可编辑和删除任务

Stage Summary:
- ✅ 历史待办界面可直接完成任务（点击复选框）
- ✅ 可展开子任务并切换完成状态
- ✅ 可编辑任务属性（标题、描述、日期、分类、等级等）
- ✅ 可跳转到任务日期（悬停显示跳转按钮）
- ✅ UI 变动最小，保持原有布局风格

---
Task ID: 27
Agent: Main Agent
Task: 实现 API Token 机制和数据导出接口
Date: 2026.04.02

Work Log:
1. 功能设计
   - 采用方案一：完整实现 API Token + 数据导出
   - 新建分支 feat/api-token 进行开发
   - 数据库只新增表，不修改现有表结构

2. 数据库层
   - 新增 ApiKey 模型（prisma/schema.prisma）
   - 字段：id, name, key(哈希存储), userId, createdAt, lastUsedAt, expiresAt
   - 手动创建迁移文件 prisma/migrations/3_add_api_key_table/migration.sql

3. 认证中间件
   - 新建 src/lib/api-auth.ts
   - 实现 Bearer Token 提取和验证
   - 实现 generateApiToken() 生成 tdl_ 前缀的 Token
   - 实现 hashToken() 对 Token 进行 SHA256 哈希存储
   - 实现 getApiSession() 支持双重认证（Token + Session）

4. API Key 管理接口
   - 新建 src/app/api/api-keys/route.ts（GET 获取列表, POST 创建）
   - 新建 src/app/api/api-keys/[id]/route.ts（DELETE 撤销）
   - 支持设置过期时间（可选）
   - 创建时返回原始 Token（仅此一次）

5. 数据导出接口
   - 新建 src/app/api/export/todos/route.ts（支持筛选，支持 JSON/CSV）
   - 新建 src/app/api/export/backup/route.ts（完整备份）
   - 支持 Bearer Token 和 Session 双重认证

6. 前端设置页面
   - 新建 src/components/settings/ApiKeyManager.tsx
   - 支持创建、查看、撤销 API Key
   - 显示创建时间、最后使用时间、过期状态
   - 创建后显示原始 Token 并支持复制
   - 修改 SettingsView.tsx 添加 API 密钥标签页
   - 修改 use-view-store.ts 添加 'api' 类型

7. 国际化
   - 更新 messages/zh.json 添加中文翻译
   - 更新 messages/en.json 添加英文翻译

Stage Summary:
- ✅ 新分支 feat/api-token 开发
- ✅ 数据库模型新增 ApiKey 表（不影响现有数据）
- ✅ 支持 Bearer Token 认证
- ✅ API Key 管理接口（创建、查看、撤销）
- ✅ 数据导出接口（JSON/CSV）
- ✅ 前端设置页面集成
- ✅ 中英文国际化支持
- ⏳ 待推送代码，Vercel 构建时自动迁移数据库

---
Task ID: 28
Agent: Main Agent
Task: 实现外部应用写入接口和增量同步
Date: 2026.04.02

Work Log:
1. 功能设计
   - 基于 feat/api-token 分支创建 feat/api-write 分支
   - 支持外部应用通过 API Token 进行写入操作
   - 实现增量同步接口

2. 认证改造
   - 将所有 CRUD API 从 getAuthSession() 改为 getApiSession(request)
   - 支持双重认证：Bearer Token 和 Session Cookie
   - 涉及文件：
     - src/app/api/todos/route.ts（GET 获取列表, POST 创建）
     - src/app/api/todos/[id]/route.ts（GET 获取详情, PUT 更新, DELETE 删除）
     - src/app/api/todos/toggle/route.ts（切换任务状态）
     - src/app/api/todos/batch/route.ts（批量操作）

3. 增量同步接口
   - 新建 src/app/api/sync/route.ts
   - 支持 since 参数（ISO 8601 时间戳）
   - 返回新创建和更新的任务/分类
   - 区分 new 和 updated 数据（根据 createdAt 和 since 比较）
   - 默认同步最近 7 天数据

4. API 文档更新
   - 更新 docs/API.md
   - 新增任务写入接口文档（创建、更新、删除、切换状态、批量操作）
   - 新增增量同步接口文档
   - 更新 Obsidian 插件示例代码
   - 更新版本历史

Stage Summary:
- ✅ 现有 CRUD API 全部支持 Bearer Token 认证
- ✅ 外部应用可通过 API Token 创建、更新、删除任务
- ✅ 增量同步接口实现（基于时间戳）
- ✅ API 文档完整更新
- ⏳ 待推送代码到远程仓库

---
Task ID: 29
Agent: Main Agent
Task: 任务完成交互优化 - Checkbox点击区域、动画效果、乐观更新
Date: 2026.04.04

Work Log:
1. Checkbox 点击区域扩大
   - 修改 TaskCard.tsx，为 checkbox 添加 p-2 padding 的可点击区域
   - 使用 pointer-events-none 防止 checkbox 本身捕获事件
   - hover 时显示背景色反馈

2. WeekView checkbox 统一
   - 修改 WeekView.tsx，DraggableTaskCard 添加 checkbox 和 onToggle prop
   - DateColumn 传递 onToggleTask 回调
   - 保持拖拽功能（需要移动 8px 才触发）
   - OverlayTaskCard 也显示 checkbox

3. TaskListView checkbox 统一
   - 修改 TaskListView.tsx，将自定义 CheckCircle2/Circle 图标替换为标准 Checkbox 组件

4. 完成动画效果
   - 修改 checkbox.tsx，使用 Framer Motion 添加勾选动画
   - 弹簧效果：scale 0→1 + opacity 0→1
   - 修改 TaskCard.tsx，添加划线动画
   - 完成时文字从左到右出现删除线

5. 乐观更新实现
   - 修改 use-todos.ts 的 useToggleTodo hook
   - onMutate: 立即更新所有缓存中的任务状态
   - onError: 失败时回滚到之前的数据
   - onSettled: 最终重新获取数据确保同步
   - 递归更新嵌套数据结构中的任务

Stage Summary:
- ✅ Checkbox 点击区域扩大，更易点击
- ✅ WeekView 和 TaskListView 统一使用 Checkbox 组件
- ✅ 添加勾选动画和划线动画效果
- ✅ 实现乐观更新，UI 立即响应无需等待服务器
- ✅ 开发服务器启动正常，所有改动已生效

---
Task ID: 30
Agent: Main Agent
Task: 修复子任务 checkbox 无法点击问题 + 乐观更新
Date: 2026.04.04

Work Log:
1. 子任务 checkbox 点击问题修复
   - 用户反馈：任务项的子任务勾选框没有反应
   - 原因：子任务 checkbox 没有使用和主任务相同的交互模式
   - 为子任务 checkbox 添加外层 div 包裹 + pointer-events-none
   - 添加 p-0.5 padding 扩大点击区域

2. 子任务乐观更新实现
   - 修改 useUpdateSubTask hook
   - onMutate: 立即更新缓存中的子任务状态
   - 递归查找并更新 JSON.parse(subTasks) 中的对应子任务
   - onError: 失败时回滚
   - onSettled: 最终重新获取数据确保同步

Stage Summary:
- ✅ 子任务 checkbox 可正常点击切换状态
- ✅ 子任务切换使用乐观更新，UI 立即响应
- ✅ 与主任务保持一致的交互体验

---
Task ID: 31
Agent: Main Agent
Task: 补充架构文档和风险评估
Date: 2026.04.04

Work Log:
1. 架构文档补全 (ARCHITECTURE.md)
   - 新增第14章：乐观更新架构设计
   - 记录设计决策、实现模式、已知风险
   - 新增第15章：风险评估清单
   - 包含乐观更新、API调用、数据一致性检查项

2. 开发流程约束添加
   - CLAUDE.md：新增"开发流程约束"章节
   - 定义5步开发流程：需求分析→架构评估→实现→风险检查→文档更新
   - 强制要求架构决策记录 (ADR)

3. 全局 Memory 更新
   - 新增开发流程约束（与 CLAUDE.md 同步）
   - 新增功能实现检查清单
   - 包含乐观更新、API调用、数据一致性检查项

4. 现有风险评估
   - 检查所有 useMutation 实现
   - 识别乐观更新操作：useToggleTodo、useUpdateSubTask
   - 风险可控，建议后续添加 mutation 取消机制

Stage Summary:
- ✅ 架构文档补全，记录乐观更新设计决策和风险
- ✅ 开发流程约束添加到 CLAUDE.md 和全局 Memory
- ✅ 现有风险评估完成，风险可控
- ⏳ 后续可添加 mutation 取消机制进一步降低风险

---
Task ID: 32
Agent: Main Agent
Task: 实施阶段1 - Mutation 取消机制
Date: 2026.04.04

Work Log:
1. 创建 MutationManager
   - 新建 src/lib/mutation-manager.ts
   - 实现 AbortController 管理：createController、abort、clear
   - 提供 isAbortError 辅助函数判断取消错误

2. 修改 useToggleTodo
   - 集成 mutationManager，使用 `toggle-${id}` 作为 key
   - mutationFn 中创建 AbortController 并传递 signal
   - onSuccess/onError 中检查 cancelled/AbortError 跳过处理

3. 修改 useUpdateSubTask
   - 同样集成 mutationManager，使用 `subtask-${taskId}-${subTaskId}` 作为 key
   - 处理逻辑与 useToggleTodo 一致

Stage Summary:
- ✅ Mutation 取消机制实现完成
- ✅ 解决快速点击导致的竞态条件问题
- ✅ 被取消的请求不会触发错误提示和回滚
- ⏳ 待测试验证

---
Task ID: 33
Agent: Main Agent
Task: 实施浏览器通知提醒 - 数据模型和迁移
Date: 2026.04.04

Work Log:
1. Prisma Schema 修改
   - Todo 模型：startDate/dueDate/completedAt 从 String 改为 DateTime
   - RecurrenceRule 模型：startDate/endDate 从 String 改为 DateTime
   - 新增 Reminder 模型：todoId、remindAt、type、offset、sent

2. 数据库迁移文件
   - 创建 4_datetime_and_reminder/migration.sql
   - 自动将现有日期字符串转换为 DateTime（时间设为 00:00:00）
   - 创建 reminders 表及索引

3. 日期工具函数更新 (date-utils.ts)
   - 新增 DateInput 类型：Date | string | number
   - 新增 toDate() 统一转换函数
   - 新增 formatDateTime()、formatTime()、toISOString()
   - 新增时间操作：addHoursToDate、addMinutesToDate、setTime
   - 新增提醒相关：calculateReminderTime、shouldSendReminder

Stage Summary:
- ✅ 数据模型已更新为 DateTime
- ✅ 迁移脚本自动转换现有数据
- ✅ 日期工具函数已更新
- ⏳ 待更新前端组件日期处理
- ⏳ 待实现提醒服务

---
Task ID: 34
Agent: Main Agent
Task: 实施浏览器通知提醒 - 前端组件和提醒服务
Date: 2026.04.04

Work Log:
1. 类型定义更新
   - src/types/api.ts：Zod schema 支持 ISO 8601 datetime 格式
   - src/types/index.ts：Todo/RecurrenceRule 接口改为 Date 类型

2. API 路由更新（全部改用 Date 对象查询）
   - src/app/api/todos/route.ts
   - src/app/api/todos/[id]/route.ts
   - src/app/api/todos/daily/route.ts
   - src/app/api/todos/toggle/route.ts
   - src/app/api/todos/weekly/route.ts
   - src/app/api/todos/monthly/route.ts
   - src/app/api/todos/quarterly/route.ts
   - src/app/api/todos/yearly/route.ts
   - src/app/api/todos/filter/route.ts

3. 服务层更新
   - src/services/recurrence-service.ts：更新接口和查询逻辑

4. 提醒服务实现
   - 新建 src/services/reminder-service.ts
   - 创建、查询、删除提醒
   - 预设提醒配置（提前5/15/30分钟、1/2小时、1天）
   - 待发送提醒处理

5. 提醒 Hooks
   - 新建 src/hooks/use-reminders.ts
   - useTodoReminders、useCreateReminder、useDeleteReminder
   - usePendingReminders（每分钟轮询）

6. 浏览器通知 Hook
   - 新建 src/hooks/use-notifications.ts
   - 请求通知权限
   - 发送通知
   - 自动处理待发送提醒

7. 提醒组件
   - 新建 src/components/reminder/NotificationPermissionPrompt.tsx
   - 新建 src/components/reminder/ReminderManager.tsx
   - 预设提醒按钮、自定义时间选择

8. 提醒 API 路由
   - 新建 src/app/api/reminders/pending/route.ts
   - 新建 src/app/api/reminders/[id]/route.ts
   - 新建 src/app/api/reminders/[id]/sent/route.ts
   - 新建 src/app/api/todos/[id]/reminders/route.ts

Stage Summary:
- ✅ 前端组件 DateTime 处理完成
- ✅ 提醒服务实现完成
- ✅ 浏览器通知 Hook 实现
- ✅ 提醒管理组件实现
- ✅ API 路由完整
- ⏳ 待集成到任务表单
- ⏳ 待测试迁移和通知功能

---

## 2026-04-05: 添加任务时间选择和显示功能

### 改动内容
- 在任务表单中添加时间选择器，支持设置开始时间和截止时间
- 默认开始时间为 00:00，默认截止时间为 23:59
- 任务卡片和详情对话框始终显示时间部分（包括 00:00）
- 修复历史待办按日期分组逻辑，正确处理带时间的 ISO 字符串
- 修复周视图拖拽任务时保留时间部分

### 技术细节
- 新增 `startTime` 和 `dueTime` 状态管理时间选择
- 新增 `extractTimeFromISO` 函数从 ISO 字符串提取时间
- 新增 `combineDateAndTime` 函数合并日期和时间为 ISO 字符串
- 修改日期显示格式为 `MM/dd HH:mm` 和 `MMM d, yyyy HH:mm`

### 修改的文件
- `src/components/task/TaskForm.tsx` - 添加时间选择器，修改提交逻辑合并日期时间
- `src/components/task/TaskCard.tsx` - 日期显示改为日期时间显示
- `src/components/task/TaskDetailDialog.tsx` - 添加时间选择器，修改保存逻辑
- `src/components/views/DayView.tsx` - 修复历史待办分组逻辑
- `src/components/views/OverdueView.tsx` - 修复历史待办分组逻辑
- `src/components/views/WeekView.tsx` - 修复拖拽时保留时间部分

---

## 2026-04-06: 优化日期时间选择器布局

### 改动内容
- 优化日期时间选择器响应式布局，移动端单列、桌面端双列
- 设置日期按钮最小宽度 140px，确保完整显示 yyyy-MM-dd 格式
- 时间输入框固定宽度 80px，足够显示 HH:mm 格式
- 移除不必要的 truncate 和 flex-shrink 类，简化代码

### 修改的文件
- `src/components/task/TaskForm.tsx` - 优化日期时间选择区域布局
- `src/components/task/TaskDetailDialog.tsx` - 优化日期时间编辑区域布局

---

## 2026-04-06: 扩大任务表单对话框宽度以完整显示时间

### 改动内容
- 将任务表单对话框宽度从 max-w-2xl 扩大到 max-w-3xl
- 将任务详情对话框宽度从 max-w-lg 扩大到 max-w-3xl
- 将时间输入框宽度从 w-20 (80px) 扩大到 w-28 (112px)
- 确保日期和时间都能完整显示

### 修改的文件
- `src/components/task/TaskForm.tsx` - 对话框宽度 max-w-3xl，时间输入 w-28
- `src/components/task/TaskDetailDialog.tsx` - 对话框宽度 max-w-3xl，时间输入 w-28

---

## 2026-04-07: 优化日期时间选择器布局对齐方式

### 改动内容
- 改变日期时间选择器布局策略，使用 `justify-between` 让开始日期组和截止日期组分布在两侧
- 日期和时间输入框之间保持原有的 `gap-2` 小间距
- 实现框的左侧与右侧和其他元素对齐的效果

### 修改的文件
- `src/components/task/TaskForm.tsx` - 调整日期时间选择区域布局结构

---

## 2026-04-07: 修复日期时间选择器单行布局

### 改动内容
- 简化布局结构，移除多余的嵌套层级
- 使用 `flex justify-between` 让开始日期和截止日期在同一行占据两端
- 保持日期和时间输入框之间的 `gap-2` 小间距

### 修改的文件
- `src/components/task/TaskForm.tsx` - 简化日期时间选择区域布局

---

## 2026-04-07: 修复对话框宽度被基础样式覆盖问题

### 改动内容
- 将 `max-w-3xl` 改为 `sm:max-w-3xl` 以正确覆盖 DialogContent 基础样式中的 `sm:max-w-lg`
- 确保对话框在桌面端有足够的宽度显示所有内容

### 修改的文件
- `src/components/task/TaskForm.tsx` - 修复对话框宽度响应式类名

---

## 2026-04-07: 修复 completedAt 格式导致的 PrismaClientValidationError

### 问题描述
- 子任务全部完成时自动完成主任务，报错 PrismaClientValidationError
- 批量标记任务完成时也出现相同错误
- 原因：completedAt 使用 "yyyy-MM-dd" 格式，但 Prisma DateTime 字段需要 ISO-8601 格式

### 改动内容
- 修复子任务自动完成主任务的 completedAt 格式
- 修复批量标记完成的 completedAt 格式
- 使用本地时间生成 ISO-8601 格式：`${localDate}T${localTime}.000Z`
- 不进行时区转换，使用用户浏览器所在时区的时间

### 修改的文件
- `src/app/api/todos/[id]/subtask/route.ts` - 修复子任务自动完成的 completedAt 格式
- `src/components/task/BatchActionsToolbar.tsx` - 修复批量完成的 completedAt 格式

---

## 2026-04-08: 修复任务创建时时区转换导致跨天显示问题

### 问题描述
- 用户创建 4月8日 00:00 - 23:59 的任务，但日视图显示为跨天任务（4月7日和4月8日）
- 原因：`combineDateAndTime` 函数使用 `toISOString()` 进行时区转换
- 中国用户（UTC+8）输入 2026-04-08 00:00，转换后变成 2026-04-07T16:00:00.000Z

### 改动内容
- 修改 `combineDateAndTime` 函数，不进行时区转换
- 直接拼接日期和时间字符串：`${dateStr}T${timeStr}:00.000Z`
- 用户输入什么时间就存储什么时间，不做时区偏移

### 修改的文件
- `src/components/task/TaskForm.tsx` - 修复 combineDateAndTime 函数

---

## 2026-04-09: 修复 completedAt 完成时间时区转换问题

### 问题描述
- `completedAt` 在多处使用 `new Date()` 解析 ISO 字符串，导致时区转换
- 用户编辑完成日期时，日期会因时区偏移而显示错误
- 例如：UTC+8 用户看到 4月8日，实际存储为 4月7日

### 改动内容
- 所有 `completedAt` 显示使用 `parseISO` 替代 `new Date()`，避免时区转换
- TaskForm 提交时将完成日期转换为 ISO 格式：`${completedAt}T00:00:00.000Z`
- 与 startDate/dueDate 保持一致的时间处理方式

### 修改的文件
- `src/components/task/TaskForm.tsx` - 使用 parseISO 解析日期，提交时转换为 ISO 格式
- `src/components/task/TaskCard.tsx` - 使用 parseISO 解析 completedAt 显示
- `src/components/task/TaskDetailDialog.tsx` - 使用 parseISO 解析 completedAt 显示
- `src/app/api/todos/toggle/route.ts` - 修复任务切换时 completedAt 使用本地时间格式

---

## 2026-04-09: Cloudflare 迁移改造

### 改动内容
1. **安装 Cloudflare 依赖**
   - `@cloudflare/next-on-pages` - Next.js 适配器
   - `wrangler` - Cloudflare CLI

2. **创建 Cloudflare 配置**
   - `wrangler.toml` - Cloudflare Pages 配置
   - 修改 `next.config.ts` - 添加 `unoptimized: true` 图片配置

3. **替换 bcryptjs 为 Web Crypto API**
   - 创建 `src/lib/password.ts` - 使用 PBKDF2 算法
   - 修改所有认证相关 API 使用新的密码工具
   - 移除 bcryptjs 依赖（Cloudflare Workers 不支持）

4. **添加 Edge Runtime**
   - 所有 API 路由添加 `export const runtime = 'edge'`
   - 支持 Cloudflare Workers 运行环境

5. **降级 Next.js 版本**
   - Next.js 16.1.1 → 15.2.4
   - eslint-config-next 同步降级
   - 原因：@cloudflare/next-on-pages 最高支持 Next.js 15.5.2

6. **新增构建脚本**
   - `build:cf` - 构建 Cloudflare 版本
   - `preview:cf` - 本地预览
   - `deploy:cf` - 部署到 Cloudflare

### 修改的文件
- `package.json` - 添加依赖和脚本，降级 Next.js
- `next.config.ts` - Cloudflare 图片配置
- `wrangler.toml` - 新增 Cloudflare 配置
- `src/lib/password.ts` - 新增密码加密工具
- `src/lib/auth.ts` - 替换 bcrypt 调用
- `src/app/api/auth/*/route.ts` - 替换 bcrypt，添加 edge runtime
- `src/app/api/**/route.ts` - 添加 edge runtime
- `docs/CLOUDFLARE_MIGRATION_GUIDE.md` - 新增迁移操作指南
## 2026-04-09: 修复 Cloudflare 构建错误 - nodejs_compat

### 改动内容
- 在 wrangler.toml 添加 `nodejs_compat` 兼容标志，解决 next-auth v4 依赖 Node.js `crypto` 模块导致的构建失败

### 修改的文件
- `wrangler.toml` - 添加 `compatibility_flags = ["nodejs_compat"]`

## 2026-04-09: 修复 edge runtime webpack 编译错误

### 改动内容
- next.config.ts 添加 webpack 配置，为 edge runtime 提供 crypto/stream polyfill
- package.json 添加 crypto-browserify 和 stream-browserify 依赖
- next-auth v4 依赖 Node.js crypto，需要通过 crypto-browserify 在 edge 环境下编译

### 修改的文件
- `next.config.ts` - 添加 webpack edge runtime fallback 配置
- `package.json` - 新增 crypto-browserify、stream-browserify 依赖

---

## 2026-04-10: Cloudflare D1 数据库迁移 (Plan B)

### 改动内容

1. **升级 next-auth v4 → v5**
   - 更新 `package.json`: next-auth ^4.24.11 → ^5.0.0-beta.28
   - 替换 `@next-auth/prisma-adapter` 为 `@auth/prisma-adapter`
   - 创建 `src/auth.ts` 新配置入口（v5 API）
   - 重写 `src/app/api/auth/[...nextauth]/route.ts` 使用 handlers
   - 更新 `src/lib/auth.ts` 导出 auth 函数
   - 移除 crypto-browserify/stream-browserify polyfill（v5 原生支持 edge）

2. **切换到 Cloudflare D1 数据库**
   - 更新 `prisma/schema.prisma`: PostgreSQL → SQLite
   - 安装 `@prisma/adapter-d1` 依赖
   - 重写 `src/lib/db.ts`:
     - 开发环境：使用本地 SQLite 文件
     - 生产环境：使用 D1 binding（通过 getRequestContext()）
   - 配置 `wrangler.toml` D1 数据库绑定

3. **修改所有 API 路由**
   - 将 `import { db }` 改为 `import { getDb }`
   - 在每个函数开头添加 `const db = await getDb()`
   - 涉及 30+ API 路由文件
   - 更新服务层文件：api-auth.ts、holiday-service.ts、recurrence-service.ts、reminder-service.ts
   - 更新 src/auth.ts 的 authorize 回调

4. **更新 api-auth.ts**
   - hashToken 函数改为 async，使用 Web Crypto API SHA-256
   - generateApiToken 使用 crypto.getRandomValues
   - 移除 Node.js crypto 依赖

### 技术说明

- **D1 是 SQLite 数据库**：Cloudflare D1 使用 SQLite 引擎，适合 edge 分布式架构
- **数据迁移待执行**：需要从 Supabase 导出数据并导入 D1
- **本地开发**：使用本地 SQLite 文件，无需 D1 binding

### 修改的文件
- `package.json` - 依赖更新
- `prisma/schema.prisma` - PostgreSQL → SQLite
- `src/auth.ts` - 新增 next-auth v5 配置
- `src/lib/auth.ts` - 导出 auth 函数
- `src/lib/db.ts` - D1 adapter 支持
- `src/lib/api-auth.ts` - Web Crypto API 替代 Node.js crypto
- `src/app/api/auth/[...nextauth]/route.ts` - v5 handlers
- `src/app/api/**/route.ts` - 所有 API 路由使用 getDb()
- `src/services/*.ts` - 服务层使用 getDb()
- `wrangler.toml` - D1 数据库配置
- `next.config.ts` - 移除 webpack polyfill 配置

---

## 2026-04-10: 修复 Edge Runtime 配置问题

### 改动内容
1. **为所有页面和布局添加 edge runtime**
   - 所有 `page.tsx` 和 `layout.tsx` 文件添加 `export const runtime = 'edge'`
   - 确保 Cloudflare Workers 环境兼容
   - 涉及 `src/app/[locale]/**/page.tsx` 和 `src/app/[locale]/**/layout.tsx`

2. **修复 'use client' 指令顺序**
   - 将 `'use client'` 指令移到 `export const runtime = 'edge'` 之前
   - React 要求 `'use client'` 必须在文件最顶部（除注释外）
   - 修复构建错误：Invalid next.config.js options detected

### 修改的文件
- `src/app/[locale]/layout.tsx` - 添加 edge runtime，修复 'use client' 顺序
- `src/app/[locale]/page.tsx` - 添加 edge runtime
- `src/app/[locale]/forgot-password/page.tsx` - 添加 edge runtime
- `src/app/layout.tsx` - 添加 edge runtime
- `src/app/page.tsx` - 添加 edge runtime

---

## 2026-04-10: D1 数据库数据迁移

### 改动内容
1. **创建 D1 数据库 Schema**
   - 从 Prisma schema 转换为 SQLite 兼容的 SQL
   - 创建 `d1-schema.sql` 包含所有表结构和索引
   - 适配 SQLite 语法：TEXT 替代 DateTime，INTEGER 替代 Boolean

2. **导出 Supabase 数据**
   - 从 Supabase PostgreSQL 导出现有数据
   - 转换为 SQLite 兼容的 INSERT 语句
   - 创建 `d1-data.sql` 包含所有数据

3. **解决外键约束错误**
   - 问题：旧 schema 包含错误的 level ID（level_high 等）
   - 解决：删除旧 schema 中的默认 level 插入，使用 d1-data.sql 中的正确数据
   - 重建数据库：删除所有表 → 执行 schema → 执行 data

4. **数据迁移结果**
   - users: 4 条记录
   - todos: 33 条记录
   - levels: 3 条记录（高/中/低）
   - categories: 若干条记录
   - 其他关联数据完整迁移

### 修改的文件
- `d1-schema.sql` - 新增 D1 数据库 Schema
- `d1-data.sql` - 新增数据迁移 SQL
- `.gitignore` - 添加 d1-schema.sql 和 d1-data.sql 排除（含敏感数据）

### 部署命令
```bash
# 重建数据库
wrangler d1 execute todolist-db --remote --command "DROP TABLE IF EXISTS todos; ..."
wrangler d1 execute todolist-db --remote --file=./d1-schema.sql
wrangler d1 execute todolist-db --remote --file=./d1-data.sql
```

---

## 2026-04-10: 修复 Cloudflare 登录认证失败问题（调试阶段）

### 改动内容
- 增强 auth 路由的调试日志，精确定位 NEXTAUTH_SECRET 读取失败原因
- 日志显示 env keys 存在 NEXTAUTH_SECRET，但值为 falsy
- 改用 String() 强制转换 + length 检查，兼容空字符串、null 等情况
- 新增详细的类型和长度日志，便于定位实际值是 "" 还是 undefined

### 修改的文件
- `src/app/api/auth/[...nextauth]/route.ts` - 改进 env 读取逻辑和调试日志


## 2026-04-10: 修复 Cloudflare 部署登录问题（完结）

### 问题根因
1. **NEXTAUTH_SECRET 为空字符串**：Cloudflare Pages Dashboard 里变量存在但值为空，导致 auth 报 MissingSecret
2. **密码格式不兼容**：D1 数据库迁移的密码是 bcrypt 格式（`$2b$...`），但新代码改用 PBKDF2 格式（`salt:hash`），两种格式不兼容导致验证永远失败

### 解决步骤
1. 在 Cloudflare Dashboard → Pages → todolist-cf → Settings → Environment variables 中重新设置 `NEXTAUTH_SECRET` 为有效值（使用 `openssl rand -base64 32` 生成）
2. 在 Cloudflare D1 Console 中直接用 SQL 更新用户密码为 PBKDF2 格式的哈希值

### PBKDF2 哈希参数（verifyPassword 兼容格式）
- 算法：PBKDF2-SHA256
- 迭代次数：100,000
- Key 长度：256 bits
- 存储格式：`base64(salt):base64(hash)`（盐值 16 bytes）

### 修改的文件
- `src/app/api/auth/[...nextauth]/route.ts` - 增强调试日志（后续可清理）


## 2026-04-10: 用原生 D1 替换 Prisma 解决 CPU 超限问题

### 改动内容
- 创建 `src/lib/d1.ts`：轻量级 D1 客户端，绕过 Prisma 初始化开销
- 修复 `src/lib/db.ts`：生产环境不再在模块加载时创建 PrismaClient
- 重写 4 个高频路由使用原生 D1 SQL（生产走 D1，开发仍走 Prisma）：
  - `/api/levels` - LEFT JOIN COUNT 查询
  - `/api/categories` - GET/POST 均重写
  - `/api/auth/[...nextauth]` - 登录用户查询 + 清理调试日志
  - `/api/auth/security-question` - GET/POST/DELETE 均重写
  - `/api/todos/daily` - 复杂 JOIN 查询 + 并行执行两个查询

### 技术方案
- 生产/开发分支用 `IS_EDGE = process.env.NODE_ENV !== 'development'` 区分
- D1 路径：原生 SQL + LEFT JOIN，结果通过 reshapeTodo() 重组为嵌套对象
- 两个 todos 查询改为 Promise.all 并行执行，进一步降低 wall time

### 修改的文件
- `src/lib/d1.ts` - 新增：D1Client 类 + getD1Client()
- `src/lib/db.ts` - 修复模块加载时的 Prisma 初始化
- `src/app/api/levels/route.ts` - D1 重写
- `src/app/api/categories/route.ts` - D1 重写
- `src/app/api/auth/[...nextauth]/route.ts` - D1 重写 + 日志清理
- `src/app/api/auth/security-question/route.ts` - D1 重写
- `src/app/api/todos/daily/route.ts` - D1 重写

---

## 2026-04-11: 移动端界面适配优化

### 改动内容

1. **WeekView 周视图优化**
   - 添加横向滚动支持（`overflow-x-auto`）
   - 移动端设置最小宽度 560px，桌面端自适应
   - 日期列高度响应式调整（`min-h-[160px] sm:min-h-[200px] md:min-h-[300px]`）

2. **触摸目标优化**
   - 复选框点击区域增大（`p-2` 确保至少 44x44px）
   - 添加 `touch-manipulation` 优化触摸响应
   - 操作按钮在移动端始终可见（`opacity-100 sm:opacity-0 sm:group-hover:opacity-100`）

3. **CalendarView 日历视图优化**
   - 日历网格支持横向滚动
   - 移动端隐藏侧边统计栏（`hidden lg:block`）
   - 星期头部字体响应式调整

4. **TaskForm 任务表单优化**
   - 移动端使用 Sheet 底部弹出，桌面端保持 Dialog
   - 日期时间选择器移动端垂直布局
   - 添加拖拽手柄指示
   - 按钮改为底部固定两列布局

5. **统计卡片布局优化**
   - QuarterlyView 和 YearlyView 统计卡片优化
   - 移动端 2 列，桌面端 4 列
   - 字体和间距响应式调整

6. **YearlyView 年度视图优化**
   - 热力图添加横向滚动支持
   - 移动端添加滑动提示文字
   - 统计卡片布局优化

7. **国际化**
   - 添加 `common.swipeToView` 翻译（中/英文）

### 修改的文件
- `src/components/views/WeekView.tsx` - 横向滚动、日期列高度响应式
- `src/components/task/TaskCard.tsx` - 触摸目标、移动端操作按钮可见
- `src/components/calendar/CalendarCell.tsx` - 任务显示优化
- `src/components/calendar/CalendarGrid.tsx` - 横向滚动、响应式字体
- `src/components/views/CalendarView.tsx` - 移动端隐藏侧边栏
- `src/components/task/TaskForm.tsx` - Sheet 底部弹出、响应式布局
- `src/components/views/QuarterlyView.tsx` - 统计卡片响应式
- `src/components/views/YearlyView.tsx` - 热力图滚动、统计卡片响应式
- `messages/en.json` - 添加 swipeToView 翻译
- `messages/zh.json` - 添加 swipeToView 翻译

---

## 2026-04-11: 移动端界面细节修复

### 改动内容

1. **Header 标题溢出修复**
   - 移动端日历视图下，隐藏日期导航选择器（月份切换）
   - 避免与左侧 "To Do List" 标题挤压导致文字竖向溢出
   - 日期导航仅在桌面端显示（`hidden md:flex`）

2. **日历视图滑动空白修复**
   - 移除 CalendarGrid 的 `min-w-[500px] sm:min-w-0` 设置
   - 让日历网格自适应容器宽度，消除右侧空白

3. **季度视图里程碑时间格式修复**
   - 将 ISO 时间格式改为易读的 `yyyy-MM-dd` 格式
   - 使用 `formatDateDisplay` 函数格式化 `dueDate`
   - 清理未使用的 import

### 修改的文件
- `src/components/layout/Header.tsx` - 移动端隐藏日期导航
- `src/components/calendar/CalendarGrid.tsx` - 移除固定最小宽度
- `src/components/views/QuarterlyView.tsx` - 里程碑时间格式化、清理 import

---

## 2026-04-11: 修复登录错误提示不显示问题

### 改动内容

1. **next-auth v5 错误处理修复**
   - 使用 `CredentialsSignin` 子类替代普通 `Error` 传递错误消息
   - 创建 `InvalidLoginError` 类处理"用户名或密码错误"
   - 创建 `MissingCredentialsError` 类处理"请输入用户名和密码"

2. **前端错误显示优化**
   - 优先使用 `result.code`（自定义错误消息）
   - 其次使用 `result.error`，最后使用默认消息

### 修改的文件
- `src/app/api/auth/[...nextauth]/route.ts` - Edge 路由错误处理
- `src/auth.ts` - 开发环境错误处理
- `src/components/auth/AuthPage.tsx` - 前端错误显示逻辑

---

## 2026-04-11: 添加网站图标

### 改动内容

1. **创建网站图标**
   - 设计黑白配色风格的 SVG 图标
   - 中心绿色渐变勾选符号，代表任务完成
   - 灰色装饰圆环增加层次感
   - 四角白色圆点作为装饰元素

2. **配置 Next.js metadata**
   - 在 root layout 中添加 icons 配置
   - 支持浏览器标签页和 Apple 设备图标

### 修改的文件
- `public/icon.svg` - 新增网站图标
- `src/app/layout.tsx` - 添加 icons metadata 配置

---

## 2026-04-11: 优化网站图标配色

### 改动内容

将图标从深色背景改为浅色背景，提高可见性和对比度：
- 背景改为白色渐变，添加浅灰边框
- 圆环和装饰点改为深色，在浅色背景上更清晰
- 保持绿色勾选符号作为视觉焦点

### 修改的文件
- `public/icon.svg` - 优化图标配色方案

---

## 2026-04-12: 添加 Sonner Toaster 组件

### 改动内容

在 layout 中添加 Sonner Toaster 组件，确保 sonner toast 能正确显示。
登录错误提示使用 sonner 库，需要 Toaster 组件渲染。

### 修改的文件
- `src/app/[locale]/layout.tsx` - 添加 SonnerToaster 组件

---

## 2026-04-12: 修复登录错误判断逻辑

### 改动内容

修复 next-auth v5 beta 版本的特殊行为：
- v5 beta 可能返回 `ok: true` 但同时带有 `error` 或 `code` 字段
- 需要同时检查 `ok` 和是否有错误字段来判断真正的登录状态
- 只有 `ok: true` 且无错误时才显示登录成功

### 修改的文件
- `src/components/auth/AuthPage.tsx` - 修复登录结果判断逻辑

---

## 2026-04-12: 添加功能扩展方案文档

### 改动内容

创建功能扩展方案文档，详细记录四个新功能的实现方案：

1. **任务标签系统** - 多标签支持、标签筛选、颜色自定义
2. **任务模板** - 保存常用任务结构、快速创建重复任务
3. **智能提醒** - 浏览器通知、预设提醒时间、提醒管理
4. **搜索与筛选增强** - 全文搜索、高级筛选、筛选预设

每个方案包含：
- 数据库模型设计
- API 端点实现
- 前端组件代码
- React Query Hooks
- 国际化文案
- 实现步骤和工作量估算

### 修改的文件
- `docs/features/README.md` - 方案索引和概述
- `docs/features/01-task-tags.md` - 任务标签系统方案
- `docs/features/02-task-templates.md` - 任务模板方案
- `docs/features/03-smart-reminders.md` - 智能提醒方案
- `docs/features/04-search-filter.md` - 搜索与筛选增强方案

---

## 2026-04-13: 修复时间处理时区转换问题

### 问题描述
- 用户创建任务时输入的时间（如 10:00 北京时间），保存后显示为不同时间（如 18:00）
- 原因：`combineDateAndTime` 函数把用户输入的本地时间错误标记为 UTC 时间
- 用户输入 `2026-04-13 10:00`（北京时间），生成 `2026-04-13T10:00:00.000Z`
- 后端解析为 UTC 10:00，前端显示时转换为本地时区 (UTC+8)，变成 18:00

### 解决方案
采用业内最佳实践：**存储 UTC，显示本地时间**

```
用户输入:     2026-04-13 10:00 (北京时间 UTC+8)
前端转换:     2026-04-13T02:00:00.000Z (UTC)
后端存储:     2026-04-13T02:00:00.000Z
前端显示:     2026-04-13 10:00 (自动转回本地时区)
```

### 改动内容
- 修改 `combineDateAndTime` 函数：使用 `new Date()` 解析本地时间，然后调用 `toISOString()` 转换为 UTC
- 用户输入什么时间，显示就是什么时间

### 修改的文件
- `src/components/task/TaskForm.tsx` - 修改 combineDateAndTime 函数
- `src/components/task/TaskDetailDialog.tsx` - 修改 combineDateAndTime 函数

---

## 2026-04-13: 修复 API 日期查询时区边界问题

### 问题描述
- 修复时间存储后，新建任务在日视图和日历视图找不到
- 原因：API 查询使用 `parseDateString(date).toISOString()` 把当天 00:00 转换为 UTC
- 任务时间已经是 UTC 存储，导致查询边界不匹配

### 示例分析
```
任务数据: startDate = 2026-04-13T02:00:00.000Z (UTC 02:00 = 北京时间 10:00)
查询边界: targetISO = 2026-04-12T16:00:00.000Z (2026-04-13 00:00 北京时间转 UTC)

查询条件: startDate <= 2026-04-12T16:00:00.000Z
结果: 02:00 > 16:00 (前一天) → 不满足 → 查不到任务
```

### 解决方案
修改所有 API 的日期查询逻辑：使用本地时间的日期边界（00:00 和 23:59:59），然后转换为 UTC

```typescript
// 修改前
const targetISO = parseDateString(date).toISOString();  // 当天 00:00 本地 → UTC

// 修改后
const localDayStart = new Date(`${date}T00:00:00`);  // 本地时间 00:00
const localDayEnd = new Date(`${date}T23:59:59`);    // 本地时间 23:59:59
const dayStartISO = localDayStart.toISOString();     // 转 UTC
const dayEndISO = localDayEnd.toISOString();         // 转 UTC
```

### 修改的文件
- `src/app/api/todos/daily/route.ts` - 修复日视图查询边界
- `src/app/api/todos/weekly/route.ts` - 修复周视图查询边界
- `src/app/api/todos/monthly/route.ts` - 修复月视图查询边界
- `src/app/api/todos/quarterly/route.ts` - 修复季度视图查询边界
- `src/app/api/todos/yearly/route.ts` - 修复年度视图查询边界
- `src/app/api/todos/filter/route.ts` - 修复筛选查询边界

---

## 2026-04-13: 更新节假日数据并优化获取机制

### 问题描述
- 静态节假日数据有多处错误（缺少调休日、节假日标记错误）
- 节假日数据获取优先级不合理（静态数据优先于 API）
- 缺乏自动更新机制，无法及时获取下一年数据

### 改动内容

1. **更新静态节假日数据**
   - 从 timor.tech API 获取 2026 年最新数据（39 条记录）
   - 修正错误：添加 2026-02-14、2026-02-23、2026-09-20、2026-09-25/26 调休日
   - 移除错误数据：2026-01-25、2026-04-26、2026-10-08
   - 修复 2026-02-15 从工作日改为春节假期

2. **优化数据获取优先级**
   - 改为：数据库缓存 → 外部 API → 静态数据（兜底）
   - 确保优先使用最新的 API 数据

3. **新增自动预加载机制**
   - `shouldPreloadNextYear()`: 10-12 月期间检查下一年数据
   - `checkAndPreloadNextYear()`: 后台异步检查并预加载
   - 只在数据不存在时获取，避免重复请求

4. **新增手动刷新接口**
   - `/api/holidays?action=refresh&year=YYYY`: 强制刷新指定年份数据
   - `/api/holidays?action=preload`: 手动触发预加载检查

### 修改的文件
- `src/lib/static-holidays.ts` - 更新 2026 年节假日数据
- `src/lib/holiday-service.ts` - 优化优先级，新增预加载和刷新功能
- `src/app/api/holidays/route.ts` - 新增 action 参数支持

---

## 2026-04-13: 新增系统维护功能（管理员专属）

### 改动内容

1. **管理员权限控制**
   - 新增 `src/lib/admin.ts`：通过环境变量 `ADMIN_USER_IDS` 控制管理员权限
   - 新增 `/api/admin/check` API：检查当前用户是否为管理员

2. **节假日数据管理**
   - 新增 `/api/admin/holidays` API：获取缓存状态、手动刷新、预加载
   - 新增 `HolidayManager` 组件：显示各年份数据量、刷新按钮、预加载按钮

3. **缓存清理**
   - 新增 `CacheManager` 组件：清理 localStorage 中的视图状态和查询缓存

4. **系统信息**
   - 新增 `SystemInfo` 组件：显示版本号、运行环境、构建时间

5. **设置页面集成**
   - 新增"系统维护" Tab，仅管理员可见
   - 更新 `use-view-store.ts` 添加 'admin' 类型

6. **国际化**
   - 添加中英文翻译：admin.system、admin.holidays、admin.cache

### 环境变量配置
在 Cloudflare Dashboard 设置：
```
ADMIN_USER_IDS=用户ID1,用户ID2
```

### 修改的文件
- `src/lib/admin.ts` - 新增管理员权限检查
- `src/app/api/admin/check/route.ts` - 新增权限检查 API
- `src/app/api/admin/holidays/route.ts` - 新增节假日管理 API
- `src/components/settings/HolidayManager.tsx` - 新增节假日管理组件
- `src/components/settings/CacheManager.tsx` - 新增缓存管理组件
- `src/components/settings/SystemInfo.tsx` - 新增系统信息组件
- `src/components/views/SettingsView.tsx` - 集成系统维护 Tab
- `src/hooks/use-view-store.ts` - 添加 admin 类型
- `messages/zh.json` - 添加中文翻译
- `messages/en.json` - 添加英文翻译

---

## 2026-04-13: Inbox 捕获箱功能实现

### 改动内容

1. **数据库模型**
   - 新增 `InboxItem` 模型：id, content, userId, createdAt, convertedToTodoId, convertedAt
   - User 模型添加 `inboxItems` 关联

2. **API 端点**
   - `GET /api/inbox` - 获取未转化条目列表
   - `POST /api/inbox` - 创建新捕获条目（content 最大 500 字符）
   - `GET /api/inbox/count` - 获取未处理条目数（用于侧边栏徽章）
   - `PUT /api/inbox/:id` - 更新条目内容
   - `DELETE /api/inbox/:id` - 删除条目
   - `POST /api/inbox/:id/convert` - 转化为正式任务（事务操作）

3. **前端 Hooks**
   - `useInboxItems()` - 获取列表
   - `useInboxCount()` - 获取数量（staleTime: 30s）
   - `useCreateInboxItem()` - 创建（乐观更新）
   - `useUpdateInboxItem()` - 更新内容
   - `useDeleteInboxItem()` - 删除（乐观更新）
   - `useConvertInboxItem()` - 转化（invalidate inbox + todos）

4. **前端组件**
   - `QuickCaptureButton` - 全局悬浮捕获按钮（右下角固定）
     - 点击弹出极简输入面板（Popover）
     - Enter 提交，Shift+Enter 换行，Esc 关闭
     - 全局快捷键：Cmd/Ctrl + Shift + I
     - 在 Inbox 页面内自动隐藏
   - `InboxList` - Inbox 页面主体
     - 列表按 createdAt DESC 排序
     - 支持就地编辑内容
     - 操作：转化为任务、编辑、删除
   - `ConvertToTodoDialog` - 转化对话框
     - 预填 title 为 inbox item 的 content
     - 必填 startDate、dueDate（默认今天）
     - 可选分类和等级
   - `InboxView` - 页面级组件

5. **UI 集成**
   - Sidebar 添加"捕获箱"导航项，显示未处理数量徽章
   - MainLayout 挂载 QuickCaptureButton
   - page.tsx 添加 inbox 视图渲染
   - use-view-store.ts 添加 'inbox' 视图类型

6. **国际化**
   - 添加 `inbox` 命名空间翻译（中/英文）

### 设计原则
- 极致低摩擦：1 次点击 + 打字 + 回车完成记录
- 与任务系统解耦：Inbox 条目不是任务，不占用任何视图
- 双向转化：可升级为正式任务，也可直接删除
- 无 toast 提示：使用轻微视觉反馈

### 修改的文件
- `prisma/schema.prisma` - 新增 InboxItem 模型
- `src/app/api/inbox/route.ts` - 新增列表/创建 API
- `src/app/api/inbox/[id]/route.ts` - 新增更新/删除 API
- `src/app/api/inbox/[id]/convert/route.ts` - 新增转化 API
- `src/app/api/inbox/count/route.ts` - 新增计数 API
- `src/hooks/use-inbox.ts` - 新增数据 hooks
- `src/components/inbox/QuickCaptureButton.tsx` - 新增悬浮捕获按钮
- `src/components/inbox/InboxList.tsx` - 新增列表组件
- `src/components/inbox/ConvertToTodoDialog.tsx` - 新增转化对话框
- `src/components/inbox/InboxView.tsx` - 新增页面组件
- `src/hooks/use-view-store.ts` - 添加 inbox 视图类型
- `src/components/layout/Sidebar.tsx` - 添加导航项和徽章
- `src/components/layout/MainLayout.tsx` - 挂载悬浮按钮
- `src/app/[locale]/page.tsx` - 添加 inbox 视图渲染
- `messages/zh.json` - 添加中文翻译
- `messages/en.json` - 添加英文翻译
- `docs/ARCHITECTURE.md` - 更新架构文档

---

## 2026-04-14: 修复 Inbox 视图切换时的 React hydration 错误

### 问题描述
1. 从捕获箱点击其他栏目时报 React error #310（hooks 顺序改变）
2. 访问捕获箱时报 React error #300（hydration mismatch）
3. YearlyView 月份/星期标签报 MISSING_MESSAGE 错误

### 改动内容

1. **修复 React error #310（Sidebar）**
   - 移除 useInboxCount 的条件 enabled 参数
   - 原因：enabled 依赖 currentView，导航时值变化导致 hooks 顺序改变
   - 解决：始终启用 useInboxCount，避免 hooks 顺序变化

2. **修复 React error #300（hydration mismatch）**
   - 添加 isHydrated 状态等待客户端 hydration 完成
   - 在 Sidebar、Header、QuickCaptureButton、page.tsx 中统一处理
   - hydration 完成前使用默认值，避免 SSR 不匹配

3. **修复 YearlyView MISSING_MESSAGE 错误**
   - MONTH_LABELS 和 DAY_LABELS 数组已经是翻译后的字符串
   - 直接使用数组值，不需要再次调用 t()

4. **InboxList RelativeTime 组件**
   - 已在之前修复，使用 useEffect 延迟渲染相对时间
   - 避免 formatDistanceToNow 在服务端和客户端产生不同结果

### 修改的文件
- `src/components/layout/Sidebar.tsx` - 移除 enabled 条件，添加 isHydrated
- `src/components/layout/Header.tsx` - 添加 isHydrated 处理
- `src/components/inbox/QuickCaptureButton.tsx` - 添加 isHydrated 处理
- `src/app/[locale]/page.tsx` - 添加 isHydrated 处理
- `src/components/views/YearlyView.tsx` - 修复月份/星期标签渲染

---

## 2026-04-14: 修复首页 hydration error #300 根因

### 问题描述
部署后首页直接报 React error #300（hydration mismatch），即使添加了 isHydrated 处理仍然报错。

### 根因分析
use-view-store.ts 在模块顶层计算日期：
```typescript
const now = new Date();
const today = getTodayString();
const currentYear = now.getFullYear();
// ...
```
这些代码在模块导入时执行，服务端和客户端时间可能不同（SSR），导致初始状态不一致。

### 改动内容
1. **移除模块顶层日期计算**
   - 改为函数 `getCurrentDateInfo()` 延迟计算

2. **使用占位初始值**
   - selectedDate: '1970-01-01'
   - calendarYear: 1970
   - calendarMonth: 1
   - 其他日期字段同理

3. **onRehydrateStorage 回调**
   - hydration 完成后更新为真实日期
   - 设置 `_hydrated: true` 标记完成

### 修改的文件
- `src/hooks/use-view-store.ts` - 延迟日期计算到 hydration 后

---

## 2026-04-14: 修复 QuickCaptureButton 违反 React Hooks 规则导致 error #300

### 问题描述
访问网站后页面无法打开，F12 显示 `Minified React error #300`（Rendered fewer hooks than during the previous render）。

### 根因分析
`QuickCaptureButton.tsx` 中存在 React Hooks 规则违反：
- `if (isHydrated && currentView === 'inbox') { return null; }` 的提前返回位于三个 hook 调用之前：
  - `useEffect`（自动聚焦）
  - `useEffect`（全局快捷键）
  - `useCallback`（提交处理）
- 当用户切换到 inbox 视图后，hydration 完成，组件提前返回 null，此次渲染调用的 hooks 数量比上次少，React 抛出 error #300

### 改动内容
- 将三个 hook 调用（`useEffect` × 2，`useCallback` × 1）移到提前返回语句之前
- 确保所有渲染路径下 hooks 调用数量保持一致

### 修改的文件
- `src/components/inbox/QuickCaptureButton.tsx` - 修复 hooks 顺序，将 return null 移至所有 hooks 之后

---

## 2026-04-14: 修复年度视图和季度视图 503 错误

### 问题描述
`/api/todos/yearly` 和 `/api/todos/quarterly` 两个接口在 Cloudflare Workers 生产环境返回 503 错误。

### 根因分析
503 由 Cloudflare Workers **平台层**直接返回，表示 Worker CPU 时间超出限制（非应用代码的 500）。
原因：两个接口在生产环境都使用 Prisma ORM，而 Cloudflare Workers 是无状态的，每次请求都需要重新初始化 `PrismaClient`，初始化本身消耗大量 CPU，导致超限。

### 改动内容
与此前修复 inbox 接口相同的方案，添加 `IS_EDGE` 分支：
- 生产环境（IS_EDGE=true）：使用 D1 原生 SQL，跳过 Prisma 初始化
- 开发环境（IS_EDGE=false）：保留 Prisma 路径不变
- 将 `getDb()` 调用移到 Prisma 路径内，避免在 edge 路径中执行

**yearly 接口优化**：
- 3条聚合 SQL 并行执行（`Promise.all`）：每日完成数、每月完成数、分类统计
- 不再加载全部 Todo 对象，只返回聚合数字

**quarterly 接口优化**：
- 1条 SQL 获取里程碑（JOIN categories + levels）
- 1条 SQL 获取季度整体统计（含高优先级计数）
- 3条 SQL 并行获取各月统计

### 修改的文件
- `src/app/api/todos/yearly/route.ts` - 添加 D1 原生 SQL 路径
- `src/app/api/todos/quarterly/route.ts` - 添加 D1 原生 SQL 路径

---

## 2026-04-14: 全面补全剩余 API 路由的 D1 原生 SQL 路径

### 问题描述
架构审计发现以下接口在生产环境（IS_EDGE）仍然走 Prisma 路径，会触发 CPU 超限 503：
- `recurrence-service.ts` - 周期任务同步，被 daily/weekly/monthly 接口调用
- `todos/weekly/route.ts` - 无 IS_EDGE 判断
- `todos/monthly/route.ts` - 无 IS_EDGE 判断
- `todos/toggle/route.ts` - 高频切换状态接口，无 IS_EDGE 判断
- `todos/[id]/route.ts` - GET/PUT/DELETE 单任务接口，无 IS_EDGE 判断
- `todos/route.ts` - GET 列表 / POST 创建接口，无 IS_EDGE 判断

### 改动内容

**recurrence-service.ts**：
- 新增 `syncRecurringTasksD1()` 函数，使用 D1 原生 SQL
- 单次 JOIN 查询获取所有活跃规则及其模板任务（避免 N+1）
- 存在性检查：`strftime('%Y-%m-%d', dueDate)` 对比日期字符串
- 通过 `crypto.randomUUID()` 生成新任务 ID
- `syncRecurringTasks()` 根据 `IS_EDGE` 分发到对应实现

**weekly/route.ts**：
- 添加 `TODO_JOIN_FIELDS` / `TODO_JOIN_TABLES` / `reshapeTodo` 帮助函数
- D1 路径：date overlap OR 条件查询，JS 端按日期分组
- 将 `getDb()` 移入 Prisma 分支

**monthly/route.ts**：
- 添加 `TODO_JOIN_FIELDS` / `TODO_JOIN_TABLES` / `reshapeTodo` 帮助函数
- D1 路径：日历范围查询 + 当月统计（独立 COUNT 查询）
- 跨天任务展开逻辑保留

**toggle/route.ts**：
- D1 路径：SELECT 当前状态 → UPDATE → SELECT 含 JOIN 的完整任务数据返回
- 将 `getDb()` 移入 Prisma 分支

**todos/[id]/route.ts**：
- 新增 `TODO_JOIN_FIELDS`（含 recurrence_rules 字段）和 `reshapeTodo`
- GET D1 路径：JOIN 查询单条任务
- PUT D1 路径：动态构建 SET 子句，只更新提供的字段；UPDATE 后 SELECT 返回完整数据
- DELETE D1 路径：先检查所有权，再执行 DELETE
- 将 `getDb()` 移入 Prisma 分支

**todos/route.ts**：
- 新增 `TODO_JOIN_FIELDS`（含 recurrence_rules 字段）和 `reshapeTodo`
- GET D1 路径：动态构建 WHERE 条件（status/categoryId/levelId/isMilestone/日期范围）
- POST D1 路径：可选创建 recurrenceRule → INSERT todo → SELECT 含 JOIN 的完整结果返回
- 将 `getDb()` 移入 Prisma 分支

### 修改的文件
- `src/services/recurrence-service.ts` - 添加 D1 路径，IS_EDGE 分发
- `src/app/api/todos/weekly/route.ts` - 添加 D1 路径
- `src/app/api/todos/monthly/route.ts` - 添加 D1 路径
- `src/app/api/todos/toggle/route.ts` - 添加 D1 路径
- `src/app/api/todos/[id]/route.ts` - 添加 D1 路径（GET/PUT/DELETE）
- `src/app/api/todos/route.ts` - 添加 D1 路径（GET/POST）

---

## 2026-04-15: 更新架构文档以匹配实际代码

### 改动内容

根据代码审计结果，更新 `docs/ARCHITECTURE.md` 使其与实际代码保持一致：

1. **项目结构更新**
   - 添加根 API 路由 `src/app/api/route.ts`（健康检查）
   - 添加提醒已发送 API `src/app/api/reminders/[id]/sent/route.ts`
   - 添加捕获箱数据 Hook `src/hooks/use-inbox.ts`
   - 添加 Mutation 管理器 `src/lib/mutation-manager.ts`

2. **API 接口文档更新**
   - 新增 5.0 节：根 API（健康检查）
   - 5.9 节新增：`PUT /api/reminders/:id/sent` 标记提醒已发送

### 修改的文件
- `docs/ARCHITECTURE.md` - 更新项目结构和 API 接口文档

---

## 2026-04-15: 任务统计点击展示明细功能优化

### 改动内容

1. **新建 TaskListDialog 组件**
   - 创建通用任务列表弹窗组件
   - 支持分页（每页 20 条，支持上一页/下一页）
   - 支持按状态筛选（全部/已完成/待完成）
   - 点击任务可查看详情

2. **日历视图统计点击**
   - MonthStats 组件添加 `onStatClick` 回调
   - 总任务、已完成、待完成统计数字可点击
   - 点击后弹出对应任务列表

3. **周视图统计点击**
   - 统计卡片（总任务、已完成、待完成）可点击
   - 点击后弹出对应任务列表

4. **季度视图统计点击**
   - 统计卡片（总任务、已完成）可点击
   - 里程碑统计点击后展示所有里程碑任务

5. **年度视图优化**
   - 星期标签从显示 3 个（一、三、五）改为显示 4 个（日、二、四、六）
   - 已完成统计卡片可点击，展示年度已完成任务
   - 分类统计行可点击，展示该分类下的任务

6. **移动端日历优化**
   - 格子最小宽度从 ~60px 增加到 ~72px
   - 任务标题字体移动端更小（text-[10px]）
   - 网格支持横向滚动

### 修改的文件
- `src/components/task/TaskListDialog.tsx` - 新增通用任务列表弹窗组件
- `src/components/calendar/MonthStats.tsx` - 添加点击回调
- `src/components/views/CalendarView.tsx` - 集成任务列表弹窗
- `src/components/views/WeekView.tsx` - 统计卡片可点击
- `src/components/views/QuarterlyView.tsx` - 统计卡片可点击
- `src/components/views/YearlyView.tsx` - 星期标签调整 + 分类点击
- `src/components/calendar/CalendarCell.tsx` - 移动端显示优化
- `src/components/calendar/CalendarGrid.tsx` - 移动端横向滚动支持

## 2026-04-15: 修复 React Hooks 顺序错误

### 改动内容
- 修复 WeekView.tsx 中 React hooks 规则违反问题
  - 将 `stats`、`importantTasks`、`allTasks`、`handleStatClick`、`filteredTasksForDialog` 声明移到 `if (isLoading)` 之前
- 修复 YearlyView.tsx 中 React hooks 规则违反问题
  - 将 `summary`、`monthlyStats`、`categoryStats` 声明移到 `if (isLoading)` 之前
- 解决 React error #310 "Rendered fewer hooks than during the previous render"

### 修改的文件
- `src/components/views/WeekView.tsx` - 修复 hooks 顺序
- `src/components/views/YearlyView.tsx` - 修复 hooks 顺序

## 2026-04-15: 优化日历视图移动端适配

### 改动内容
- CalendarView 添加水平内边距 `px-4 sm:px-6`，与其他视图保持一致
- CalendarGrid 最小宽度从 350px 增加到 380px，确保日历格子完整显示

### 修改的文件
- `src/components/views/CalendarView.tsx` - 添加移动端水平内边距
- `src/components/calendar/CalendarGrid.tsx` - 增加最小宽度

## 2026-04-15: 重构日历视图和周视图移动端布局

### 改动内容
1. **日历视图移动端布局重构**
   - 移动端统计信息从隐藏改为显示在日历上方
   - 日历格子最小宽度从 48px 增加到 68px
   - 日历格子最小高度从 72px 增加到 80px
   - 日历网格最小宽度从 380px 增加到 490px

2. **周视图移动端布局优化**
   - 周网格最小宽度从 560px 增加到 700px（每列约 100px）
   - 日期列添加最小宽度 100px

### 修改的文件
- `src/components/views/CalendarView.tsx` - 移动端统计信息移到上方
- `src/components/calendar/CalendarGrid.tsx` - 增加最小宽度到 490px
- `src/components/calendar/CalendarCell.tsx` - 增加格子尺寸到 68px × 80px
- `src/components/views/WeekView.tsx` - 增加最小宽度到 700px，日期列添加 min-w

---

## 2026-04-16: 更新文档以匹配实际代码

### 改动内容

1. **CLAUDE.md 更新**
   - 修正数据库类型：PostgreSQL → SQLite/D1
   - 修正框架版本：Next.js 16 → Next.js 15
   - 添加认证技术栈：NextAuth.js v5 (beta) + JWT
   - 补充完整 API 端点列表（原来只有 7 个，现在 40+ 个）
   - 修正环境变量描述：移除 PostgreSQL 相关，添加 NEXTAUTH_SECRET、ADMIN_USER_IDS

2. **ARCHITECTURE.md 更新**
   - 修正密码加密描述：PBKDF2 → bcrypt
   - 补充遗漏的组件目录：
     - `src/components/inbox/` - 捕获箱组件（4 个文件）
     - `src/components/reminder/` - 提醒组件（2 个文件）
     - `src/components/task/TaskListDialog.tsx` - 任务列表弹窗
     - `src/components/providers.tsx` - 全局 Provider
   - 调整 API 章节顺序：5.5 认证 API 移到 5.4 之后

### 修改的文件
- `CLAUDE.md` - 修正技术栈描述，补充 API 端点
- `docs/ARCHITECTURE.md` - 修正密码描述，补充组件，调整章节顺序

---

## 2026-04-20: 修复任务日期显示跨天误判问题

### 问题描述
- 用户创建不跨天任务（如 4月20日 00:00 - 23:59），但在 4月19日和 4月20日都显示该任务
- 任务卡片显示"跨天"标记，但实际是同一天
- 原因：日期存储为 UTC 时间，前端判断跨天时直接从 ISO 字符串截取日期部分，没有考虑时区转换

### 示例分析
```
用户输入：2026-04-20 00:00 - 23:59（北京时间 UTC+8）
存储为UTC：startDate = 2026-04-19T16:00Z, dueDate = 2026-04-20T15:59Z
旧逻辑 split('T')[0]：startDate → "2026-04-19", dueDate → "2026-04-20"
结果：误判为跨天，两天都显示
```

### 改动内容
- 修复 `getDateOnly` 函数：从 UTC ISO 字符串正确转换为本地日期
- 修复 TaskCard 跨天判断和过期判断逻辑
- 修复 OverdueView 和 DayView 历史待办分组逻辑
- 修复 WeekView 拖拽任务时日期判断逻辑

### 修复后的逻辑
```typescript
function getDateOnly(isoString: string): string {
  const date = new Date(isoString);  // 解析 UTC
  // 使用本地时间的年月日
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
```

### 修改的文件
- `src/components/task/TaskCard.tsx` - getDateOnly 函数改为 UTC→本地时间转换
- `src/components/views/OverdueView.tsx` - 分组历史待办时使用本地日期
- `src/components/views/DayView.tsx` - 分组历史待办时使用本地日期
- `src/components/views/WeekView.tsx` - 拖拽判断跨天时使用本地日期

---

## 2026-04-20: 修复编辑任务时日期格式导致的 RangeError

### 问题描述
- 编辑旧任务点击保存后，页面报错 `RangeError: Invalid time value`
- 原因：从 API 获取的 startDate/dueDate 是 ISO datetime 格式（如 `2026-04-20T00:00:00.000Z`）
- 直接传给 `new Date()` 和 `format()` 时，在某些情况下产生无效日期对象
- 导致 `toISOString()` 抛出 RangeError

### 改动内容
1. **新增 `extractDateFromISO` 函数**
   - 从 ISO datetime 提取纯日期部分（`yyyy-MM-dd`）
   - 解决日期显示和 Calendar 组件的格式问题

2. **改进 `extractTimeFromISO` 函数**
   - 添加有效性检查和 fallback
   - 避免 `isNaN(date.getTime())` 错误

3. **改进 `combineDateAndTime` 函数**
   - 添加完整的参数验证
   - 添加日期格式验证
   - 添加 Date 对象有效性检查
   - 提供 fallback 机制

4. **表单初始化时提取日期部分**
   - reset() 使用纯日期格式而非 ISO datetime
   - 确保表单字段值始终是 `yyyy-MM-dd` 格式

5. **日期显示使用 `extractDateFromISO`**
   - Calendar 组件的 selected 属性
   - Button 显示的日期文本

### 修改的文件
- `src/components/task/TaskForm.tsx` - 修复日期处理逻辑
- `src/types/api.ts` - 更新 datetime regex 兼容更多格式

---

## 2026-04-20: 全面修复日期时间时区处理问题

### 问题描述
- 项目中多处存在 `toISOString().split('T')[0]` 用法，会将本地时间转换为 UTC 导致日期偏移
- `new Date()` 对纯日期字符串（如 `2026-04-20`）的解析会将其视为 UTC midnight，在本地时区可能显示为前一天
- 缺乏 Date 对象有效性验证，可能导致 `RangeError: Invalid time value`

### 改动内容

1. **use-view-store.ts**
   - 导入 `format`, `addWeeks`, `subWeeks` from date-fns
   - 替换 `toISOString().split('T')[0]` 为 `format(date, 'yyyy-MM-dd')`
   - 使用中午时间（12:00:00）避免日期边界问题

2. **use-todos.ts**
   - 导入 `format` from date-fns
   - 乐观更新中的 `completedAt` 使用本地日期而非 UTC 日期

3. **TaskDetailDialog.tsx**
   - 新增 `extractDateFromISO()` 函数提取纯日期
   - 改进 `extractTimeFromISO()` 和 `combineDateAndTime()` 添加验证
   - 表单初始化使用纯日期格式
   - Calendar 组件使用 `parseISO` + 中午时间避免时区边界

4. **ConvertToTodoDialog.tsx**
   - 导入 `parseISO` from date-fns
   - 日期显示直接使用字符串而非 `new Date()`
   - Calendar 组件使用 `parseISO` + 中午时间

5. **DayView.tsx**
   - 导入 `parseISO`, `subDays`, `addDays` from date-fns
   - 日期导航使用 `parseISO` + 中午时间
   - Calendar 组件使用 `parseISO` + 中午时间

6. **export/todos/route.ts**
   - 导入 `format` from date-fns
   - CSV 文件名使用本地日期而非 UTC 日期
   - 变量重命名避免与导入的 `format` 函数冲突

### 修改的文件
- `src/hooks/use-view-store.ts` - 修复周导航时区问题
- `src/hooks/use-todos.ts` - 修复乐观更新 completedAt 时区问题
- `src/components/task/TaskDetailDialog.tsx` - 修复日期编辑处理
- `src/components/inbox/ConvertToTodoDialog.tsx` - 修复日期选择处理
- `src/components/views/DayView.tsx` - 修复日导航时区问题
- `src/app/api/export/todos/route.ts` - 修复导出文件名时区问题

---

## 2026-04-20: 新增跨天任务横跨框设计文档

### 改动内容
- 创建跨天任务横跨框设计文档，规划全场景实现方案
- 覆盖范围：PC端日历视图、PC端周视图、移动端日历视图、移动端周视图
- 核心功能：跨天任务以横跨条形式显示，横跨多个日期列

### 设计要点
- 统一数据结构 `CrossDaySpan` 定义跨天任务信息
- 网格定位计算：基于列索引计算 left/width/top 位置
- 多行布局：使用 `assignRowsToSpans` 算法避免重叠
- 移动端适配：简化单元格显示 + Drawer 详情抽屉

### 实施计划
- 第一阶段：PC端日历视图跨天框（2天）
- 第二阶段：PC端周视图跨天框（1.5天）
- 第三阶段：移动端日历视图优化（1天）
- 第四阶段：移动端周视图优化（1天）

### 修改的文件
- `docs/CROSS_DAY_SPAN_DESIGN.md` - 新增设计文档

---

## 2026-04-27: 时间记录表单添加任务关联选择器

### 问题描述
- 时间记录功能数据库层已支持 `todoId` 字段关联任务
- 但表单界面缺少任务选择器 UI，用户无法选择关联的任务

### 改动内容
1. **TimeEntryForm.tsx**
   - 导入 `useTodos` hook 获取待完成任务列表
   - 新增任务选择器 Select 组件
   - 选择器显示任务分类 emoji + 任务标题

2. **翻译文件更新**
   - `messages/zh.json`: 新增 `selectTask`、`noLinkedTask` 翻译
   - `messages/en.json`: 新增 `selectTask`、`noLinkedTask` 翻译

### 修改的文件
- `src/components/time/TimeEntryForm.tsx` - 添加任务选择器 UI
- `messages/zh.json` - 新增中文翻译
- `messages/en.json` - 新增英文翻译

---

## 2026-04-27: 时间记录页面 UI 优化 - 简洁清爽风格

### 问题描述
- 时间记录页面显示拥挤，占满屏幕空间
- 统计区域使用 3 个大卡片 + 分类分布卡片，视觉负担重
- 时间条目卡片信息密集，包含大量 Badge 和按钮

### 改动内容

1. **TimeStatsCard.tsx 重构**
   - 移除 3 个统计卡片 + 分类分布卡片
   - 改为单行简洁统计条：总时长 | 任务时间 | 其他时间
   - 使用分隔线和图标，减少视觉负担

2. **TimeEntryCard.tsx 重构**
   - 移除 Card 包装，改为扁平行布局
   - 布局：时间范围 | emoji | 标题(描述) | 时长 | 操作
   - 操作按钮改为 DropdownMenu，hover 时显示
   - 关联任务改为简洁的箭头指示（→ 任务标题）

3. **TimeView.tsx 优化**
   - 移除标题行（"时间记录"大标题）
   - 日期导航移到头部，使用 ghost 按钮风格
   - 添加最大宽度限制（max-w-3xl）和居中布局
   - 增加水平内边距（px-4 sm:px-6）
   - 空状态提示简化为一行文字

### UI 变化总结
- 从"卡片堆叠"改为"清单列表"风格
- 信息密度降低，留白增加
- 操作按钮隐藏，hover 显示
- 整体视觉更轻盈清爽

### 修改的文件
- `src/components/time/TimeStatsCard.tsx` - 简化为单行统计条
- `src/components/time/TimeEntryCard.tsx` - 简化为扁平行布局
- `src/components/views/TimeView.tsx` - 优化整体布局

---

## 2026-04-27: 新增任务预计耗时字段

### 背景
区分两种场景避免用户困惑：
1. 真正的跨天事项：需要多天才能完成的工作
2. 截止日期长但耗时短的事项：如一周内回复邮件，实际只需几分钟

### 改动内容

1. **数据库层**
   - Prisma schema 新增 `estimatedDuration` 字段（Int?，分钟）
   - 创建迁移文件 `7_add_estimated_duration/migration.sql`

2. **API 层**
   - `src/types/api.ts`: createTodoSchema 和 updateTodoSchema 新增 estimatedDuration 验证
   - `src/app/api/todos/route.ts`: D1 SQL 和 reshapeTodo 函数支持新字段

3. **前端 UI**
   - `src/components/task/TaskForm.tsx`: 新增预计耗时选择器
   - 预设选项：15m/30m/1h/2h/4h/1d/2d/3d
   - `src/hooks/use-todos.ts`: Todo interface 新增字段

4. **国际化**
   - 新增翻译：estimatedDuration、selectDuration、noDuration、minutes、hour、hours、day、days

### 使用说明
- 预计耗时 >= 480分钟（1天）的任务才会显示跨天横跨框
- 未设置预计耗时的任务，按现有逻辑显示（跨天则显示跨天标记）

### 修改的文件
- `prisma/schema.prisma` - 新增 estimatedDuration 字段
- `prisma/migrations/7_add_estimated_duration/migration.sql` - 新增迁移
- `src/types/api.ts` - 新增 schema 验证
- `src/app/api/todos/route.ts` - API 支持新字段
- `src/components/task/TaskForm.tsx` - 新增选择器 UI
- `src/hooks/use-todos.ts` - 新增类型定义
- `messages/zh.json` - 新增中文翻译
- `messages/en.json` - 新增英文翻译

---

## 2026-04-29: 统一项目换行符为 LF

### 背景
Claude Code VSCode 扩展的 diff 显示功能需要精确匹配字符串，但项目使用 CRLF 换行符导致 diff 无法正常打开，报错 "String not found in file"。

### 改动内容

1. **创建 `.editorconfig` 配置文件**
   - 统一项目使用 LF 换行符
   - 统一 UTF-8 编码
   - 统一缩进风格（space，2 格）

2. **转换 174+ 个源文件**
   - 所有 `.ts`、`.tsx` 文件从 CRLF 转换为 LF
   - 配置文件（`package.json`、`tsconfig.json` 等）
   - 翻译文件（`messages/*.json`）
   - 数据库迁移文件

3. **Git 配置**
   - 设置 `core.autocrlf = false` 避免 Git 自动转换

### 修改的文件
- `.editorconfig` - 新增编辑器配置
- 174+ 个源文件 - 换行符 CRLF → LF

---

## 2026-04-29: 跨天任务横跨条功能（Phase 1）

### 背景
月视图和周视图存在以下显示问题：
1. 跨天任务在每个日期单元格重复显示，造成视觉冗余
2. 移动端字体太小，内容难以阅读

### 改动内容

1. **新增类型定义**
   - `src/types/cross-day-span.ts`: CrossDaySpan 接口和 shouldShowSpanningBar 函数
   - 基于 estimatedDuration 判断是否显示横跨条（>= 1440分钟显示）

2. **新增计算逻辑**
   - `src/lib/cross-day-utils.ts`: 横跨条计算和行分配算法
   - computeCalendarSpans(): 从任务数据提取跨天信息
   - assignRowsToSpans(): 贪心算法避免重叠
   - calculateSpanPosition(): 计算位置（left/width/top/height）
   - getCrossWeekSpanFragments(): 处理跨周任务分段渲染

3. **新增组件**
   - `src/components/calendar/CalendarSpanBar.tsx`: 单条横跨条组件
   - `src/components/calendar/CalendarSpanLayer.tsx`: 横跨条覆盖层组件
   - 使用 ResizeObserver 测量单元格尺寸

4. **集成到日历视图**
   - `src/components/calendar/CalendarGrid.tsx`: 
     - 新增 showSpanBars 参数
     - 过滤已显示横跨条的任务避免重复
   - `src/components/views/CalendarView.tsx`:
     - 通过环境变量 NEXT_PUBLIC_ENABLE_SPAN_BARS 控制功能开关

5. **Feature Flag 设计**
   - 使用环境变量控制功能开关
   - 未设置 NEXT_PUBLIC_ENABLE_SPAN_BARS 时功能默认关闭
   - 可按环境（Production/Preview）独立控制

### 使用说明
1. 本功能在 `preview` 分支启用，预览环境可测试
2. 测试稳定后合并到 `feat/cloudflare-deploy` 分支，正式环境启用
3. 仅对 estimatedDuration >= 1440分钟（1天）的跨天任务显示横跨条
4. 未设置 estimatedDuration 的跨天任务默认显示横跨条

### 修改的文件
- `src/types/cross-day-span.ts` - 新增类型定义
- `src/lib/cross-day-utils.ts` - 新增计算逻辑
- `src/components/calendar/CalendarSpanBar.tsx` - 新增横跨条组件
- `src/components/calendar/CalendarSpanLayer.tsx` - 新增覆盖层组件
- `src/components/calendar/CalendarGrid.tsx` - 集成横跨条功能
- `src/components/views/CalendarView.tsx` - 添加 Feature Flag

## 2026-04-29: 修复预计耗时编辑保存和优化时间范围选项

### 改动内容
1. **修复 TaskDetailDialog 预计耗时无法保存的问题**
   - 添加 editEstimatedDuration 状态变量
   - 在 getInitialEditValues 中初始化 estimatedDuration
   - 在 startEditing 和 resetEdit 中正确设置值
   - 在 handleSave 中将 estimatedDuration 包含在更新请求中
   - 添加预计耗时选择器 UI（编辑模式下显示）

2. **统一预计耗时时间范围选项**
   - TaskForm 和 TaskDetailDialog 使用相同的时间范围
   - 新范围：15分钟、1小时、2小时、4小时、8小时、2天、1周、1月、1季度、半年
   - 覆盖从快速小任务到大型项目的常见场景

3. **添加国际化翻译**
   - 在 task 和 taskDetail 两个命名空间添加 week、month、quarter、year 翻译
   - 中英文翻译文件同步更新

### 修改的文件
- `src/components/task/TaskDetailDialog.tsx` - 修复预计耗时编辑保存，添加选择器 UI
- `src/components/task/TaskForm.tsx` - 统一时间范围选项
- `messages/zh.json` - 添加时间单位中文翻译
- `messages/en.json` - 添加时间单位英文翻译

---

## 2026-04-30: Bug 修复 - 任务编辑保存、默认日期、时间记录时区

### 背景
用户反馈三个功能问题：
1. 任务编辑无法正常保存 - estimatedDuration 字段丢失
2. 新建任务默认日期错误 - 直接访问日视图时应支持 URL 参数指定日期
3. 时间记录时区问题 - 时间显示不正确

### 改动内容

1. **修复任务编辑保存失败**
   - 在 DayView.tsx、WeekView.tsx、OverdueView.tsx 的 editingTask 接口中添加 estimatedDuration 字段
   - 原因：编辑任务时 estimatedDuration 未被包含在接口定义中，导致提交时变为 null 覆盖原有值

2. **支持 URL 参数指定日视图日期**
   - DayView.tsx 新增 useSearchParams 读取 URL 中的 `?date=YYYY-MM-DD` 参数
   - 通过 useEffect 同步 URL 日期到 selectedDate
   - 用户可通过 `/day?date=2026-05-01` 直接访问指定日期

3. **修复时间记录时区问题**
   - TimeEntryForm.tsx 的 combineDateAndTime 函数添加 toISOString() 转换
   - 与 TaskForm.tsx 保持一致的时区处理方式（本地时间 → UTC）
   - API 路由使用中午时间 (T12:00:00) 处理纯日期参数，避免时区边界问题

### 修改的文件
- `src/components/views/DayView.tsx` - 添加 estimatedDuration 到接口 + URL 参数支持
- `src/components/views/WeekView.tsx` - 添加 estimatedDuration 到 TaskItem 接口
- `src/components/views/OverdueView.tsx` - 添加 estimatedDuration 到 editingTask 接口
- `src/components/time/TimeEntryForm.tsx` - combineDateAndTime 函数修复时区转换
- `src/app/api/time-entries/route.ts` - 日期过滤逻辑修正
- `src/app/api/time-entries/daily/route.ts` - 日期过滤逻辑修正
- `src/app/api/time-entries/[id]/route.ts` - 更新逻辑修正

---

## 2026-04-30: 更新项目文档

### 改动内容

1. **更新需求说明书**
   - 新增时间追踪模块完成状态
   - 新增跨天横跨框进度状态
   - 新增 2.6 时间追踪模块章节（时间记录、任务关联、预计耗时）

2. **更新架构文档**
   - 项目结构添加 TimeView、time/ 组件目录
   - hooks 添加 use-time-entries.ts
   - API 接口添加 5.12 时间追踪 API
   - 数据模型添加 TimeEntry 模型、Todo 添加 estimatedDuration 字段

3. **更新 API 文档**
   - 新增时间追踪 API 章节
   - 新增任务预计耗时字段说明
   - 更新版本历史

### 修改的文件
- `upload/To Do List 需求说明书.md` - 添加时间追踪模块功能描述
- `docs/ARCHITECTURE.md` - 添加时间追踪模块架构
- `docs/API.md` - 新增时间记录 API 和预计耗时说明

---

## 2026-05-01: 修复 estimatedDuration 无法保存的补充修复

### 问题描述
用户反馈预计耗时选择后实际无法保存，之前的修复不完整。

### 根因分析
通过深入调查发现 4 个数据流断裂点：

1. **DayView.tsx handleEdit 参数类型缺失**
   - editingTask 状态接口已有 estimatedDuration
   - 但 handleEdit 函数参数类型中没有，导致传递时字段被截断

2. **OverdueView.tsx handleEdit 参数类型缺失**
   - 同样问题，handleEdit 参数类型不完整

3. **todos/route.ts Prisma POST 路径缺失**
   - D1 路径正确处理了 estimatedDuration
   - 但 Prisma 路径的 db.todo.create data 中缺少该字段

4. **todos/[id]/route.ts Prisma PUT 路径已正确处理**
   - D1 路径正确
   - Prisma 路径也有 estimatedDuration 处理（lines 229-231）

### 改动内容
- DayView.tsx handleEdit 参数类型添加 estimatedDuration?: number | null
- OverdueView.tsx handleEdit 参数类型添加 estimatedDuration?: number | null
- todos/route.ts Prisma create data 添加 estimatedDuration: validated.estimatedDuration ?? null

### 修改的文件
- `src/components/views/DayView.tsx` - handleEdit 参数添加 estimatedDuration
- `src/components/views/OverdueView.tsx` - handleEdit 参数添加 estimatedDuration
- `src/app/api/todos/route.ts` - Prisma create 添加 estimatedDuration 字段

---

## 2026-05-04: 修复 estimatedDuration 在日/周/月视图 API 中缺失导致显示为"未设置"

### 问题描述
用户修改了任务的预计耗时，数据库中有对应数据，但前端显示为"未设置"，且没有根据预计时间形成跨天任务标记。

### 根因分析
多个 API 端点的 D1 原生 SQL 查询中缺少 `estimatedDuration` 字段：

| 端点 | 文件路径 | 问题 |
|------|----------|------|
| `/api/todos/daily` | `src/app/api/todos/daily/route.ts` | SQL SELECT 和 reshapeTodo 缺失 |
| `/api/todos/weekly` | `src/app/api/todos/weekly/route.ts` | SQL SELECT 和 reshapeTodo 缺失 |
| `/api/todos/monthly` | `src/app/api/todos/monthly/route.ts` | SQL SELECT 和 reshapeTodo 缺失 |

数据流断点：
```
数据库 (estimatedDuration 有值)
    ↓
API (SQL SELECT 缺失该字段) ❌ BUG
    ↓
前端 (estimatedDuration = undefined)
    ↓
显示 "未设置"，跨天标记不显示
```

### 改动内容
1. **daily/route.ts**
   - `TODO_JOIN_FIELDS` 添加 `t.estimatedDuration`
   - `reshapeTodo` 函数添加 `estimatedDuration: row.estimatedDuration`

2. **weekly/route.ts**
   - `TODO_JOIN_FIELDS` 添加 `t.estimatedDuration`
   - `reshapeTodo` 函数添加 `estimatedDuration: row.estimatedDuration`

3. **monthly/route.ts**
   - `TODO_JOIN_FIELDS` 添加 `t.estimatedDuration`
   - `reshapeTodo` 函数添加 `estimatedDuration: row.estimatedDuration`

### 修改的文件
- `src/app/api/todos/daily/route.ts` - D1 SQL 和 reshapeTodo 添加字段
- `src/app/api/todos/weekly/route.ts` - D1 SQL 和 reshapeTodo 添加字段
- `src/app/api/todos/monthly/route.ts` - D1 SQL 和 reshapeTodo 添加字段

---

## 2026-05-04: 启用任务提醒功能

### 背景
项目已有完整的提醒功能基础设施（数据库模型、API、Hooks、组件），但前端未集成，用户无法设置提醒。

### 改动内容

1. **MainLayout.tsx - 挂载通知权限提示**
   - 导入 `NotificationPermissionPrompt` 组件
   - 在布局底部渲染，引导用户开启浏览器通知权限

2. **TaskForm.tsx - 集成提醒管理**
   - 导入 `ReminderManager` 组件和提醒 Hooks
   - 添加 `reminders` 状态管理提醒列表
   - 编辑模式下使用 `useTodoReminders` 加载现有提醒
   - 在表单中添加提醒设置区域（周期任务之后、里程碑之前）
   - 提交时处理提醒：
     - 新建任务：任务创建成功后，用返回的 ID 创建提醒
     - 编辑任务：先删除旧提醒，再创建新提醒

### 功能说明
用户现在可以：
- 创建任务时设置提醒（预设：任务开始时、截止时、提前5/15/30分钟、1/2小时、1天）
- 设置自定义提醒时间
- 编辑任务时修改提醒
- 页面打开时自动收到浏览器通知提醒（需授权通知权限）

### 提醒触发机制
采用前端轮询方式：
- `usePendingReminders` 每分钟检查待发送提醒
- `useNotifications` 发送浏览器通知并标记已发送

### 修改的文件
- `src/components/layout/MainLayout.tsx` - 挂载通知权限提示
- `src/components/task/TaskForm.tsx` - 集成提醒管理组件和逻辑

## 2026-05-05: filter 和 batch 端点添加 D1 原生 SQL 路径

### 改动内容
- `filter/route.ts` 完整重写：认证改为 `getApiSession`，新增 D1 SQL 路径（IS_EDGE 分支），包含 TODO_JOIN_FIELDS/reshapeTodo，动态拼接 categoryId/levelId 查询列
- `batch/route.ts` 完整重写：扩展 Zod schema（新增 completedAt/startDate/dueDate），新增 delete 和 update 操作的 D1 SQL 路径，动态构建 IN 占位符和 SET 子句
- 两个端点原先只有 Prisma 路径，生产环境（Cloudflare Workers）会因 Prisma 初始化 CPU 超限导致 503

### 修改的文件
- `src/app/api/todos/filter/route.ts` - 添加 D1 SQL 路径、认证升级、reshapeTodo
- `src/app/api/todos/batch/route.ts` - 添加 D1 SQL 路径、扩展 Zod schema

## 2026-05-06: 修复新建任务默认日期和英文日期显示

### 改动内容
1. **修复新建任务默认日期问题**
   - 用户在日视图选择 5.7 后新建任务，默认日期仍为今天而非选中日期
   - TaskForm useEffect 仅跟踪 taskId 变化，defaultDate 变化时未重置表单
   - 新增 initializedDefaultDate ref，在新建模式下 defaultDate 变化也触发重置

2. **修复英文 locale 下日期仍显示中文格式**
   - formatDateDisplay 硬编码 'yyyy年MM月dd日' 和 zhCN locale
   - 改为接受可选 locale 参数，自动选择中文或英文格式
   - 中文：yyyy年MM月dd日 | 英文：MMMM d, yyyy (如 May 6, 2025)
   - DayView、Header、OverdueView 的 formatDateDisplay 调用传入 dateFnsLocale

### 修改的文件
- `src/components/task/TaskForm.tsx` - 新建任务时 defaultDate 变化触发表单重置
- `src/lib/date-utils.ts` - formatDateDisplay 支持 locale 参数自动切换格式
- `src/components/views/DayView.tsx` - 传入 dateFnsLocale
- `src/components/layout/Header.tsx` - 传入 dateFnsLocale
- `src/components/views/OverdueView.tsx` - 传入 dateFnsLocale

## 2026-05-07: 代码审查 bug 修复（8项）

### 改动内容
- Fix 1: TaskDetailDialog startEditing 将原始 ISO datetime 赋值给日期字段，改为使用 extractDateFromISO 转换为本地日期
- Fix 2: Zod estimatedDuration max 限制从 10080（7天）改为 525600（约1年），匹配 UI 大时间选项
- Fix 3: TaskForm 表单关闭时清除 initializedTaskId/initializedDefaultDate ref，避免重新打开时残留脏数据
- Fix 4: TaskForm extractDateFromISO 从 split('T')[0]（UTC 日期）改为 new Date + format（本地日期）
- Fix 5: use-view-store goToPreviousWeek 双重 subWeeks 导致跳2周，改为只减1周
- Fix 6: formatDateShort/formatWeekday/formatMonth 添加可选 locale 参数，formatMonth 区分中英文格式
- Fix 7: use-todos 所有 mutationFn 在 res.json() 前添加 res.ok 检查，服务器错误时抛出有意义的错误消息
- Fix 8: TaskForm onSubmit 用 try/catch 包裹 mutation，只在成功时调用 onClose，服务器错误时保持表单打开

### 修改的文件
- `src/components/task/TaskDetailDialog.tsx` - startEditing 使用 extractDateFromISO
- `src/components/task/TaskForm.tsx` - extractDateFromISO 本地日期转换、ref 清除、onSubmit 错误处理
- `src/types/api.ts` - estimatedDuration max 改为 525600
- `src/hooks/use-view-store.ts` - goToPreviousWeek 移除双重减法
- `src/hooks/use-todos.ts` - 所有 mutationFn 添加 HTTP 状态验证
- `src/lib/date-utils.ts` - formatDateShort/formatWeekday/formatMonth 添加 locale 参数

## 2026-05-07: 添加 git push 前检查 WORKLOG.md 的 hook

### 改动内容
- 创建 `scripts/check-worklog.sh` 脚本，在 git push 前拦截并提醒更新 WORKLOG.md
- 在 `.claude/settings.json` 中配置 PreToolUse hook，匹配 `Bash(git push *)` 命令
- 修改 `.gitignore`，允许 `.claude/settings.json` 提交到仓库（其余 .claude 内容仍忽略）

### 修改的文件
- `scripts/check-worklog.sh` - 新增 hook 脚本
- `.claude/settings.json` - 新增 PreToolUse hook 配置
- `.gitignore` - 允许 .claude/settings.json 提交

## 2026-05-07: 改进 worklog hook 为智能检查模式

### 改动内容
- 修改 `scripts/check-worklog.sh`，从无条件拦截改为检查最近一次提交是否包含 WORKLOG.md 改动
- 如果最近提交已包含 WORKLOG.md，允许 push；否则拦截并提醒

### 修改的文件
- `scripts/check-worklog.sh` - 改为智能检查逻辑

## 2026-05-09: DayView 任务类型筛选功能

### 改动内容
- 扩展 TaskType 类型添加 milestone（基础/跨天/多步骤/周期/里程碑）
- 新建 `use-task-type.ts` 任务类型检测工具（getTaskTypes、matchesTaskType、applyFilters）
- 新建 `DayViewFilter.tsx` 筛选栏组件（任务类型按钮组 + 分类下拉 + 等级下拉 + 清除筛选）
- 修改 DayView 添加筛选状态和筛选逻辑，pending/completed 列表使用 filtered 版本
- 逾期(overdue)区域不参与筛选，始终显示
- 添加 dayFilter i18n 翻译（zh/en）

### 修改的文件
- `src/types/index.ts` - 扩展 TaskType 添加 milestone
- `src/hooks/use-task-type.ts` - 新建：任务类型检测和筛选逻辑
- `src/components/task/DayViewFilter.tsx` - 新建：筛选栏UI组件
- `src/components/views/DayView.tsx` - 添加筛选状态、筛选逻辑、渲染筛选栏
- `messages/zh.json` - 添加 dayFilter 翻译
- `messages/en.json` - 添加 dayFilter 翻译

## 2026-05-10: 修复筛选后统计数字和批量选择不一致问题

### 改动内容
- 修改统计卡片（总计/待完成/已完成）使用筛选后的数据而非原始数据
- 修改批量选择范围使用筛选后的任务 ID 列表，全选只选中可见任务

### 修改的文件
- `src/components/views/DayView.tsx` - 统计数字和批量选择改用 filteredTaskIds/filteredPending/filteredCompleted

## 2026-05-10: 全面审查并修正项目文档与代码库不符

### 改动内容
- 重写 README.md：数据库从 PostgreSQL/Supabase 改为 SQLite/D1，补全认证/i18n/捕获箱/时间记录/提醒/API Key 等缺失功能，修正目录结构和部署指引
- 重写 DEPLOYMENT.md：从 Vercel+Supabase 部署改为 Cloudflare Pages+D1 部署，补全 NEXTAUTH_SECRET 等环境变量，修正 seed 端点需认证的说明
- 更新 .env.example：从 Supabase PostgreSQL 格式改为本地 SQLite+认证配置
- 更新 CLOUDFLARE_MIGRATION.md：添加"已完成"状态头部，说明实际选择了 Plan B（D1）而非原计划
- 更新 CLOUDFLARE_EDGE_MIGRATION_PLAN.md：状态从"待执行"改为"已完成"，更新所有阻塞项为已完成
- 更新 CLOUDFLARE_MIGRATION_GUIDE.md：添加过时说明头部，指出 Supabase 环境变量部分已不适用
- 修复 ARCHITECTURE.md：添加 IS_EDGE 双路径架构描述，修正 middleware/auth/cross_day/密码注释/文件路径/D1 连接机制/数据模型关联
- 修复 API.md：修正 5 个端点的认证描述（仅 Session 不支持 Bearer），修正 weekly 参数名，修正 PUT status 不可更新，补全缺失端点概览
- 修复 TODO_PLAN.md：批量操作 UI 标记从"部分完成"改为"已完成"，补全 14 个计划外功能
- 更新 TEST_CASES.md：添加数据库迁移说明和缺失覆盖提示

### 修改的文件
- `README.md` - 全面重写
- `.env.example` - 更新为 SQLite+认证配置
- `docs/DEPLOYMENT.md` - 全面重写为 Cloudflare D1
- `docs/CLOUDFLARE_MIGRATION.md` - 添加状态头部
- `docs/CLOUDFLARE_EDGE_MIGRATION_PLAN.md` - 更新状态和完成项
- `docs/CLOUDFLARE_MIGRATION_GUIDE.md` - 添加过时说明头部
- `docs/ARCHITECTURE.md` - 10 项修正
- `docs/API.md` - 6 项修正
- `docs/TODO_PLAN.md` - 批量操作状态修正 + 补全计划外功能
- `docs/TEST_CASES.md` - 添加迁移和覆盖提示

## 2026-05-11: DayView 筛选范围扩展 — 历史待办(overdue)区域也参与筛选

### 改动内容
- overdue 区域默认跟随筛选条件（类型/分类/等级），Badge 数量随筛选结果更新
- 当筛选激活时，overdue CardHeader 新增「显示全部逾期」切换按钮，用户可临时查看所有逾期任务
- 切换日期时自动重置 showAllOverdue 状态
- 添加 dayFilter i18n 翻译（showAllOverdue / showFiltered）

### 修改的文件
- `src/components/views/DayView.tsx` - 添加 filteredOverdue、displayedOverdue、showAllOverdue 逻辑和切换按钮
- `messages/zh.json` - 添加 showAllOverdue/showFiltered 翻译
- `messages/en.json` - 添加 showAllOverdue/showFiltered 翻译

## 2026-05-12: OverdueView 筛选延续功能

### 改动内容
- DayView 筛选激活时，点击"查看筛选范围全部 →"跳转到 OverdueView 并延续筛选条件
- DayView 无筛选时，按钮文案保持"查看全部 →"
- OverdueView 新增 DayViewFilter 筛选器，支持分类/等级/任务类型筛选
- OverdueView 筛选激活时显示"显示全部逾期 / 仅显示筛选结果" toggle 按钮（不清除筛选条件）
- 通过 useViewStore.overdueFilter 临时传递筛选状态，跳转后立即清空避免残留

### 修改的文件
- `src/hooks/use-view-store.ts` - 新增 overdueFilter 字段和 setOverdueFilter 方法
- `src/components/views/DayView.tsx` - handleViewAllOverdue 传递筛选状态，按钮文案区分筛选状态
- `src/components/views/OverdueView.tsx` - 引入 DayViewFilter、applyFilters、筛选逻辑和 toggle 按钮
- `messages/zh.json` - 新增 dayFilter.viewAllFiltered、overdue.showAllOverdue/showFiltered 翻译
- `messages/en.json` - 新增 dayFilter.viewAllFiltered、overdue.showAllOverdue/showFiltered 翻译

## 2026-05-14: 画中画悬浮待办窗 (Document PiP) 功能

### 改动内容

1. **PiP 窗口核心模块**
   - 新建 `pip-types.ts`：精简任务数据结构和跨窗口消息协议定义
   - 新建 `broadcast-sync.ts`：BroadcastChannel 跨窗口同步模块
   - 新建 `pip-styles.ts`：PiP 窗口纯 CSS 样式（注入到独立 document）
   - 新建 `PiPMiniApp.ts`：vanilla JS 迷你应用，在 PiP 窗口渲染任务列表、checkbox 切换、快速添加
   - 新建 `PiPManager.ts`：生命周期管理器（打开/关闭/数据同步），Chrome 116+ Document PiP API

2. **触发按钮和回退面板**
   - 新建 `FloatTodoButton.tsx`：左下角悬浮按钮，Chrome 打开 PiP 窗口，其他浏览器显示浮动面板
   - 新建 `FloatingPanel.tsx`：非 Chrome 回退方案，可拖拽、可折叠，在应用内显示迷你待办列表

3. **集成修改**
   - MainLayout.tsx：添加 FloatTodoButton
   - use-view-store.ts：新增 pipWindowOpen、floatingPanelOpen、floatingPanelPosition 状态
   - messages/zh.json/en.json：新增 pip 命名空间翻译

4. **浏览器兼容**
   - Chrome 116+：使用 Document Picture-in-Picture API 创建置顶悬浮窗
   - 其他浏览器：回退到应用内浮动面板（可拖拽可折叠）

### 修改的文件
- `src/components/pip/pip-types.ts` - 新增类型定义
- `src/components/pip/broadcast-sync.ts` - 新增跨窗口同步
- `src/components/pip/pip-styles.ts` - 新增 PiP 窗口样式
- `src/components/pip/PiPMiniApp.ts` - 新增迷你应用
- `src/components/pip/PiPManager.ts` - 新增管理器
- `src/components/pip/FloatTodoButton.tsx` - 新增触发按钮
- `src/components/pip/FloatingPanel.tsx` - 新增回退面板
- `src/components/layout/MainLayout.tsx` - 添加 FloatTodoButton
- `src/hooks/use-view-store.ts` - 新增 PiP 状态字段
- `messages/zh.json` - 新增 pip 翻译
- `messages/en.json` - 新增 pip 翻译

## 2026-05-14: 5 个 API 路由添加 D1 原生 SQL 路径 (IS_EDGE 分支)

### 改动内容
为以下 5 个 API 路由添加 `IS_EDGE` 分支，生产环境使用 D1 原生 SQL 绕过 Prisma 初始化开销，开发环境保留 Prisma 路径不变：

1. **categories/[id]/route.ts** - GET/PUT/DELETE 三个处理器
   - GET: `SELECT c.*, (SELECT COUNT(*) FROM todos WHERE categoryId = c.id) as todoCount` 子查询
   - PUT: SELECT 验证所有权 + SELECT 检查重名 + 动态构建 `UPDATE categories SET` 子句
   - DELETE: SELECT 含子查询检查关联任务数 + `DELETE FROM categories WHERE id = ?`

2. **api-keys/route.ts** - GET/POST 两个处理器
   - GET: `SELECT id, name, createdAt, lastUsedAt, expiresAt FROM api_keys WHERE userId = ?`
   - POST: SELECT 检查重名 + `INSERT INTO api_keys` 使用 `crypto.randomUUID()` 生成 ID

3. **api-keys/[id]/route.ts** - DELETE 处理器
   - SELECT 验证所有权 + `DELETE FROM api_keys WHERE id = ?`

4. **todos/[id]/subtask/route.ts** - PUT 处理器
   - SELECT 获取任务 subTasks + JS 端解析/更新 JSON + 检查 allDone + 动态 UPDATE SET 子句
   - 新增 TODO_JOIN_FIELDS/reshapeTodo 用于 UPDATE 后 SELECT 返回完整任务数据

5. **todos/[id]/reminders/route.ts** - GET/POST 两个处理器
   - GET: SELECT 验证任务所有权 + `SELECT ... FROM reminders WHERE todoId = ?`
   - POST: SELECT 验证所有权 + 检查 remindAt 是否已过 + `INSERT INTO reminders`
   - D1 路径中 `sent` 字段存储为 INTEGER 0/1，返回时转换为 Boolean

### 修改的文件
- `src/app/api/categories/[id]/route.ts` - 添加 IS_EDGE 分支（GET/PUT/DELETE）
- `src/app/api/api-keys/route.ts` - 添加 IS_EDGE 分支（GET/POST）
- `src/app/api/api-keys/[id]/route.ts` - 添加 IS_EDGE 分支（DELETE）
- `src/app/api/todos/[id]/subtask/route.ts` - 添加 IS_EDGE 分支（PUT）+ reshapeTodo
- `src/app/api/todos/[id]/reminders/route.ts` - 添加 IS_EDGE 分支（GET/POST）

## 2026-05-14: V1.0 基线版本全面修复

### 改动内容
1. **修复部署配置冲突 (C1)**: `deploy:cf` 脚本项目名从 `todolist` 改为 `todolist-cf`，与 wrangler.toml 保持一致
2. **修复种子数据密码格式 (C4)**: `d1-data.sql` 中的 bcrypt 哈希替换为 PBKDF2 格式，使种子用户可正常登录
3. **验证构建类型安全 (C5)**: 移除 `ignoreBuildErrors` 后构建失败（next-auth v5 beta 与 edge runtime 类型不兼容），已恢复并加注释说明原因
4. **清理环境变量 (C2)**: `.env` 和 `.env.local` 移除 Supabase PostgreSQL 死代码，改为本地 SQLite 配置
5. **归档 PostgreSQL 遗留迁移 (C3)**: 迁移 0-4 移至 `prisma/migrations/_legacy_postgresql/`，标记为 PostgreSQL-only
6. **为 16 个端点添加 D1 边缘路径**: 所有缺失 IS_EDGE 分支的 API 路由已添加 D1 原生 SQL 路径，生产环境不再依赖 Prisma fallback
7. **统一认证方式**: 全部 API 路由从 `getAuthSession` (仅 Session) 改为 `getApiSession` (Bearer Token + Session 双认证)，`api-auth.ts` 也添加了 IS_EDGE D1 路径
8. **修复 i18n 硬编码中文**: ConvertToTodoDialog 中的 `'选择日期'` 和 `'取消'` fallback 替换为 i18n 翻译 key
9. **修复文档错误**: DEPLOYMENT.md 中 D1 schema 初始化路径从错误的 `000_init/migration.sql` 改为 `d1-schema.sql`

### 修改的文件
- `package.json` - deploy:cf 项目名修正
- `d1-data.sql` - bcrypt→PBKDF2 密码哈希替换
- `next.config.ts` - ignoreBuildErrors 加注释说明
- `.env`, `.env.local` - 清理 Supabase 死代码
- `prisma/migrations/_legacy_postgresql/` - 归档 PostgreSQL 迁移 (0-4)
- `src/lib/api-auth.ts` - verifyApiToken 添加 IS_EDGE D1 路径
- `src/app/api/auth/register/route.ts` - D1 路径 + getApiSession
- `src/app/api/auth/forgot-password/route.ts` - D1 路径 + getApiSession
- `src/app/api/auth/reset-password/route.ts` - D1 路径 + getApiSession
- `src/app/api/auth/change-password/route.ts` - D1 路径 + getApiSession
- `src/app/api/reminders/pending/route.ts` - D1 路径 + getApiSession
- `src/app/api/reminders/[id]/route.ts` - D1 路径 + getApiSession
- `src/app/api/reminders/[id]/sent/route.ts` - D1 路径 + getApiSession
- `src/app/api/categories/route.ts` - D1 路径 + getApiSession
- `src/app/api/categories/[id]/route.ts` - D1 路径 + getApiSession
- `src/app/api/api-keys/route.ts` - D1 路径 + getApiSession
- `src/app/api/api-keys/[id]/route.ts` - D1 路径 + getApiSession
- `src/app/api/todos/[id]/subtask/route.ts` - D1 路径 + getApiSession
- `src/app/api/todos/[id]/reminders/route.ts` - D1 路径 + getApiSession
- `src/app/api/todos/daily/route.ts` - getApiSession
- `src/app/api/todos/weekly/route.ts` - getApiSession
- `src/app/api/todos/monthly/route.ts` - getApiSession
- `src/app/api/todos/quarterly/route.ts` - getApiSession
- `src/app/api/todos/yearly/route.ts` - getApiSession
- `src/app/api/export/todos/route.ts` - D1 路径
- `src/app/api/export/backup/route.ts` - D1 路径
- `src/app/api/sync/route.ts` - D1 路径
- `src/app/api/holidays/route.ts` - D1 路径
- `src/app/api/seed/route.ts` - D1 路径 + getApiSession
- `src/components/inbox/ConvertToTodoDialog.tsx` - 硬编码中文→i18n
- `messages/zh.json`, `messages/en.json` - 新增 selectDate key
- `docs/DEPLOYMENT.md` - D1 schema 初始化路径修正

## 2026-05-15: PiP 悬浮窗 5 个问题修复

### 改动内容
- 修复 PiP 窗口黑色背景问题：改为 class-based 暗色模式（`.dark` class），主窗口通过 THEME_CHANGE 消息同步主题
- 修复主界面 toggle 不同步到 PiP：在 useToggleTodo onSuccess 中发送 TASK_TOGGLE 消息到 PiP
- 增强 PiP add task：从仅 title 输入改为 title + category 下拉 + level 下拉，FloatingPanel 同步增强
- 修复 PiP add task 不同步回主界面：TASK_CREATED 消息改为携带完整 PipTaskItem 数据，不再只发 title
- 修复置顶偶发失效：移除 pagehide 直接触发 cleanup，改为心跳机制（PING/PONG），连续 3 次 PING 无 PONG 判定窗口死亡
- 新增置顶控制按钮：PiP 窗口顶部 pin icon 按钮，点击可切换置顶状态

### 修改的文件
- `src/components/pip/pip-types.ts` - 新增 PipCategory/PipLevel 类型、THEME_CHANGE/PING/PONG/PIN_TOGGLE 消息、TASK_CREATED payload 改为完整 task
- `src/components/pip/pip-styles.ts` - 替换 media query 为 class-based 暗色模式，新增 select 下拉/置顶按钮/add bar 两行布局样式
- `src/components/pip/PiPMiniApp.ts` - init 传入 isDark，处理 THEME_CHANGE/TASK_TOGGLE/PING，add bar 增加 category+level select，TASK_CREATED 发完整 task，置顶按钮 DOM
- `src/components/pip/PiPManager.ts` - openPipWindow 传入 categories/levels/isDark，sendDataRefresh/sendTaskToggle/focusPipWindow，心跳机制，主题 MutationObserver 监听
- `src/components/pip/FloatTodoButton.tsx` - 传入 categories/levels 数据给 PiPManager
- `src/components/pip/FloatingPanel.tsx` - 增加 category + level 选择器
- `src/hooks/use-todos.ts` - useToggleTodo onSuccess 中调用 PiPManager.sendTaskToggle

## 2026-05-15: PiP 悬浮窗 toggle 乐观同步修复

### 改动内容
- 修复 PiP 悬浮窗勾选任务后主窗口不即时更新：TASK_TOGGLE 消息增加 newStatus 字段，主窗口收到后执行乐观缓存更新（递归遍历 queryClient 所有 todos 数据直接修改 status/completedAt），再 invalidate 确保最终一致

### 修改的文件
- `src/components/pip/pip-types.ts` - PipToMainMessage TASK_TOGGLE 增加 newStatus 字段
- `src/components/pip/PiPMiniApp.ts` - handleToggleTask 发消息携带 newStatus
- `src/components/pip/PiPManager.ts` - TASK_TOGGLE handler 从单纯 invalidate 改为乐观更新 + invalidate

## 2026-05-16: 项目文档全面审计与修复

### 改动内容
- docs/ARCHITECTURE.md：修正 IS_EDGE 路径数量(21+→38)、PiP 系统缺失、月度路由同步声明错误、"记住我30天"不存在、双 NextAuth 配置、reshapeTodo 非共享而是内联重复、User.securityAnswerAttempts 类型(Int?→Int @default(0))、toast 库(sonner)、缺失目录(pip/、DayViewFilter)、API 路由(inbox/time-entries)、schema @@map/@@index/@onDelete、节假日备源(ailcc.com)、环境变量
- docs/API.md：修正认证描述(仅Session→Bearer+Session双支持)、6 个缺失端点、toggle 行为描述、filter 必填参数、batch update 字段、API keys 约束、inbox includeConverted、categories/levels todoCount
- docs/DEPLOYMENT.md：删除不存在 d1-schema.sql 引用、修正 db:migrate 误导、添加 NODE_ENV 说明、修正 NEXTAUTH_URL 重复设置、修正 dev:cf 双重构建、添加 preview:cf 缺少 nodejs_compat 说明
- CLAUDE.md：修正 Prisma 导入模式(生产用 await getDb)、修正 Todo 日期(DateTime而非String)、新增 time-entries 端点、pip 目录、NEXTAUTH_URL、dev:cf/build:cf/deploy:cf 命令
- README.md：新增 PiP 功能、pip 目录、Todo in_progress 状态、RecurrenceRule 频率值
- prisma/schema.prisma：修正 password 和 securityAnswer 注释(bcrypt→PBKDF2)
- docs/TODO_PLAN.md：修正 RecurrenceRule schema 片段(String→DateTime、频率大小写、byDay 格式)
- docs/features/README.md：修正 Next.js 版本(16→15.2.4)、标注 4 个提案为未实现
- docs/CLOUDFLARE_MIGRATION.md：标注 PostgreSQL 内容废弃、修正 wrangler.toml、修正项目名(todolist-cf)
- docs/CLOUDFLARE_EDGE_MIGRATION_PLAN.md：标注 Plan A 未采用、修正 db.ts 代码样本、标注 @prisma/adapter-pg 不在 package.json
- docs/CLOUDFLARE_MIGRATION_GUIDE.md：升级过时警告、修正项目名、修正 wrangler.toml、补全 edge runtime 文件列表、删除 Neon 引用、标注图片 loader 改为 unoptimized
- docs/CROSS_DAY_SPAN_DESIGN.md：添加实现状态警告（10 个提议文件全部不存在）
- docs/TEST_CASES.md：修正 TC-1.2 注释（数据层面可执行，不依赖未实现的视觉组件）

### 修改的文件
- `docs/ARCHITECTURE.md` - 14 项修正
- `docs/API.md` - 11 项修正
- `docs/DEPLOYMENT.md` - 7 项修正
- `CLAUDE.md` - 7 项修正
- `README.md` - 4 项修正
- `prisma/schema.prisma` - 2 项注释修正
- `docs/TODO_PLAN.md` - 3 项修正
- `docs/features/README.md` - 2 项修正
- `docs/CLOUDFLARE_MIGRATION.md` - 多项修正
- `docs/CLOUDFLARE_EDGE_MIGRATION_PLAN.md` - 多项修正
- `docs/CLOUDFLARE_MIGRATION_GUIDE.md` - 多项修正
- `docs/CROSS_DAY_SPAN_DESIGN.md` - 1 项修正
- `docs/TEST_CASES.md` - 1 项修正

## 2026-05-16: PiP 悬浮窗分类/等级选择框空内容修复

### 改动内容
- 修复 PiP 悬浮窗分类和等级下拉选择框为空：PiPManager PIP_READY handler 从空 break 改为发送 INIT 消息（携带 tasks/categories/levels/date/isDark），PiPMiniApp fetchDailyTodos 兜底增加 /api/categories 和 /api/levels 请求

### 修改的文件
- `src/components/pip/PiPManager.ts` - 新增实例变量保存初始数据，PIP_READY handler 发送 INIT 消息
- `src/components/pip/PiPMiniApp.ts` - fetchDailyTodos 兜底增加 categories/levels API 请求

## 2026-05-17: PiP 悬浮窗三个问题修复

### 改动内容
- 移除 PiP 悬浮窗多余的 close 按钮（浏览器自带关闭功能）
- 主窗口创建任务后自动同步到 PiP 悬浮窗（新增 TASK_CREATED 消息类型和 sendDataRefreshToPipNewTask 方法）
- PiP 悬浮窗支持展开/收起子任务：点击标题展开子任务列表，子任务 checkbox 可单独切换
- fetchDailyTodos 增加 subTasks 字段解析，todoToPipTask 也同步解析子任务 JSON

### 修改的文件
- `src/components/pip/PiPMiniApp.ts` - 移除 close 按钮 DOM 和事件、增加子任务展开/收起交互、增加子任务 checkbox toggle、fetchDailyTodos 增加 subTasks 解析
- `src/components/pip/PiPManager.ts` - 新增 sendDataRefreshToPipNewTask 方法
- `src/components/pip/pip-types.ts` - 新增 PipSubTask 接口、PipTaskItem 增加 subTasks 字段、MainToPipMessage 增加 TASK_CREATED 类型
- `src/components/pip/broadcast-sync.ts` - todoToPipTask 解析 subTasks JSON

## 2026-06-01: 侧边栏折叠 + 周视图/日历视图显示优化

### 改动内容
- 侧边栏支持桌面端折叠/展开：256px → 64px 图标模式，释放约 192px 横向空间
- 新增 sidebarCollapsed 状态（Zustand + localStorage 持久化），与移动端 sidebarOpen 状态独立
- 折叠态下导航项仅显示图标 + Tooltip（右侧），展开态保持当前三行布局
- 周视图 TaskCard：truncate → line-clamp-2（两行标题），新增分类 emoji + 循环/里程碑辅助标记
- 周视图 DateColumn：增大滚动区域 max-h-500px，容器 max-w-full 放宽，间距微调
- 日历视图容器：max-w-6xl → max-w-7xl，maxVisibleTasks 3 → 4
- CalendarCell：增大格子 min-h/padding，文字字号 10px→11px，间距增大
- CalendarCell 任务区域：overflow-hidden → overflow-y-auto 滚动 + 自定义滚动条
- CalendarCell "+N more" 可点击打开该日期完整任务列表弹窗
- globals.css 新增 week-task-list 和 calendar-cell-scroll 自定义滚动条样式

### 修改的文件
- `src/hooks/use-view-store.ts` - 新增 sidebarCollapsed/setSidebarCollapsed/toggleSidebarCollapsed，partialize 持久化
- `src/components/layout/Sidebar.tsx` - 折叠/展开双态重构（动态宽度 w-64/w-16、Tooltip 导航、ChevronLeft 折叠按钮）
- `src/components/views/WeekView.tsx` - TaskCard line-clamp-2 + emoji + 辅助标记 + p-2；DateColumn max-h 增大 + week-task-list 滚动条；容器 max-w-full；网格间距 gap 微调
- `src/components/views/CalendarView.tsx` - 容器 max-w-7xl；maxVisibleTasks=4；新增 handleMoreClick 和 onMoreClick 传递
- `src/components/calendar/CalendarCell.tsx` - 格子 min-h/padding 增大；文字字号/间距微调；任务区域 overflow-y-auto 滚动；新增 onMoreClick prop
- `src/components/calendar/CalendarGrid.tsx` - 间距 gap 微调；maxVisibleTasks=4；新增 onMoreClick 传递
- `src/app/globals.css` - 新增 .week-task-list 和 .calendar-cell-scroll 自定义滚动条样式
- `src/components/pip/pip-styles.ts` - 移除 .pip-close-btn CSS、新增子任务相关样式
- `src/hooks/use-todos.ts` - useCreateTodo onSuccess 中同步新任务到 PiP

## 2026-09-02: 周期任务月/年递增语义修复 + 补齐视图同步 + 问号说明

### 改动内容
- 修复月/年周期任务在对应日期不生成实例的问题：`calculateOccurrenceDates` 中 `MONTHLY`/`YEARLY` 不再走 cron「每月/年固定第 N 天」语义，改为从规则 `startDate` 用 `addMonths`/`addYears` 按月/年相对递增（如「8/31 每 3 个月」正确落在 11/30、次年 2/28，而非 10/1、次年 1/1）
- 补齐 monthly/quarterly/yearly 三个视图的周期任务同步触发（此前只有 daily/weekly 会生成实例，导致切到月/季/年视图看不到周期任务实例）
- 修复周期任务间隔输入框 `type="number"` 无法清空的问题（backspace 删不掉默认值 1，导致「3」拼成「13」）：改为 `type="text"` + `inputMode="numeric"` + 非数字过滤 + 空值回退 1
- 在「周期任务」标题旁新增问号图标 + Tooltip 悬停说明

### 修改的文件
- `src/lib/cron-utils.ts` - 新增 `generateMonthlyYearlyDates`，MONTHLY/YEARLY 改用 addMonths/addYears 相对递增
- `src/app/api/todos/monthly/route.ts` - 查询前加入周期任务同步触发
- `src/app/api/todos/quarterly/route.ts` - 查询前加入周期任务同步触发
- `src/app/api/todos/yearly/route.ts` - 查询前加入周期任务同步触发
- `src/components/task/TaskForm.tsx` - interval 输入框修复 + 问号 Tooltip
- `messages/zh.json` - 新增 task.recurringHint
- `messages/en.json` - 新增 task.recurringHint

---

## 2026-11-25: 周期任务幂等修复 — 唯一索引 + INSERT OR IGNORE + 存量去重脚本

### 改动内容
- 修复周期任务并发重复生成问题（PiP 悬浮窗 + 主窗口同时触发 sync 导致生产 D1 出现重复实例）
- 新增唯一索引 idx_todos_rule_date_title（parentRuleId, date(dueDate), title），d1-schema.sql 与 prisma/schema.prisma 双侧声明
- D1 路径 INSERT 改为 INSERT OR IGNORE，依赖唯一索引实现幂等；meta.changes=0 计入 skipped
- Prisma 路径周期实例 dueDate 恒为 <occurrenceDate>T00:00:00.000Z，与 D1 路径语义统一；UNIQUE 冲突静默跳过计 skipped，其他错误上抛不再吞
- 删除无调用方的 syncUpcomingWeek/syncUpcomingMonth 死代码
- d1.ts run() 返回 { meta: { changes } } 以感知 INSERT OR IGNORE 实际插入行为
- holidays API preload/refresh 管理操作添加认证（getApiSession）+ 限流（enforceRateLimit），默认 GET 查询保持公开只读
- 新增一次性存量去重脚本 scripts/dedup-recurrence-instances.ts（dry-run/--apply 双模式，输出生产 D1 控制台可执行 SQL）
- 部署顺序：生产 D1 先执行去重 SQL，再建唯一索引；本地开发库可用脚本 --apply

### 修改的文件
- `d1-schema.sql` - 新增唯一索引声明
- `prisma/schema.prisma` - Prisma 侧索引声明对齐
- `src/services/recurrence-service.ts` - 幂等插入 + 语义统一 + 删除死代码
- `src/lib/d1.ts` - run() 返回 changes 元数据
- `src/app/api/holidays/route.ts` - 管理操作认证 + 限流
- `scripts/dedup-recurrence-instances.ts` - 新增存量去重脚本

---

## 2026-12-21: 跨天任务长条 — 月历/周视图跨天任务横跨展示

### 改动内容
- 新增跨天任务长条（span bar）渲染：跨天任务（按 startDate 与 dueDate 日期部分不同判定）在月历/周视图中以横跨多天的长条展示，不再每天重复一个
- 核心算法：按 id 去重 -> 截断到网格边界 -> 按周行拆分片段（跨周长条首尾带延续箭头）-> 贪心分配行（lane，每行上限 3 条，放不下的任务退回格子/列内常规显示）
- 长条定位：格子/列挂 data-cell-date、格内占位区挂 data-cell-span-area，长条层通过 getBoundingClientRect 实测 + ResizeObserver 跟踪，响应式高度/gap/横向滚动自适应（不沿用 preview 分支硬编码尺寸的 PoC）
- 月历：长条按等级着色，点击打开任务详情；周视图：长条带完成勾选，点击打开编辑表单
- 修复 bug：月历 `+N 更多` 弹窗此前错误展示整月任务，现展示当日任务；全月/周任务列表按 id 去重（跨天任务重复行消除）
- 修复 bug：周视图 handleDragEnd 把 over.id（可能是任务 id）直接当日期用导致 Invalid Date，现优先取 droppable 携带的日期，任务卡片场景回退查找所在列
- 修复 lint 基础设施：eslint.config.mjs 改用 FlatCompat（eslint-config-next 15.x 仅提供 legacy eslintrc，原 flat import 在 ESLint 9 下无法加载）；use-todos.ts 三处 PiP 同步 require() 加 eslint-disable 保留原同步行为
- 首版取舍：长条不支持拖拽改期（改期走详情/编辑表单）；移动端沿用同一套渲染，未做独立抽屉方案

### 新增文件
- `src/lib/cross-day-utils.ts` - 跨天长条计算核心（computeSpanLayout / SpanSegment / SPAN_LANE_HEIGHT）
- `src/components/calendar/TaskSpanBar.tsx` - 长条组件（等级色/完成态/延续箭头/可选勾选）
- `src/components/calendar/TaskSpanLayer.tsx` - 长条覆盖层（实测定位 + ResizeObserver，月历/周视图共用）

### 修改的文件
- `src/components/calendar/CalendarGrid.tsx` - 挂载长条层、计算布局、格子过滤已上长条的任务
- `src/components/calendar/CalendarCell.tsx` - 加 data-cell-date 锚点与长条占位区（reservedLanes）
- `src/components/views/CalendarView.tsx` - 修复 +N 弹窗展示当日任务；allTasks 按 id 去重
- `src/components/views/WeekView.tsx` - 挂载长条层（带勾选）、列过滤+占位、修复 handleDragEnd over.id bug、allTasks 去重
- `src/hooks/use-todos.ts` - 导出 Todo 接口；PiP 同步 require() 加 eslint-disable
- `eslint.config.mjs` - FlatCompat 修复 ESLint 9 加载失败
- `docs/CROSS_DAY_SPAN_DESIGN.md` - 实现状态说明更新

### 验证
- 本次改动文件 ESLint 0 错误；tsc 无新增错误（WeekView:566 为预存问题，经 git show HEAD 比对确认）；`bun run build` 生产构建通过
- 手动验证建议：创建跨 2/3 天任务 -> 月历/周视图检查长条横跨与延续箭头 -> 点长条打开详情/编辑 -> 勾选切换完成 -> 拖拽列内任务到另一列检查改期 -> +N 弹窗检查当日任务

## 2026-12-21: 修复跨天任务长条不渲染（时序 bug）

### 问题
- 用户反馈：月历/周视图占位生效（格内内容被下压）但长条一处都没渲染
- 根因：React commit 冒泡顺序——子组件（TaskSpanLayer）的 useLayoutEffect 先于父级 host 元素（gridWrapper/weekGrid 的 div）ref attach 执行，首次挂载时 containerRef.current 为 null，measure() 空跑返回；且 ResizeObserver/resize 监听也因 container 为 null 未注册，之后没有任何机制再次触发测量，positioned 永远为空

### 修复
- TaskSpanLayer 的 layoutEffect 改为 setup() 模式：ref 为 null 时用 requestAnimationFrame 兜底（1-2 帧内等 ref attach 后）再测量并注册 ResizeObserver/resize 监听；cleanup 正确取消 rAF 与 observer
- 复现与验证：jsdom（临时安装后已清理）完整渲染 CalendarGrid 复现该 bug（修复前长条 0，修复后 3 条全部渲染且坐标逐项核对正确）；算法单测（computeSpanLayout 35 格月历、3 跨天任务、3 lane）输出与视觉症状精确吻合

### 修改的文件
- `src/components/calendar/TaskSpanLayer.tsx` - setup() + rAF 兜底修复挂载时序；同步修复 observer 注册时机

### 验证
- 改动文件 ESLint 0 错误；`bun run build` 生产构建通过；jsdom 集成测试 3 条长条渲染正确（临时测试脚本已删除，jsdom 依赖已卸载并恢复 package.json/package-lock.json）

## 2026-12-21: 优先级颜色改为 F43F5E/8B5CF6/0EA5E9 并支持用户自定义配置

### 改动内容
- 高/中/低优先级默认色分别改为 `#F43F5E`（rose）/ `#8B5CF6`（violet）/ `#0EA5E9`（sky），通过 `:root` CSS 变量（`--priority-high/medium/low`）实现，SSR 零 hydration mismatch
- 新功能：设置页"任务等级"Tab 新增"优先级颜色"卡片，支持用户自行配置三个优先级的颜色：
  - 13 个标准预设色板一键选择
  - 原生调色板（`<input type="color">`）自定义任意颜色
  - 重复检测：不同优先级颜色按归一化后的编码（统一小写、6 位展开、去空格）比较，编码完全相同则判定冲突——实时红色警示、保存按钮禁用、store 层二次拦截
  - 恢复默认、保存后 toast 反馈；配置经 zustand persist 存 localStorage（`todo-list-priority-colors`），MainLayout 挂全局 hook 注入 CSS 变量，全应用即时生效
- 全部优先级色消费点改造：跨天长条（主色实底+白字）、月历格内圆点、月历图例、周视图卡片圆点（拖拽卡+悬浮卡）、+N 弹窗圆点、任务列表边框徽章、PiP 悬浮面板 H/M/L 徽章、详情弹窗等级徽章、设置页等级色块与等级说明文字

### 架构决策（ADR）
- 选择 CSS 变量方案而非每组件订阅 store：组件渲染 `style={{ backgroundColor: 'var(--priority-x)' }}`，服务端与客户端输出一致，避免 zustand persist 异步 hydration 造成的闪烁与 mismatch；且颜色更新只触发顶层一次 effect，各视图组件零 re-render
- 已知风险与规避：`<input type="color">` 始终返回 6 位小写 hex，预设色板统一小写，归一化函数兼容 3 位缩写/大写/空格等历史数据；persist 数据损坏（非法 hex）时 normalizeHex 返回空串并在 setColors 时回退默认色
- 存储选 localStorage（zustand persist）而非数据库：Level 表为固定三级设计，颜色属纯个人视觉偏好，避免 schema 迁移与 API 改动；代价是不跨设备同步，后续如需可平移到用户配置表

### 修改的文件
- `src/hooks/use-priority-colors.ts` - 新增：PriorityColors 类型、DEFAULT_PRIORITY_COLORS、normalizeHex、findPriorityColorConflicts（按编码检测）、priorityColorVar、zustand persist store（setColors 校验拦截/resetColors）、useApplyPriorityColors 全局注入
- `src/components/settings/PriorityColorManager.tsx` - 新增：预设色板 + 调色板 + 冲突实时检测 UI
- `src/components/settings/LevelManager.tsx` - 等级色块与说明文字改用 CSS 变量
- `src/components/views/SettingsView.tsx` - levels Tab 挂载 PriorityColorManager
- `src/components/layout/MainLayout.tsx` - 挂 useApplyPriorityColors 全局注入
- `src/app/globals.css` - `:root` 新增 `--priority-high/medium/low` 默认值
- `src/components/calendar/TaskSpanBar.tsx` - 长条改主色实底+白字（底色/边框/圆点/勾选框/完成态联动）
- `src/components/calendar/CalendarCell.tsx` - getTaskColor 改返回 CSS 变量，圆点用 style 渲染
- `src/components/views/CalendarView.tsx` - 优先级图例三圆点改 CSS 变量
- `src/components/views/WeekView.tsx` - 拖拽卡/悬浮卡等级圆点改 CSS 变量
- `src/components/task/TaskListDialog.tsx` - 圆点改 CSS 变量，删除旧 getLevelColor
- `src/components/task/TaskDetailDialog.tsx` - 等级徽章边框/文字色改 CSS 变量
- `src/components/views/TaskListView.tsx` - 等级徽章改 CSS 变量
- `src/components/pip/FloatingPanel.tsx` - H/M/L 徽章改优先级色 10% 透明底+同色文字
- `messages/zh.json` / `messages/en.json` - 新增优先级颜色配置相关文案

### 验证
- 核心逻辑单测 15/15 通过（bun 临时脚本，已删除）：归一化（大小写/3 位缩写/空格/非法输入）、冲突检测（high=medium/high=low/缩写展开等价）、store 拦截（冲突拒绝且颜色未变、保存归一化落库、恢复默认）
- 全部改动文件 ESLint 0 错误；`bun run build` 生产构建通过
- 手动验证建议：设置 → 任务等级 → 优先级颜色 → 选预设/调色板改色 → 保存 → 月历/周视图检查长条与圆点即时变色 → 故意选相同颜色检查冲突提示与保存禁用 → 恢复默认

## 2026-12-21: 技术债清理——全量修复 TypeScript 错误并恢复构建类型检查

### 问题
- `next.config.ts` 配置了 `typescript.ignoreBuildErrors: true`，长期掩盖全项目类型错误；实际盘点 `bunx tsc --noEmit` 共约 110 个错误、30+ 文件，其中包含一个真实的运行时逻辑 bug

### 修复的关键问题（按影响排序）
- 【真 bug】`src/hooks/use-todos.ts` 两处乐观更新回滚逻辑：`Map.forEach(([queryKey, data]) => ...)` 把回调第一个参数（value）当 `[queryKey, data]` 元组解构——Map.forEach 签名是 `(value, key)`，导致回滚时 setQueryData 的 key 与数据完全错乱（此前被 onSettled 的 invalidateQueries 掩盖，回滚实际从未生效）；修正为 `forEach((data, queryKey) => setQueryData(queryKey, data))`
- 【全局污染】`@types/node` 25 的 web-globals 把全局 `Response.json()` 覆盖为 `Promise<unknown>`，导致所有前端 hooks 的 `await res.json()` 后访问属性报 TS18046（约 95 个错误）；新增 `src/types/global.d.ts` 项目级补丁恢复 DOM 标准的 `json(): Promise<any>`
- 【zod v4】`ZodError.errors` 已移除，改用 `.issues`（api-utils.ts、register/route.ts）
- 【nextauth route】route.ts 不应导出 `handlers`（App Router 校验导出名，.next/types 报 TS2344）；改为内部实例化后只导出 `auth` 与 `GET/POST`
- 【TaskForm】react-hook-form 7.60 + zod default 字段的 input/output 类型分叉：`useForm<CreateTodoInput>` 改为 `useForm<z.input<typeof createTodoSchema>, unknown, CreateTodoInput>`，resolver 与 SubmitHandler 泛型全部对齐
- 【其余修复】WeekView weekNumber 参数 `?? 0`；LevelManager handleTodoCountClick 参数补 `value: number`；Header viewLabels 补 `inbox`/`time` 两个缺失视图；PiPMiniApp 两处 `as HTMLSelectElement | null` 与 PipTaskItem 补 `subTasks: null`；TimeEntryForm.initialData 类型补 `| null`；todos/[id] 路由 startDate/dueDate `!= null` 收紧；batch 路由 body 类型断言；time-entries/daily 分类统计 unknown 断言与 `?? null`；db.ts D1 绑定 `(env as Record<string, unknown>).DB`；password.ts fromBase64 返回 `Uint8Array<ArrayBuffer>`（同时消掉 atob 逐字符回调）；ForgotPasswordPage t() 参数 Number() 收敛
- 【配置】tsconfig exclude 增加 `examples` 与 `.next`（示例代码不入类型检查）；`next.config.ts` 移除 `typescript.ignoreBuildErrors`，构建恢复完整类型检查

### 修改的文件
- 22 个源文件 + tsconfig.json + next.config.ts + 新增 src/types/global.d.ts（详见 git diff）

### 验证
- `bunx tsc --noEmit` 全项目 0 错误；`bunx eslint src/` 0 错误；`bun run build`（含类型检查）生产构建通过
- 行为影响评估：除 use-todos 回滚 bug 修复（回滚现在真正生效）外，其余均为纯类型层面修复，不改变运行时行为；线上回归重点：任务切换完成状态失败时的回滚、登录/注册、PiP 悬浮窗、时间记录编辑



## 2026-12-21: 修复 PiP 悬浮窗三大同步/交互 Bug

### 改动内容
- 根因：PiPManager 与 PiPMiniApp 共享同一个 PipSyncChannel（BroadcastChannel）实例，而 BroadcastChannel 不会把消息投递给发送方自己的实例——所有跨窗口消息（PING 心跳/TASK_CREATED/TASK_TOGGLE/DATA_REFRESH）全部静默丢失
- 问题 1（主界面不同步）：心跳 PING 无人应答 → 15 秒后误判 PiP 已死 → cleanup 关闭 channel；之后 PiP 内创建任务 API 成功但 sendToMain 抛异常，输入内容被恢复（且会重复创建），主界面需刷新。修复：PiPMiniApp 自建独立 PipSyncChannel 实例（同源双实例互通），消息链路全部打通
- 问题 2（无法展开子任务）：误判 cleanup 后 miniApp.destroy() 把 DOM 引用置 null，点击任务标题展开时 taskListEl 已为 null；且 PiP 窗口未被物理关闭成为僵尸窗口。修复：cleanup 时同步 close pipWindow；新增 expandedTaskIds 集合，render 重建 DOM 后保持展开状态
- 问题 3（无法点击子任务完成）：同僵尸窗口根因；另修复 fetchDailyTodos 使用 UTC 日期导致东八区 0-8 点查询错误日期的问题（改用 localDateString）
- 焦点抢夺：handleCreateTask 完成后无条件 focus()，用户切到其他窗口（如终端）打字时被 API 返回后的 focus 抢回。修复：仅当 PiP 窗口仍持有焦点时才归还焦点，支持连续快速添加且不打断其他窗口
- 注：build 需 NODE_OPTIONS=--max-old-space-size=8192（Node 默认堆在 lint+类型检查阶段 OOM，与代码无关）

### 修改的文件
- src/components/pip/PiPMiniApp.ts - 自建独立同步通道实例；expandedTaskIds 展开状态保持；hasFocus 焦点判断；localDateString 本地日期；destroy 关闭通道
- src/components/pip/PiPManager.ts - new PiPMiniApp 不再传共享通道；cleanup 物理关闭 PiP 窗口防僵尸窗口

## 2026-12-21: PiP 子任务勾选修复 + 删除/深度编辑 + 全量文案国际化

### 改动内容
- Bug 修复（子任务勾选回弹）：子任务更新接口 /api/todos/[id]/subtask 仅支持 PUT，PiP 误用 PATCH 导致 405 → 乐观更新被回滚。改用 PUT 后勾选状态正常保持
- 新增删除任务：任务行 hover 显示删除按钮（垃圾桶图标），点击乐观移除 + DELETE API + 通知主窗口 invalidate（TASK_DELETED 消息）
- 新增深度编辑：任务行 hover 显示编辑按钮（铅笔图标），点击发送 OPEN_TASK_DETAIL → 主窗口派发 CustomEvent → MainLayout 挂载的 TaskDetailDialog 打开完整编辑（复用 useTodo 拉取详情）
- 全量文案国际化：PiP 窗口原硬编码英文文案（"Add a task..."、"-- cat --"、"No tasks today" 等）全部改为随用户设置语言。实现：FloatTodoButton 按 next-intl locale 构造 PipStrings 字典传入 openPipWindow → PiPMiniApp 渲染；日期显示跟随 locale（zh: 12月21日 / en: Dec 21）
- 说明：messages/zh.json 与 en.json 的 pip 命名空间新增 8 个 key（windowTitle/pinToggle/category/priority/pending/done/edit/delete）

### 修改的文件
- src/components/pip/pip-types.ts - 新增 TASK_DELETED/OPEN_TASK_DETAIL 消息类型、PipStrings 接口与默认英文文案
- src/components/pip/PiPMiniApp.ts - 子任务 PATCH→PUT；文案改为 strings 驱动；删除/编辑按钮渲染与事件；handleDeleteTask/handleEditTask；locale 日期格式化
- src/components/pip/PiPManager.ts - openPipWindow 增加 strings 参数；处理 TASK_DELETED（invalidate）与 OPEN_TASK_DETAIL（派发 CustomEvent）
- src/components/pip/FloatTodoButton.tsx - 按当前 locale 构造 PipStrings 传入
- src/components/pip/pip-styles.ts - 任务行 hover 操作按钮样式（.pip-task-actions 默认透明、hover 显示）
- src/components/layout/MainLayout.tsx - 监听 pip:open-task-detail 事件并挂载 TaskDetailDialog
- messages/zh.json / messages/en.json - pip 命名空间新增 8 个文案 key

## 2026-12-21: PiP 深度编辑直达编辑态 + 子任务字段名修复 + 主窗口前置

### 改动内容
- Bug 修复（子任务勾选仍回弹的第二层根因）：PiP 的 PUT 请求体字段 subtaskId 与 API zod schema 的 subTaskId 大小写不匹配 → parse 抛错 → 500 → 乐观更新被回滚。改为 subTaskId 后与主窗口 useUpdateSubTask 完全一致
- 深度编辑直达编辑态：TaskDetailDialog 新增 initialEditing prop，任务数据加载完成后自动调用 startEditing()（effect 置于 early return 之前保证 Hook 顺序），PiP 跳转不再先看详情再点右上角
- 主窗口前置：OPEN_TASK_DETAIL 处理时调用 window.focus()，主窗口被遮挡/后台标签时拉回前台（浏览器安全限制：JS 无法恢复已最小化窗口，最小化场景需先恢复窗口）
- autoEditApplied 单次触发标记：用户取消编辑后不会被再次强制拉入编辑模式

### 修改的文件
- src/components/pip/PiPMiniApp.ts - PUT 请求体 subtaskId → subTaskId
- src/components/task/TaskDetailDialog.tsx - 新增 initialEditing prop + 自动进入编辑 effect
- src/components/layout/MainLayout.tsx - PiP 对话框传 initialEditing={true}
- src/components/pip/PiPManager.ts - OPEN_TASK_DETAIL 时 window.focus() 前置主窗口

## 2026-12-21: PiP 语言切换实时生效

### 改动内容
- 问题：切换语言时悬浮窗文案不更新，必须关闭重开才生效。原因：PipStrings 仅在 openPipWindow 时一次性注入
- 实现动态更新：新增 STRINGS_UPDATE 消息（MainToPip），FloatTodoButton 监听 locale 变化（语言切换为路由级跳转，React 树保持、组件不卸载），PiP 窗口开着时推送新文案
- PiPMiniApp 重构：init 拆分为一次性部分（CSS 注入/消息监听注册）与可重复的 buildUI（构建 header/统计/任务列表/添加栏），STRINGS_UPDATE 到达时更新 strings 后重建 UI 并重渲染任务列表（任务数据与展开状态保留）
- setDate 空日期兜底显示今天（避免 Invalid Date 渲染 NaN月NaN日）

### 修改的文件
- src/components/pip/pip-types.ts - MainToPipMessage 新增 STRINGS_UPDATE
- src/components/pip/PiPMiniApp.ts - init 拆分 buildUI；STRINGS_UPDATE 处理；setDate 空串兜底
- src/components/pip/PiPManager.ts - 新增 sendStringsUpdate
- src/components/pip/FloatTodoButton.tsx - buildPipStrings 提取；useEffect 监听 locale 变化推送

## 2026-12-21: PiP 下拉占位文案国际化遗漏 + 子任务勾选主窗口同步

### 改动内容
- Bug 修复（下拉占位符仍显示 -- cat -- / -- pri --）：renderCategoryOptions/renderLevelOptions 重新生成 option 时硬编码英文占位符，INIT/DATA_REFRESH 到达后覆盖了 buildUI 的中文文案。改用 this.strings.category/priority
- Bug 修复（PiP 勾选子任务主窗口不更新）：PiP 的 handleToggleSubTask 成功后未通知主窗口。新增 SUBTASK_UPDATED 消息 → manager invalidate ['todos']（前缀匹配覆盖列表/单任务全部查询）→ 主窗口自动 refetch
- 增强（子任务全完成联动）：全部子任务完成时接口自动完成主任务，PiP 解析响应同步本地 status 并发送 TASK_TOGGLE，主任务在 PiP 列表移入已完成区、主窗口同步

### 修改的文件
- src/components/pip/PiPMiniApp.ts - 下拉占位符 i18n；SUBTASK_UPDATED 通知；子任务全完成联动
- src/components/pip/PiPManager.ts - SUBTASK_UPDATED 处理（invalidate ['todos']）
- src/components/pip/pip-types.ts - PipToMainMessage 新增 SUBTASK_UPDATED

## 2026-12-21: 移动端修复 — 悬浮面板子任务展开 + 原生日期时间控件

### 改动内容
- Bug 修复（移动端悬浮窗无法展开子项）：FloatingPanel（非 Chrome 浏览器的回退面板）任务列表根本没有渲染子任务 UI。新增：点击任务标题或 N/M 计数徽标展开/收起子任务（expandedTaskIds 状态），子任务 checkbox 调 useUpdateSubTask 直接勾选，待办与已完成区均支持
- Bug 修复（移动端新建任务日期/时间无法拖动选择）：根因是 Popover 弹层（日历 + TimePicker 小时/分钟滚动列表）在 Sheet 内被 body scroll-lock 锁死触摸滚动。移动端改用原生控件：input type=date / type=time（触发 iOS/Android 系统滚轮选择器，正是用户期望的拖动交互）；桌面端保持 Popover + Calendar + TimePicker 不变
- 附带：useIsMobile() 调用从组件底部上移到顶部 hooks 区（formContent 在其前构建，原位置引用会 TDZ 报错）
- 附带：完成日期选择器（isCompleted 状态）同样增加移动端原生分支

### 修改的文件
- src/components/pip/FloatingPanel.tsx - 子任务解析/展开/勾选（parseSubTasks + expandedTaskIds + useUpdateSubTask）
- src/components/task/TaskForm.tsx - isMobile 上移；开始/截止日期时间与完成日期的移动端原生 input 分支

## 2026-12-22: 周期任务代码审查 — 修复 5 个 bug + cron 首日边界

### 改动内容
- Bug1（每周=每天）：frequencyToCron 对 WEEKLY 无 byDay 生成 `0 0 * * 1/1`，cron 语义为"从周一起每天"，实测 10 天窗口出 10 个日期。改为固定每周一 `0 0 * * 1`
- Bug2（月末锚点漂移）：generateSteppedDates 链式递增（current = step(current)），起始 1/31 的月度任务从第 3 期起永久漂到 28 号。改为锚定递增（第 k 项 = origin + k 步，addMonths(origin, k*interval)），月末逐次独立收敛（3/31、4/30、5/31）
- Bug3（规则停摆）：JOIN/查询排除 completed（status != 'completed'），模板+实例全部完成后 todos 为空 → 规则永久停摆。模板识别改为不看 status（模板完成后仍是模板），实例不再被误当模板繁衍
- Bug4（首日重复显示）：模板 parentRuleId 为 NULL，首日查重不命中 → 生成实例 → 模板+实例同日并存两条。查重键从 parentRuleId 改为 recurrenceRuleId（涵盖模板+实例），模板即首个日期的"实例"
- Bug5（起始日 UTC 截取）：D1 路径 rule.startDate.substring(0,10) 取 UTC 日历日，非 UTC 时区用户错一天。改用 zonedDateString（用户时区日历日）
- Bug6（实例时区错位，隐藏 bug）：实例 dueDate 恒为 <日历日>T00:00:00.000Z（UTC 零点），非 UTC 时区用户日期显示/查询错位。改为 localDayStart（用户时区当日零点的 UTC 时刻），与 daily 查询边界语义对齐
- Bug7（cron 窗口首日丢失，审查中实测发现）：cron-parser 的 next() 严格大于 currentDate，窗口首日（当天/规则起始日）的实例永不生成——"周期任务当天不显示、切周视图又出现"的根因。getCronDates 的 currentDate 回退 1ms 使首日被包含
- 顺手：删除 cron-utils.ts 中两处死代码 generateMonthlyYearlyDates（嵌套函数 + 顶层重复定义，均无调用方）；WEEKLY>1+byDay 的锚点不再被窗口起点提前过滤（includeBeforeStart，锚周非锚点日展开后按窗口过滤）
- 性能：per-(模板×日期) 逐条 SQL 查重改为每规则一次拉全量 (title, dueDate) 构造内存 Set（用户时区日历日比对）

### schema 变更（唯一索引键变更）
- prisma/schema.prisma：@@index([parentRuleId, dueDate, title]) → @@unique([recurrenceRuleId, dueDate, title])（map 同名 idx_todos_rule_date_title；原 Prisma 侧为普通索引与 D1 侧 UNIQUE 本就不一致，一并对齐）
- d1-schema.sql：唯一索引从 (parentRuleId, date(dueDate), title) 表达式索引改为 (recurrenceRuleId, dueDate, title) 直接列索引（新实例 dueDate 为精确的用户时区零点值，列索引等价且更快）
- scripts/dedup-recurrence-instances.ts：去重分区键同步改 recurrenceRuleId；保留规则加"模板优先"（parentRuleId IS NULL 优先于 createdAt 最晚）；输出 SQL 增加 DROP 旧索引步骤
- 本地库已 db:push 切换；生产 D1 部署顺序：DROP 旧索引 → 去重（dry-run 先确认，本地库实测无重复）→ CREATE 新唯一索引 → 部署新代码

### 验证
- calculateOccurrenceDates 全频率回归 10 项断言全过（TZ=UTC 模拟生产）：每周=每周一、月度 1/31 锚定、月度 interval=3 自 8/31、YEARLY 2/29 闰年恢复、DAILY interval=3、WEEKLY interval=2、窗口过滤、工作日 byDay、endDate 截断
- Prisma 路径端到端 6 场景全过（dev.db + 临时测试用户/规则，数据已清理）：模板占位首日不重复、次日实例生成、实例 dueDate=用户时区零点、全部完成后不停摆、同窗口幂等、已完成实例占位不复活
- tsc --noEmit 0 错误、eslint 0 错误、build 成功

### 修改的文件
- src/lib/cron-utils.ts - Bug1 每周一；Bug2 锚定递增；Bug7 currentDate 回退 1ms；删两处死代码；includeBeforeStart
- src/services/recurrence-service.ts - Bug3 模板不看 status；Bug4 查重键 recurrenceRuleId + 内存 Set；Bug5 zonedDateString；Bug6 localDayStart
- prisma/schema.prisma - 唯一索引键变更
- d1-schema.sql - 唯一索引键变更 + 迁移注释
- scripts/dedup-recurrence-instances.ts - 分区键/保留规则/输出 SQL 适配

## 2026-12-22: 节假日缓存自愈 — 推算数据自动修正 + admin 路由去 Prisma adapter

### 改动内容
- Bug 修复（推算数据永久堵死缓存，实测确认）：timor API 对"国务院尚未发布安排"的年份（如当前 2027）返回 34 条按惯例推算的数据，Q4 预载/提前查看即写入缓存；主路由 GET 命中 D1 缓存直接返回、无任何新鲜度检查——官方发布真实安排后日历继续显示错误调休日，永不自愈（唯一修正路径是设置页手动刷新）。修复：当年及未来年的缓存每 7 天（HOLIDAY_RECHECK_INTERVAL_MS）对比一次外部 API，数据变化（官方发布）→ 自动覆盖；数据未变 → 只刷新校验时间（createdAt 复用为"上次校验时间"）；外部 API 失败 → 不刷新校验时间尽快重试。往年数据已定案不校验。历史脏数据首次 GET 自动修正
- 死代码清理（/api/holidays）：action=preload/refresh 分支无任何调用方（设置页走 /api/admin/holidays），其中 preload 的 Edge 实现只写静态数据、从不调外部 API，是错误实现。整个 action 分支连同其鉴权/限流逻辑删除，主路由只剩 GET year 主路径
- 死代码清理（holiday-service）：getHolidayInfo/fetchHolidayFromApi/isRestDay/getHolidaysForMonths/preloadHolidays/refreshYearHolidays 六个导出函数均无调用方，删除；fetchYearHolidaysFromApi 改为导出（主路由/admin 共用）
- admin 路由去 PrismaD1 adapter（全项目生产环境唯一一处 Prisma adapter 依赖，可靠性未验证）：GET 统计/POST refresh/preload 全部改原生 D1 SQL，返回结构与前端 HolidayManager 完全兼容
- 附带：refresh 成功判断与数据来源统一口径（source: api/static/none），preload 预载的推算数据由主路由定期校验兜底

### 修改的文件
- src/app/api/holidays/route.ts - 重写：删 action 死代码 + IS_EDGE 校验自愈（拉 API 对比/覆盖/刷新校验时间）
- src/lib/holiday-service.ts - 删 6 个死函数；getYearHolidays 加同款校验（Prisma 路径）；导出 fetchYearHolidaysFromApi/sameYearHolidays/HOLIDAY_RECHECK_INTERVAL_MS/YearHoliday
- src/app/api/admin/holidays/route.ts - 原生 D1 SQL 重写（GET 统计 + POST refresh/preload），去 getDb/PrismaD1 依赖

### 验证
- sameYearHolidays 纯函数 5 断言全过：boolean vs number（D1 行 0/1 与 API boolean）同数据判等、官方发布新增条目不等、isHoliday 翻转不等、长度不等、顺序无关
- tsc --noEmit 0 错误、eslint 0 错误、build 成功

## 2026-12-22: admin 节假日路由本地兼容修复 + 节假日自愈实机验证

### 改动内容
- Bug 修复（admin 路由本地 dev 500，前次提交引入）：admin/holidays 改原生 D1 时去掉了 IS_EDGE 判断，本地 dev（无 Cloudflare binding）getD1Client 会抛错。改为混合模式：生产 Edge 走原生 D1 SQL，本地开发走 Prisma（getDb），GET 统计 / POST refresh / POST preload 三入口全兼容
- 实机验证（Prisma 路径 + 真实 timor API，6 场景全过）：注入 2027"污染推算数据"（name 污染 + isHoliday 翻转 + createdAt 8 天前）→ getYearHolidays 自动修正为 timor 当前数据；校验后 createdAt 刷新；限频期内（7 天）直接返回缓存；数据未变化时仅刷新校验时间、保留原行不重建

### 修改的文件
- src/app/api/admin/holidays/route.ts - IS_EDGE/Prisma 双路径混合，本地 dev 兼容

## 2026-12-22: /api/holidays 加鉴权 — 修复唯一无鉴权的业务数据接口

### 改动内容
- Bug 修复（越权风险）：/api/holidays 是日历渲染数据源（仅 CalendarView 调用、登录后功能），但此前无任何鉴权——未登录可无限刷接口（消耗 Pages/D1 免费额度 + 打 timor 公益 API）。用户审查时发现，确认属实
- 修复：GET 入口加 getApiSession（与其他 35 个业务路由一致的双通道鉴权：Bearer Token / Session），无凭据返回 401
- 前端零影响：useHolidays 仅在 CalendarView（登录后视图）调用，fetch 同源自动带 cookie
- 补充鉴权审计结论：41 个路由 37 个有鉴权（35 getApiSession + 2 isAdmin），auth 流程 4 个必须公开，levels/根路由为无敏感公开数据；holidays 为本次修复的唯一例外

### 修改的文件
- src/app/api/holidays/route.ts - GET 加 getApiSession 鉴权（401 拦截）
