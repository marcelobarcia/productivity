"use client";

import { useEffect, useMemo, useState } from "react";
import { format } from "date-fns";
import { QuickCaptureBar } from "@/components/planner/QuickCaptureBar";
import { TaskColumn } from "@/components/planner/TaskColumn";
import { Agenda } from "@/components/planner/Agenda";
import { FocusPanel } from "@/components/planner/FocusPanel";
import { DayOpenModal } from "@/components/modals/DayOpenModal";
import { DayCloseModal } from "@/components/modals/DayCloseModal";
import { InactivityModal } from "@/components/modals/InactivityModal";
import { Button } from "@/components/ui/button";
import { usePlannerStore } from "@/lib/store/usePlannerStore";
import { useInactivityDetector } from "@/lib/utils/inactivity";

const DEMO_USER = "demo-user";

export function DayPlannerShell() {
  const today = format(new Date(), "yyyy-MM-dd");
  const [openOpenModal, setOpenOpenModal] = useState(true);
  const [openCloseModal, setOpenCloseModal] = useState(false);
  const {
    tasks,
    sessions,
    activeTaskId,
    timerStartedAt,
    unclassifiedMinutes,
    addTask,
    setActiveTask,
    startTimer,
    pauseTimer,
    completeSession,
    completeTask,
    moveTaskToSlot,
    resizeTaskBlock,
    closeDay,
    resolveInactivity,
    getDaySummary
  } = usePlannerStore();

  const { inactive, resolveInactivity: dismissInactivity } = useInactivityDetector(
    Boolean(activeTaskId && timerStartedAt)
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        const input = document.querySelector<HTMLInputElement>('input[placeholder^="Capture"]');
        input?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const dayTasks = useMemo(() => tasks.filter((task) => task.scheduledDate === today), [tasks, today]);
  const inboxTasks = useMemo(() => tasks.filter((task) => task.inbox), [tasks]);
  const unscheduledToday = useMemo(
    () => tasks.filter((task) => task.scheduledDate === today && task.startMinuteOfDay === undefined),
    [tasks, today]
  );

  const activeTask = tasks.find((task) => task.id === activeTaskId);
  const summary = getDaySummary(today);
  const daySessions = sessions.filter((session) => session.startedAt.startsWith(today));

  return (
    <main className="mx-auto max-w-[1600px] space-y-4 p-4">
      <header className="space-y-2">
        <h1 className="font-serif text-3xl">Daily Focus Planner</h1>
        <QuickCaptureBar userId={DEMO_USER} onCreate={addTask} />
      </header>
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_2fr_1fr]">
        <div className="space-y-4">
          <TaskColumn title="Inbox" tasks={inboxTasks} />
          <TaskColumn title="Today · Unscheduled" tasks={unscheduledToday} />
        </div>
        <Agenda
          date={today}
          tasks={dayTasks}
          onDropTask={(taskId, start) => moveTaskToSlot(taskId, today, start, start + 45)}
          onResize={resizeTaskBlock}
        />
        <div className="space-y-3">
          <FocusPanel
            activeTask={activeTask}
            startedAt={timerStartedAt}
            onStart={startTimer}
            onPause={pauseTimer}
            onComplete={completeSession}
          />
          <div className="rounded-md border border-border bg-card p-3">
            <p className="mb-2 text-sm">Click a task to set active task:</p>
            <div className="space-y-2">
              {dayTasks.map((task) => (
                <div key={task.id} className="flex gap-2">
                  <button
                    className="block flex-1 rounded border border-border px-2 py-1 text-left text-xs"
                    onClick={() => setActiveTask(task.id)}
                  >
                    {task.title}
                  </button>
                  <Button variant="ghost" onClick={() => completeTask(task.id)}>
                    Done
                  </Button>
                </div>
              ))}
            </div>
          </div>
          <Button onClick={() => setOpenCloseModal(true)} className="w-full">
            Run Day Close
          </Button>
        </div>
      </section>
      <DayOpenModal
        open={openOpenModal}
        onOpenChange={setOpenOpenModal}
        carried={tasks.filter((task) => task.scheduledDate === today && Boolean(task.carriedOverFrom))}
        plannedMinutes={dayTasks.reduce((sum, task) => sum + task.estimatedMinutes, 0)}
      />
      <DayCloseModal
        open={openCloseModal}
        onOpenChange={(open) => {
          if (!open) closeDay(today);
          setOpenCloseModal(open);
        }}
        summary={summary}
        totals={{
          planned: dayTasks.reduce((sum, t) => sum + t.estimatedMinutes, 0),
          worked: dayTasks.reduce((sum, t) => sum + t.actualMinutes, 0),
          focus: daySessions.reduce((sum, s) => sum + s.workedMinutes, 0),
          breaks: daySessions.reduce((sum, s) => sum + s.breakMinutes, 0),
          unclassified: unclassifiedMinutes,
          completed: dayTasks.filter((t) => t.status === "done").length
        }}
      />
      <InactivityModal
        open={inactive}
        onResolve={(resolution) => {
          resolveInactivity(resolution);
          dismissInactivity();
        }}
      />
    </main>
  );
}
