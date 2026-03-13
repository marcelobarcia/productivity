export type TaskStatus = "todo" | "in_progress" | "done";

export interface Task {
  id: string;
  userId: string;
  title: string;
  status: TaskStatus;
  priority: "p1" | "p2" | "p3";
  project?: string;
  tags: string[];
  scheduledDate?: string;
  startMinuteOfDay?: number;
  endMinuteOfDay?: number;
  estimatedMinutes: number;
  actualMinutes: number;
  sessionsCount: number;
  inbox: boolean;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
  carriedOverFrom?: string;
}

export interface FocusSession {
  id: string;
  userId: string;
  taskId: string;
  mode: "pomodoro_25_5" | "pomodoro_50_10" | "free";
  startedAt: string;
  endedAt?: string;
  workedMinutes: number;
  breakMinutes: number;
}

export interface DailySummaryRow {
  taskId: string;
  taskTitle: string;
  estimatedMinutes: number;
  actualMinutes: number;
  sessionsCount: number;
  status: TaskStatus;
}

export interface ParsedCapture {
  title: string;
  scheduledDate?: string;
  estimatedMinutes?: number;
  priority?: Task["priority"];
  tags: string[];
  project?: string;
}
