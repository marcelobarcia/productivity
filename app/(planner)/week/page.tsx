"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { WeekPlanner } from "@/components/planner/WeekPlanner";
import { usePlannerStore } from "@/lib/store/usePlannerStore";

export default function WeekPage() {
  const { tasks, moveTaskToSlot } = usePlannerStore();

  return (
    <main className="mx-auto max-w-[1600px] space-y-4 p-4">
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-3xl">Week Planner</h1>
        <Link href="/">
          <Button>Back to day</Button>
        </Link>
      </div>
      <WeekPlanner
        referenceDate={new Date()}
        tasks={tasks}
        onMove={(taskId, date) => moveTaskToSlot(taskId, date, 9 * 60, 10 * 60)}
      />
    </main>
  );
}
