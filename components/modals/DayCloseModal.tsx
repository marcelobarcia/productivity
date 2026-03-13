"use client";

import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { DailySummaryRow } from "@/lib/schema/types";
import { downloadCsv, summaryToCsv } from "@/lib/utils/csv";

export function DayCloseModal({
  open,
  onOpenChange,
  summary,
  totals
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  summary: DailySummaryRow[];
  totals: { planned: number; worked: number; focus: number; breaks: number; unclassified: number; completed: number };
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <h2 className="mb-3 font-serif text-xl">Day Close</h2>
        <table className="w-full border border-border text-sm">
          <thead>
            <tr className="border-b border-border text-left">
              <th>Task</th>
              <th>Estimated</th>
              <th>Actual</th>
              <th>Sessions</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {summary.map((row) => (
              <tr key={row.taskId} className="border-b border-border/60">
                <td>{row.taskTitle}</td>
                <td>{row.estimatedMinutes}</td>
                <td>{row.actualMinutes}</td>
                <td>{row.sessionsCount}</td>
                <td>{row.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-3 text-xs text-muted-foreground">
          Planned {totals.planned}m · Worked {totals.worked}m · Focus {totals.focus}m · Breaks {totals.breaks}m · Unclassified {totals.unclassified}m · Completed {totals.completed}
        </p>
        <Button onClick={() => downloadCsv("daily-summary.csv", summaryToCsv(summary))} className="mt-3">
          Export CSV
        </Button>
      </DialogContent>
    </Dialog>
  );
}
