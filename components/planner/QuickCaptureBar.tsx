"use client";

import { useMemo, useState } from "react";
import { formatISO } from "date-fns";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { parseQuickCapture } from "@/lib/utils/captureParser";
import { Task } from "@/lib/schema/types";

interface QuickCaptureBarProps {
  userId: string;
  onCreate: (task: Task) => void;
}

export function QuickCaptureBar({ userId, onCreate }: QuickCaptureBarProps) {
  const [value, setValue] = useState("");
  const parsed = useMemo(() => parseQuickCapture(value), [value]);

  const create = () => {
    if (!value.trim()) return;
    const now = formatISO(new Date());
    const task: Task = {
      id: crypto.randomUUID(),
      userId,
      title: parsed.title,
      status: "todo",
      priority: parsed.priority ?? "p2",
      project: parsed.project,
      tags: parsed.tags,
      scheduledDate: parsed.scheduledDate,
      estimatedMinutes: parsed.estimatedMinutes ?? 25,
      actualMinutes: 0,
      sessionsCount: 0,
      inbox: !parsed.scheduledDate,
      createdAt: now,
      updatedAt: now
    };
    onCreate(task);
    setValue("");
  };

  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <Input
          placeholder="Capture: Prepare client proposal tomorrow 45m p1 #sales"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <Button onClick={create}>Add</Button>
      </div>
      {value && (
        <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
          <span className="rounded border border-border px-2 py-1">{parsed.title}</span>
          {parsed.scheduledDate && <span className="rounded border border-border px-2 py-1">{parsed.scheduledDate}</span>}
          {parsed.estimatedMinutes && <span className="rounded border border-border px-2 py-1">{parsed.estimatedMinutes}m</span>}
          {parsed.priority && <span className="rounded border border-border px-2 py-1">{parsed.priority}</span>}
          {parsed.tags.map((tag) => (
            <span key={tag} className="rounded border border-border px-2 py-1">
              #{tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
