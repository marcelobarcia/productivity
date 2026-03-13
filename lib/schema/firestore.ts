import { Timestamp } from "firebase/firestore";
import { Task } from "./types";

export const COLLECTIONS = {
  users: "users",
  tasks: "tasks",
  focusSessions: "focusSessions",
  activityLogs: "activityLogs",
  dailySummaries: "dailySummaries",
  dailyTaskSnapshots: "dailyTaskSnapshots"
} as const;

export const createTaskPayload = (task: Omit<Task, "id">) => ({
  ...task,
  createdAt: Timestamp.fromDate(new Date(task.createdAt)),
  updatedAt: Timestamp.fromDate(new Date(task.updatedAt)),
  completedAt: task.completedAt ? Timestamp.fromDate(new Date(task.completedAt)) : null
});
