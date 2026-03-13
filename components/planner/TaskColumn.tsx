"use client";

import { Task } from "@/lib/schema/types";
import { Card } from "@/components/ui/card";

interface TaskColumnProps {
  title: string;
  tasks: Task[];
}

export function TaskColumn({ title, tasks }: TaskColumnProps) {
  return (
    <Card className="h-full p-3">
      <h3 className="mb-3 font-serif text-lg">{title}</h3>
      <div className="space-y-2">
        {tasks.map((task) => (
          <article
            key={task.id}
            draggable
            onDragStart={(event) => event.dataTransfer.setData("text/task-id", task.id)}
            className="cursor-grab rounded-sm border border-border bg-background p-2 text-sm"
          >
            <p className="font-medium">{task.title}</p>
            <p className="text-xs text-muted-foreground">{task.estimatedMinutes}m · {task.priority}</p>
          </article>
        ))}
      </div>
    </Card>
  );
}
