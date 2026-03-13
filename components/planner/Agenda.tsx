"use client";

import { Task } from "@/lib/schema/types";
import { Card } from "@/components/ui/card";

interface AgendaProps {
  date: string;
  tasks: Task[];
  onDropTask: (taskId: string, start: number) => void;
  onResize: (taskId: string, end: number) => void;
}

const hours = Array.from({ length: 24 }, (_, i) => i);

export function Agenda({ date, tasks, onDropTask, onResize }: AgendaProps) {
  return (
    <Card className="paper-grid p-3">
      <h3 className="mb-2 font-serif text-lg">Day Agenda · {date}</h3>
      <div className="relative h-[880px] overflow-y-auto border border-border bg-background">
        {hours.map((hour) => (
          <div
            key={hour}
            className="relative h-24 border-b border-border/60"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              const taskId = e.dataTransfer.getData("text/task-id");
              onDropTask(taskId, hour * 60);
            }}
          >
            <span className="absolute left-2 top-1 text-xs text-muted-foreground">{String(hour).padStart(2, "0")}:00</span>
          </div>
        ))}
        {tasks.map((task) => {
          if (task.startMinuteOfDay === undefined || task.endMinuteOfDay === undefined) return null;
          const top = (task.startMinuteOfDay / 60) * 96;
          const height = Math.max(((task.endMinuteOfDay - task.startMinuteOfDay) / 60) * 96, 42);
          return (
            <div
              key={task.id}
              draggable
              onDragStart={(event) => event.dataTransfer.setData("text/task-id", task.id)}
              className="absolute left-16 right-2 rounded-sm border border-foreground bg-card p-2 text-sm"
              style={{ top, height }}
            >
              <p>{task.title}</p>
              <button className="mt-2 text-xs underline" onClick={() => onResize(task.id, (task.endMinuteOfDay ?? 0) + 15)}>
                +15m
              </button>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
