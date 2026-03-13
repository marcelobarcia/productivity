"use client";

import { useEffect, useState } from "react";
import { differenceInSeconds } from "date-fns";
import { Task } from "@/lib/schema/types";
import { Button } from "@/components/ui/button";

interface FocusPanelProps {
  activeTask?: Task;
  startedAt?: string;
  onStart: (mode: "pomodoro_25_5" | "pomodoro_50_10" | "free") => boolean;
  onPause: () => void;
  onComplete: () => void;
}

export function FocusPanel({ activeTask, startedAt, onStart, onPause, onComplete }: FocusPanelProps) {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!startedAt) {
      setElapsed(0);
      return;
    }

    const tick = () => setElapsed(Math.max(differenceInSeconds(new Date(), new Date(startedAt)), 0));
    tick();
    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, [startedAt]);

  const startWithGuard = (mode: "pomodoro_25_5" | "pomodoro_50_10" | "free") => {
    const started = onStart(mode);
    if (!started) {
      window.alert("Choose an active task first.");
    }
  };

  return (
    <div className="space-y-3 rounded-md border border-border bg-card p-3">
      <h3 className="font-serif text-lg">Focus Mode</h3>
      <p className="text-sm">Active: {activeTask?.title ?? "No task selected"}</p>
      <p className="font-mono text-2xl">{new Date(elapsed * 1000).toISOString().slice(14, 19)}</p>
      <div className="grid grid-cols-2 gap-2">
        <Button onClick={() => startWithGuard("pomodoro_25_5")}>25/5</Button>
        <Button onClick={() => startWithGuard("pomodoro_50_10")}>50/10</Button>
        <Button onClick={() => startWithGuard("free")}>Free</Button>
        <Button variant="ghost" onClick={onPause}>
          Pause
        </Button>
      </div>
      <Button className="w-full" onClick={onComplete}>
        Complete Session
      </Button>
    </div>
  );
}
