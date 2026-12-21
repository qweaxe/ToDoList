'use client';

import { useState, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { format, parseISO } from 'date-fns';
import { zhCN, enUS } from 'date-fns/locale';
import { useTranslations, useLocale } from 'next-intl';
import { CalendarIcon, Plus, Trash2, Repeat, Flag, CalendarCheck, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { TimePicker } from '@/components/ui/time-picker';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from '@/components/ui/sheet';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { createTodoSchema, type CreateTodoInput } from '@/types/api';
import { useCategories } from '@/hooks/use-categories';
import { useLevels } from '@/hooks/use-levels';
import { useCreateTodo, useUpdateTodo } from '@/hooks/use-todos';
import { useTodoReminders, useCreateReminder, useDeleteReminder } from '@/hooks/use-reminders';
import { ReminderManager } from '@/components/reminder/ReminderManager';
import { getTodayString } from '@/lib/date-utils';
import { useIsMobile } from '@/hooks/use-mobile';

interface SubTask {
  id: string;
  text: string;
  isDone: boolean;
}

interface TaskFormProps {
  open: boolean;
  onClose: () => void;
  initialData?: {
    id: string;
    title: string;
    description?: string | null;
    startDate: string;
    dueDate: string;
    completedAt?: string | null;
    categoryId?: string | null;
    levelId?: string | null;
    subTasks?: string | null;
    isCycleTask: boolean;
    isMilestone: boolean;
    priority: number;
    status?: string;
    estimatedDuration?: number | null;  // 预计耗时（分钟）
  };
  defaultDate?: string;
}

export function TaskForm({ open, onClose, initialData, defaultDate }: TaskFormProps) {
  const t = useTranslations();
  const locale = useLocale();
  const dateLocale = locale === 'zh' ? zhCN : enUS;
  // 移动端检测（须在 formContent 构建前调用：移动端日期/时间使用原生控件）
  const isMobile = useIsMobile();
  const [subTasks, setSubTasks] = useState<SubTask[]>([]);
  const [newSubTask, setNewSubTask] = useState('');
  const [isCycleTask, setIsCycleTask] = useState(false);
  const [cycleFrequency, setCycleFrequency] = useState<'DAILY' | 'WEEKLY' | 'MONTHLY' | 'YEARLY'>('DAILY');
  const [cycleInterval, setCycleInterval] = useState(1);
  const [completedAt, setCompletedAt] = useState<string | null>(null);
  // 时间选择器状态（默认开始时间 00:00，截止时间 23:59）
  const [startTime, setStartTime] = useState<string>('00:00');
  const [dueTime, setDueTime] = useState<string>('23:59');
  // 预计耗时状态（分钟）
  const [estimatedDuration, setEstimatedDuration] = useState<number | null>(null);
  // 提醒状态
  const [reminders, setReminders] = useState<Array<{
    id?: string;
    remindAt: Date;
    type: string;
    offset: number | null;
  }>>([]);

  const { data: categoriesData } = useCategories();
  const { data: levelsData } = useLevels();
  const createMutation = useCreateTodo();
  const updateMutation = useUpdateTodo();
  const createReminderMutation = useCreateReminder();

  // 获取编辑任务的提醒列表
  const { data: existingRemindersData } = useTodoReminders(initialData?.id || null);

  const categories = categoriesData?.data || [];
  const levels = levelsData?.data || [];

  // 是否为已完成的任务
  const isCompleted = initialData?.status === 'completed';

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<z.input<typeof createTodoSchema>, unknown, CreateTodoInput>({
    resolver: zodResolver(createTodoSchema),
    defaultValues: {
      title: '',
      description: '',
      startDate: defaultDate || getTodayString(),
      dueDate: defaultDate || getTodayString(),
      categoryId: '',
      levelId: '',
      isMilestone: false,
      priority: 0,
    },
  });

  const startDate = watch('startDate');
  const dueDate = watch('dueDate');

  // 从 ISO 字符串提取日期部分（yyyy-MM-dd）
  const extractDateFromISO = (isoString: string): string => {
    if (!isoString) return getTodayString();
    if (!isoString.includes('T')) return isoString;
    const date = new Date(isoString);
    return format(date, 'yyyy-MM-dd');
  };

  // 从 ISO 字符串提取时间部分
  const extractTimeFromISO = (isoString: string, isDueDate: boolean = false): string => {
    if (!isoString || !isoString.includes('T')) {
      // 默认：开始时间 00:00，截止时间 23:59
      return isDueDate ? '23:59' : '00:00';
    }
    const date = new Date(isoString);
    // 验证 Date 对象是否有效
    if (isNaN(date.getTime())) {
      return isDueDate ? '23:59' : '00:00';
    }
    return format(date, 'HH:mm');
  };

  // 合并日期和时间为 ISO 字符串（本地时间 → UTC）
  const combineDateAndTime = (dateStr: string, timeStr: string): string => {
    // 验证输入参数
    if (!dateStr || !timeStr) {
      console.error('combineDateAndTime: invalid inputs', { dateStr, timeStr });
      // 使用今天作为 fallback
      const today = getTodayString();
      const fallbackTime = timeStr || '00:00';
      const localDate = new Date(`${today}T${fallbackTime}:00`);
      return localDate.toISOString();
    }

    // 如果 dateStr 已经是 ISO datetime 格式，提取日期部分
    const dateOnly = dateStr.includes('T') ? dateStr.split('T')[0] : dateStr;

    // 验证日期格式
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateOnly)) {
      console.error('combineDateAndTime: invalid date format', dateOnly);
      const today = getTodayString();
      const localDate = new Date(`${today}T${timeStr}:00`);
      return localDate.toISOString();
    }

    // 创建本地时间的 Date 对象，然后转换为 UTC ISO 字符串
    const localDate = new Date(`${dateOnly}T${timeStr}:00`);

    // 验证 Date 对象是否有效
    if (isNaN(localDate.getTime())) {
      console.error('combineDateAndTime: invalid Date object', `${dateOnly}T${timeStr}:00`);
      const today = getTodayString();
      const fallbackDate = new Date(`${today}T00:00:00`);
      return fallbackDate.toISOString();
    }

    return localDate.toISOString();
  };

  // 使用 ref 跟踪已初始化的任务 ID 和默认日期，避免重复重置
  const initializedTaskId = useRef<string | null>(null);
  const initializedDefaultDate = useRef<string | undefined>(undefined);

  // 表单关闭时清除 ref，避免重新打开时残留脏数据
  useEffect(() => {
    if (!open) {
      initializedTaskId.current = null;
      initializedDefaultDate.current = undefined;
    }
  }, [open]);

  // 初始化编辑数据 - 只在任务 ID 或默认日期改变时重置
  useEffect(() => {
    const currentTaskId = initialData?.id || null;

    // 任务 ID 改变时重置，或新建任务时默认日期改变也重置
    if (currentTaskId !== initializedTaskId.current ||
        (!initialData && defaultDate !== initializedDefaultDate.current)) {
      initializedTaskId.current = currentTaskId;
      initializedDefaultDate.current = defaultDate;

      if (initialData) {
        // 提取日期部分（yyyy-MM-dd），避免 ISO datetime 格式导致的显示问题
        const startDateOnly = extractDateFromISO(initialData.startDate);
        const dueDateOnly = extractDateFromISO(initialData.dueDate);

        reset({
          title: initialData.title,
          description: initialData.description || '',
          startDate: startDateOnly,
          dueDate: dueDateOnly,
          categoryId: initialData.categoryId || '',
          levelId: initialData.levelId || '',
          isMilestone: initialData.isMilestone,
          priority: initialData.priority,
          estimatedDuration: initialData.estimatedDuration,
        });
        setIsCycleTask(initialData.isCycleTask);
        setCompletedAt(initialData.completedAt || null);
        // 提取时间部分
        setStartTime(extractTimeFromISO(initialData.startDate, false));
        setDueTime(extractTimeFromISO(initialData.dueDate, true));
        // 设置预计耗时
        setEstimatedDuration(initialData.estimatedDuration || null);
        // 重置提醒状态（编辑模式下会从 API 加载）
        setReminders([]);

        // 解析子任务
        if (initialData.subTasks) {
          try {
            const parsed = JSON.parse(initialData.subTasks);
            setSubTasks(parsed);
          } catch {
            setSubTasks([]);
          }
        } else {
          setSubTasks([]);
        }
      } else {
        reset({
          title: '',
          description: '',
          startDate: defaultDate || getTodayString(),
          dueDate: defaultDate || getTodayString(),
          categoryId: '',
          levelId: '',
          isMilestone: false,
          priority: 0,
          estimatedDuration: null,
        });
        setSubTasks([]);
        setIsCycleTask(false);
        setCompletedAt(null);
        // 重置时间为默认值
        setStartTime('00:00');
        setDueTime('23:59');
        setEstimatedDuration(null);
        // 重置提醒状态
        setReminders([]);
      }
    }
  }, [initialData, defaultDate, reset]);

  // 编辑模式下加载现有提醒
  useEffect(() => {
    if (initialData?.id && existingRemindersData?.data) {
      const loadedReminders = existingRemindersData.data.map((r) => ({
        id: r.id,
        remindAt: new Date(r.remindAt),
        type: r.type,
        offset: r.offset,
      }));
      setReminders(loadedReminders);
    }
  }, [initialData?.id, existingRemindersData]);

  // 添加子任务
  const addSubTask = () => {
    if (newSubTask.trim()) {
      setSubTasks([
        ...subTasks,
        { id: crypto.randomUUID(), text: newSubTask.trim(), isDone: false },
      ]);
      setNewSubTask('');
    }
  };

  // 删除子任务
  const removeSubTask = (id: string) => {
    setSubTasks(subTasks.filter(st => st.id !== id));
  };

  // 提交表单
  const onSubmit = async (data: CreateTodoInput) => {
    // 获取表单中的值，处理空字符串为 null
    const categoryId = data.categoryId && data.categoryId !== '' && data.categoryId !== '__none__' ? data.categoryId : null;
    const levelId = data.levelId && data.levelId !== '' && data.levelId !== '__none__' ? data.levelId : null;

    // 合并日期和时间
    const startDateWithTime = combineDateAndTime(data.startDate, startTime);
    const dueDateWithTime = combineDateAndTime(data.dueDate, dueTime);

    const submitData = {
      ...data,
      startDate: startDateWithTime,
      dueDate: dueDateWithTime,
      categoryId,
      levelId,
      subTasks: subTasks.length > 0 ? subTasks : null,
      isCycleTask,
      recurrenceRule: isCycleTask
        ? {
            frequency: cycleFrequency,
            interval: cycleInterval,
            startDate: startDateWithTime,
          }
        : null,
      estimatedDuration,  // 添加预计耗时
    };

    // 只有已完成的任务才发送完成日期字段
    // 未完成的任务不发送 completedAt 字段（而不是发送 null）
    if (isCompleted && completedAt) {
      // completedAt 统一为客户端本地日历日（yyyy-MM-dd），服务端原样存储、不做时区换算
      submitData.completedAt = completedAt;
    }

    try {
      if (initialData) {
        const result = await updateMutation.mutateAsync({
          id: initialData.id,
          data: submitData,
        });
        if (!result?.success) return;
        // 更新提醒：先删除旧提醒，再创建新提醒
        if (existingRemindersData?.data) {
          for (const oldReminder of existingRemindersData.data) {
            await fetch(`/api/reminders/${oldReminder.id}`, { method: 'DELETE' });
          }
        }
        // 创建新提醒
        for (const reminder of reminders) {
          await createReminderMutation.mutateAsync({
            todoId: initialData.id,
            remindAt: reminder.remindAt.toISOString(),
            type: reminder.type,
            offset: reminder.offset ?? undefined,
          });
        }
      } else {
        const result = await createMutation.mutateAsync(submitData) as { success: boolean; data?: { id: string } };
        if (!result?.success) return;
        // 新建任务后创建提醒（需要任务 ID）
        if (result?.data?.id && reminders.length > 0) {
          for (const reminder of reminders) {
            await createReminderMutation.mutateAsync({
              todoId: result.data.id,
              remindAt: reminder.remindAt.toISOString(),
              type: reminder.type,
              offset: reminder.offset ?? undefined,
            });
          }
        }
      }
      onClose();
    } catch {
      return;
    }
  };

  // 频率选项
  const frequencyOptions = [
    { value: 'DAILY', label: t('frequency.daily') },
    { value: 'WEEKLY', label: t('frequency.weekly') },
    { value: 'MONTHLY', label: t('frequency.monthly') },
    { value: 'YEARLY', label: t('frequency.yearly') },
  ];

  // 表单内容组件
  const formContent = (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* 标题 */}
      <div className="space-y-2">
        <Label htmlFor="title">{t('task.titleRequired')}</Label>
        <Input
          id="title"
          placeholder={t('task.titlePlaceholder')}
          {...register('title')}
          className={errors.title ? 'border-destructive' : ''}
        />
        {errors.title && (
          <p className="text-sm text-destructive">{errors.title.message}</p>
        )}
      </div>

      {/* 描述 */}
      <div className="space-y-2">
        <Label htmlFor="description">{t('task.description')}</Label>
        <Textarea
          id="description"
          placeholder={t('task.descriptionPlaceholder')}
          rows={3}
          {...register('description')}
        />
      </div>

      {/* 日期时间选择 - 移动端垂直布局 */}
      <div className="flex flex-col sm:flex-row sm:justify-between gap-4">
        {/* 开始日期时间（移动端用原生控件触发系统滚轮，避免 Popover 在 Sheet 内触摸被锁） */}
        <div className="space-y-2 flex-1">
          <Label>{t('task.startDate')}</Label>
          <div className="flex gap-2 items-center">
            {isMobile ? (
              <Input
                type="date"
                value={startDate ? format(new Date(extractDateFromISO(startDate)), 'yyyy-MM-dd') : ''}
                onChange={(e) => setValue('startDate', e.target.value, { shouldValidate: true, shouldDirty: true })}
                className="flex-1"
              />
            ) : (
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      'flex-1 justify-start text-left font-normal',
                      !startDate && 'text-muted-foreground'
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {startDate ? format(new Date(extractDateFromISO(startDate)), 'yyyy-MM-dd') : t('task.selectDate')}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={startDate ? new Date(extractDateFromISO(startDate)) : undefined}
                    onSelect={(date) => {
                      if (date) {
                        setValue('startDate', format(date, 'yyyy-MM-dd'));
                      }
                    }}
                  />
                </PopoverContent>
              </Popover>
            )}
            {isMobile ? (
              <Input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value || '00:00')}
                className="flex-1"
              />
            ) : (
              <TimePicker
                value={startTime}
                onChange={setStartTime}
                className="flex-1"
              />
            )}
          </div>
        </div>

        {/* 截止日期时间（移动端用原生控件触发系统滚轮） */}
        <div className="space-y-2 flex-1">
          <Label>{t('task.dueDate')}</Label>
          <div className="flex gap-2 items-center">
            {isMobile ? (
              <Input
                type="date"
                value={dueDate ? format(new Date(extractDateFromISO(dueDate)), 'yyyy-MM-dd') : ''}
                onChange={(e) => setValue('dueDate', e.target.value, { shouldValidate: true, shouldDirty: true })}
                className="flex-1"
              />
            ) : (
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      'flex-1 justify-start text-left font-normal',
                      !dueDate && 'text-muted-foreground'
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {dueDate ? format(new Date(extractDateFromISO(dueDate)), 'yyyy-MM-dd') : t('task.selectDate')}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={dueDate ? new Date(extractDateFromISO(dueDate)) : undefined}
                    onSelect={(date) => {
                      if (date) {
                        setValue('dueDate', format(date, 'yyyy-MM-dd'));
                      }
                    }}
                  />
                </PopoverContent>
              </Popover>
            )}
            {isMobile ? (
              <Input
                type="time"
                value={dueTime}
                onChange={(e) => setDueTime(e.target.value || '23:59')}
                className="flex-1"
              />
            ) : (
              <TimePicker
                value={dueTime}
                onChange={setDueTime}
                className="flex-1"
              />
            )}
          </div>
        </div>
      </div>

      {/* 分类和等级 - 移动端垂直布局 */}
      <div className="flex flex-col sm:flex-row sm:justify-between gap-4">
        <div className="space-y-2 flex-1">
          <Label>{t('task.category')}</Label>
          <Select
            value={watch('categoryId') || '__none__'}
            onValueChange={(value) => setValue('categoryId', value === '__none__' ? '' : value, { shouldValidate: true, shouldDirty: true })}
          >
            <SelectTrigger>
              <SelectValue placeholder={t('task.selectCategory')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="__none__">{t('task.noCategory')}</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat.id} value={cat.id}>
                  {cat.emoji} {cat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* 预计耗时 */}
        <div className="space-y-2 flex-1">
          <Label>{t('task.estimatedDuration')}</Label>
          <Select
            value={estimatedDuration?.toString() || 'none'}
            onValueChange={(value) => {
              setEstimatedDuration(value === 'none' ? null : parseInt(value));
              setValue('estimatedDuration', value === 'none' ? null : parseInt(value));
            }}
          >
            <SelectTrigger>
              <SelectValue placeholder={t('task.selectDuration')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">{t('task.noDuration')}</SelectItem>
              <SelectItem value="15">15 {t('task.minutes')}</SelectItem>
              <SelectItem value="60">1 {t('task.hour')}</SelectItem>
              <SelectItem value="120">2 {t('task.hours')}</SelectItem>
              <SelectItem value="240">4 {t('task.hours')}</SelectItem>
              <SelectItem value="480">8 {t('task.hours')}</SelectItem>
              <SelectItem value="2880">2 {t('task.days')}</SelectItem>
              <SelectItem value="10080">1 {t('task.week')}</SelectItem>
              <SelectItem value="43200">1 {t('task.month')}</SelectItem>
              <SelectItem value="129600">1 {t('task.quarter')}</SelectItem>
              <SelectItem value="259200">0.5 {t('task.year')}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2 flex-1">
          <Label>{t('task.priority')}</Label>
          <Select
            value={watch('levelId') || '__none__'}
            onValueChange={(value) => setValue('levelId', value === '__none__' ? '' : value, { shouldValidate: true, shouldDirty: true })}
          >
            <SelectTrigger>
              <SelectValue placeholder={t('task.selectPriority')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="__none__">{t('task.noPriority')}</SelectItem>
              {levels.map((level) => (
                <SelectItem key={level.id} value={level.id}>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">
                      Lv.{level.value}
                    </span>
                    {level.name}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* 完成日期 - 仅已完成的任务可编辑 */}
      {isCompleted && (
        <div className="space-y-2 p-4 border rounded-lg bg-green-50/50 border-green-200">
          <Label className="flex items-center gap-2 text-green-700">
            <CalendarCheck className="h-4 w-4" />
            {t('task.completionDate')}
          </Label>
          {isMobile ? (
            <Input
              type="date"
              value={completedAt ? format(parseISO(completedAt), 'yyyy-MM-dd') : ''}
              onChange={(e) => setCompletedAt(e.target.value || null)}
            />
          ) : (
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    'w-full justify-start text-left font-normal',
                    !completedAt && 'text-muted-foreground'
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {completedAt ? format(parseISO(completedAt), 'PPP', { locale: dateLocale }) : t('task.selectCompletionDate')}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={completedAt ? parseISO(completedAt) : undefined}
                  onSelect={(date) => {
                    if (date) {
                      setCompletedAt(format(date, 'yyyy-MM-dd'));
                    }
                  }}
                />
              </PopoverContent>
            </Popover>
          )}
          <p className="text-xs text-muted-foreground">
            {t('task.completedTaskHint')}
          </p>
        </div>
      )}

      {/* 子任务 */}
      <div className="space-y-2">
        <Label>{t('task.subtasks')}</Label>
        <div className="flex gap-2">
          <Input
            placeholder={t('task.subtaskPlaceholder')}
            value={newSubTask}
            onChange={(e) => setNewSubTask(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                addSubTask();
              }
            }}
          />
          <Button type="button" variant="outline" onClick={addSubTask}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>

        {subTasks.length > 0 && (
          <div className="mt-2 space-y-2">
            {subTasks.map((st) => (
              <div
                key={st.id}
                className="flex items-center gap-2 p-2 bg-muted rounded-md"
              >
                <Checkbox
                  checked={st.isDone}
                  onCheckedChange={(checked) => {
                    setSubTasks(
                      subTasks.map((s) =>
                        s.id === st.id ? { ...s, isDone: !!checked } : s
                      )
                    );
                  }}
                />
                <span className="flex-1">{st.text}</span>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => removeSubTask(st.id)}
                >
                  <Trash2 className="h-4 w-4 text-muted-foreground" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 周期任务 */}
      <div className="space-y-3 p-4 border rounded-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Repeat className="h-4 w-4" />
            <Label>{t('task.recurring')}</Label>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="h-5 w-5 rounded-full" type="button" tabIndex={-1}>
                  <HelpCircle className="h-4 w-4 text-muted-foreground" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="top" className="max-w-[280px]">
                <p>{t('task.recurringHint')}</p>
              </TooltipContent>
            </Tooltip>
          </div>
          <Switch
            checked={isCycleTask}
            onCheckedChange={setIsCycleTask}
          />
        </div>

        {isCycleTask && (
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="space-y-2">
              <Label>{t('task.frequency')}</Label>
              <Select
                value={cycleFrequency}
                onValueChange={(v) => setCycleFrequency(v as typeof cycleFrequency)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {frequencyOptions.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>{t('task.interval')}</Label>
              <Input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                min={1}
                value={cycleInterval}
                onChange={(e) => {
                  const raw = e.target.value.replace(/\D/g, '');
                  if (raw === '') {
                    setCycleInterval(1);
                  } else {
                    const num = parseInt(raw, 10);
                    setCycleInterval(Math.max(1, num));
                  }
                }}
              />
            </div>
          </div>
        )}
      </div>

      {/* 提醒设置 */}
      <div className="space-y-3 p-4 border rounded-lg">
        <ReminderManager
          reminders={reminders}
          onChange={setReminders}
          startDate={new Date(combineDateAndTime(startDate, startTime))}
          dueDate={new Date(combineDateAndTime(dueDate, dueTime))}
          disabled={isCompleted}
        />
      </div>

      {/* 里程碑 */}
      <div className="flex items-center gap-2">
        <Flag className="h-4 w-4" />
        <Label className="flex-1">{t('task.markAsMilestone')}</Label>
        <Switch
          checked={watch('isMilestone')}
          onCheckedChange={(checked) => setValue('isMilestone', checked)}
        />
      </div>
    </form>
  );

  // 移动端使用 Sheet，桌面端使用 Dialog（isMobile 已在组件顶部通过 useIsMobile 获取）

  if (isMobile) {
    return (
      <Sheet open={open} onOpenChange={onClose}>
        <SheetContent side="bottom" className="max-h-[90vh] overflow-y-auto px-4 pb-4">
          {/* 拖拽手柄指示 */}
          <div className="flex justify-center mb-2 -mt-2">
            <div className="w-12 h-1.5 bg-muted-foreground/30 rounded-full" />
          </div>
          <SheetHeader className="pb-4">
            <SheetTitle>
              {initialData ? t('task.editTask') : t('task.createTask')}
            </SheetTitle>
          </SheetHeader>

          {formContent}

          <SheetFooter className="flex-row gap-2 mt-4 pt-4 border-t">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1">
              {t('common.cancel')}
            </Button>
            <Button
              type="button"
              disabled={isSubmitting || createMutation.isPending || updateMutation.isPending}
              onClick={handleSubmit(onSubmit)}
              className="flex-1"
            >
              {initialData ? t('common.save') : t('common.create')}
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {initialData ? t('task.editTask') : t('task.createTask')}
          </DialogTitle>
        </DialogHeader>

        {formContent}

        <DialogFooter>
          <Button type="button" variant="outline" onClick={onClose}>
            {t('common.cancel')}
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting || createMutation.isPending || updateMutation.isPending}
            onClick={handleSubmit(onSubmit)}
          >
            {initialData ? t('common.save') : t('common.create')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
