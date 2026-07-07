"use client";

import { Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ParkingLevelStatus } from "@/types/parking";

export function ParkingLevelCard({
  status,
  selected,
  onClick,
}: {
  status: ParkingLevelStatus;
  selected?: boolean;
  onClick?: () => void;
}) {
  const occupancy = 1 - status.freeSpots / status.totalSpots;
  const level = occupancy > 0.85 ? "high" : occupancy > 0.5 ? "medium" : "low";

  return (
    <button
      onClick={onClick}
      className={cn(
        "flex w-full flex-col gap-2.5 rounded-xl border bg-card p-4 text-left shadow-soft transition-colors",
        selected ? "border-primary ring-1 ring-primary" : "border-border/60"
      )}
    >
      <div className="flex items-center justify-between">
        <span className="font-display text-lg font-bold">{status.level}</span>
        <span
          className={cn(
            "rounded-full px-2.5 py-1 text-xs font-bold",
            level === "high" && "bg-destructive/15 text-destructive",
            level === "medium" && "bg-accent/20 text-accent",
            level === "low" && "bg-success/15 text-success"
          )}
        >
          {status.freeSpots} вільно
        </span>
      </div>

      <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <div
          className={cn(
            "h-full rounded-full transition-all",
            level === "high" && "bg-destructive",
            level === "medium" && "bg-accent",
            level === "low" && "bg-success"
          )}
          style={{ width: `${occupancy * 100}%` }}
        />
      </div>

      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>з {status.totalSpots} місць</span>
        <span className="flex items-center gap-1">
          <Zap className="h-3 w-3" /> {status.evFree}/{status.evChargers} EV вільно
        </span>
      </div>
    </button>
  );
}
