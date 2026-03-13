"use client";

import { create } from "zustand";
import { addDays, format, formatISO } from "date-fns";
import { Task, FocusSession, DailySummaryRow } from "@/lib/schema/types";

interface PlannerStore {
  tasks: Task[];
  sessions: FocusSession[];
  activeTaskId?: string;
  focusMode: FocusSession["mode"];
  timerStartedAt?: string;
  isPaused: boolean;
  unclassifiedMinutes: number;
  setTasks: (tasks: Task[]) => void;
  addTask: (task: Task) => void;
  setActiveTask: (taskId?: string) => void;
  startTimer: (mode: FocusSession["mode"]) => boolean;
  pauseTimer: () => void;
  completeSession: () => void;
  completeTask: (taskId: string) => void;
  moveTaskToSlot: (taskId: string, date: string, start: number, end: number) => void;
  resizeTaskBlock: (taskId: string, end: number) => void;
  resolveInactivity: (resolution: "break" | "switch" | "continue" | "assign" | "unclassified") => void;
  closeDay: (day: string) => void;
  getDaySummary: (day: string) => DailySummaryRow[];
}

export const usePlannerStore = create<PlannerStore>((set, get) => ({
  tasks: [],
  sessions: [],
  focusMode: "pomodoro_25_5",
  isPaused: false,
  unclassifiedMinutes: 0,
  setTasks: (tasks) => set({ tasks }),
  addTask: (task) => set((state) => ({ tasks: [task, ...state.tasks] })),
  setActiveTask: (activeTaskId) => set({ activeTaskId }),
  startTimer: (focusMode) => {
    const activeTaskId = get().activeTaskId;
    if (!activeTaskId) return false;
    set({ focusMode, timerStartedAt: formatISO(new Date()), isPaused: false });
    return true;
  },
  pauseTimer: () => set({ isPaused: true }),
  completeSession: () => {
    const state = get();
    if (!state.activeTaskId || !state.timerStartedAt) return;

    const ended = new Date();
    const started = new Date(state.timerStartedAt);
    const worked = Math.max(Math.round((ended.getTime() - started.getTime()) / 60000), 1);

    const session: FocusSession = {
      id: crypto.randomUUID(),
      userId: state.tasks.find((t) => t.id === state.activeTaskId)?.userId ?? "demo",
      taskId: state.activeTaskId,
      mode: state.focusMode,
      startedAt: state.timerStartedAt,
      endedAt: formatISO(ended),
      workedMinutes: worked,
      breakMinutes: state.focusMode === "pomodoro_50_10" ? 10 : state.focusMode === "pomodoro_25_5" ? 5 : 0
    };

    set((prev) => ({
      timerStartedAt: undefined,
      sessions: [session, ...prev.sessions],
      tasks: prev.tasks.map((task) =>
        task.id === session.taskId
          ? {
              ...task,
              actualMinutes: task.actualMinutes + worked,
              sessionsCount: task.sessionsCount + 1,
              status: "in_progress",
              updatedAt: formatISO(new Date())
            }
          : task
      )
    }));
  },
  completeTask: (taskId) =>
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === taskId ? { ...task, status: "done", completedAt: formatISO(new Date()), updatedAt: formatISO(new Date()) } : task
      )
    })),
  moveTaskToSlot: (taskId, date, start, end) =>
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              scheduledDate: date,
              startMinuteOfDay: start,
              endMinuteOfDay: end,
              inbox: false,
              updatedAt: formatISO(new Date())
            }
          : task
      )
    })),
  resizeTaskBlock: (taskId, endMinuteOfDay) =>
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              endMinuteOfDay: Math.max(endMinuteOfDay, (task.startMinuteOfDay ?? 0) + 15),
              updatedAt: formatISO(new Date())
            }
          : task
      )
    })),
  resolveInactivity: (resolution) => {
    if (resolution === "unclassified") {
      set((state) => ({ unclassifiedMinutes: state.unclassifiedMinutes + 5 }));
    }
  },
  closeDay: (day) => {
    const nextDay = format(addDays(new Date(day), 1), "yyyy-MM-dd");
    set((state) => ({
      tasks: state.tasks.map((task) => {
        if (task.scheduledDate !== day || task.status === "done") return task;
        return {
          ...task,
          scheduledDate: nextDay,
          startMinuteOfDay: undefined,
          endMinuteOfDay: undefined,
          carriedOverFrom: day,
          inbox: false,
          updatedAt: formatISO(new Date())
        };
      })
    }));
  },
  getDaySummary: (day) => {
    const { tasks } = get();
    return tasks
      .filter((task) => task.scheduledDate === day || (task.completedAt && task.completedAt.startsWith(day)))
      .map((task) => ({
        taskId: task.id,
        taskTitle: task.title,
        estimatedMinutes: task.estimatedMinutes,
        actualMinutes: task.actualMinutes,
        sessionsCount: task.sessionsCount,
        status: task.status
      }));
  }
}));
