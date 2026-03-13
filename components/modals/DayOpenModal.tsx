"use client";

import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Task } from "@/lib/schema/types";

export function DayOpenModal({
  open,
  onOpenChange,
  carried,
  plannedMinutes
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  carried: Task[];
  plannedMinutes: number;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <h2 className="mb-2 font-serif text-xl">Open Your Day</h2>
        <p className="text-sm">Planned minutes today: {plannedMinutes}</p>
        <ul className="my-4 space-y-2 text-sm">
          {carried.map((task) => (
            <li key={task.id} className="rounded border border-border px-2 py-1">
              {task.title}
            </li>
          ))}
        </ul>
        <Button onClick={() => onOpenChange(false)}>Start day</Button>
      </DialogContent>
    </Dialog>
  );
}
