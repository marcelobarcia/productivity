"use client";

import { FocusPanel } from "@/components/planner/FocusPanel";
import { usePlannerStore } from "@/lib/store/usePlannerStore";

export default function FocusPage() {
  const { tasks, activeTaskId, timerStartedAt, startTimer, pauseTimer, completeSession } = usePlannerStore();
  const activeTask = tasks.find((task) => task.id === activeTaskId);

  return (
    <main className="mx-auto max-w-xl p-6">
      <h1 className="mb-4 font-serif text-3xl">Focus</h1>
      <FocusPanel
        activeTask={activeTask}
        startedAt={timerStartedAt}
        onStart={startTimer}
        onPause={pauseTimer}
        onComplete={completeSession}
      />
    </main>
  );
}
