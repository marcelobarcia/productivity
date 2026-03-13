"use client";

import { addDays, format, startOfWeek } from "date-fns";
import { Task } from "@/lib/schema/types";
import { Card } from "@/components/ui/card";

interface WeekPlannerProps {
  referenceDate: Date;
  tasks: Task[];
  onMove: (taskId: string, date: string) => void;
}

export function WeekPlanner({ referenceDate, tasks, onMove }: WeekPlannerProps) {
  const base = startOfWeek(referenceDate, { weekStartsOn: 1 });
  const days = Array.from({ length: 7 }, (_, i) => addDays(base, i));

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-7">
      {days.map((day) => {
        const key = format(day, "yyyy-MM-dd");
        const dayTasks = tasks.filter((task) => task.scheduledDate === key);
        return (
          <Card
            key={key}
            className="min-h-48 p-3"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => onMove(e.dataTransfer.getData("text/task-id"), key)}
          >
            <h3 className="mb-2 text-sm font-semibold">{format(day, "EEE dd")}</h3>
            <div className="space-y-2">
              {dayTasks.map((task) => (
                <div
                  key={task.id}
                  draggable
                  onDragStart={(event) => event.dataTransfer.setData("text/task-id", task.id)}
                  className="rounded-sm border border-border p-2 text-xs"
                >
                  {task.title}
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Workload: {dayTasks.reduce((sum, task) => sum + task.estimatedMinutes, 0)}m
            </p>
          </Card>
        );
      })}
    </div>
  );
}
