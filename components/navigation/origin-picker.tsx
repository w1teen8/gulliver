"use client";

import { AnimatePresence, motion } from "framer-motion";
import { DoorOpen, MoveVertical } from "lucide-react";
import { mallConfig } from "@/data/mall";
import { cn } from "@/lib/utils";

const origins = [
  { id: "entrance-main", label: "Головний вхід", icon: DoorOpen },
  { id: "entrance-side", label: "Вхід з Кловської", icon: DoorOpen },
  { id: "core", label: "Ескалатори / ліфт", icon: MoveVertical },
];

const retailFloors = [...mallConfig.floors.filter((f) => !f.categories.includes("parking"))].sort(
  (a, b) => b.level - a.level
);

export function OriginPicker({
  value,
  onChange,
  floorValue,
  onFloorChange,
}: {
  value: string;
  onChange: (id: string) => void;
  floorValue: string;
  onFloorChange: (floorId: string) => void;
}) {
  return (
    <div className="flex flex-col gap-2.5">
      <div>
        <p className="mb-1.5 text-xs font-semibold text-muted-foreground">Звідки ви йдете</p>
        <div className="grid grid-cols-3 gap-2">
          {origins.map((origin) => {
            const Icon = origin.icon;
            const active = value === origin.id;
            return (
              <button
                key={origin.id}
                onClick={() => onChange(origin.id)}
                className={cn(
                  "flex flex-col items-center gap-1 rounded-xl border px-2 py-2.5 text-center transition-colors",
                  active
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-surface text-muted-foreground hover:bg-muted"
                )}
              >
                <Icon className="h-4 w-4" />
                <span className="text-[10px] font-semibold leading-tight">{origin.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {value === "core" && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <p className="mb-1.5 text-xs font-semibold text-muted-foreground">Ви зараз на поверсі</p>
            <div className="-mx-4 flex gap-2 overflow-x-auto no-scrollbar px-4">
              {retailFloors.map((f) => (
                <button
                  key={f.id}
                  onClick={() => onFloorChange(f.id)}
                  className={cn(
                    "shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                    floorValue === f.id
                      ? "border-primary bg-primary text-primary-foreground shadow-soft"
                      : "border-border bg-surface text-muted-foreground hover:bg-muted"
                  )}
                >
                  {f.shortLabel}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
