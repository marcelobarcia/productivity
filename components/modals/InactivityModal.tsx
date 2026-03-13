"use client";

import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function InactivityModal({
  open,
  onResolve
}: {
  open: boolean;
  onResolve: (resolution: "break" | "switch" | "continue" | "assign" | "unclassified") => void;
}) {
  return (
    <Dialog open={open} onOpenChange={() => undefined}>
      <DialogContent>
        <h2 className="mb-2 font-serif text-xl">Inactivity detected</h2>
        <p className="mb-4 text-sm">What happened during inactive time?</p>
        <div className="grid grid-cols-2 gap-2">
          <Button onClick={() => onResolve("break")}>It was a break</Button>
          <Button onClick={() => onResolve("switch")}>Switched activity</Button>
          <Button onClick={() => onResolve("continue")}>Continue task</Button>
          <Button onClick={() => onResolve("assign")}>Assign to another task</Button>
          <Button className="col-span-2" variant="ghost" onClick={() => onResolve("unclassified")}>
            Mark as unclassified
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
