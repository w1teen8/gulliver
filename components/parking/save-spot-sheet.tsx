"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { parkingSectors } from "@/data/parking-status";
import { useParkingStore } from "@/hooks/use-parking-store";
import { cn } from "@/lib/utils";

export function SaveSpotSheet({
  open,
  onOpenChange,
  defaultLevel,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultLevel: string;
}) {
  const saveSpot = useParkingStore((s) => s.saveSpot);
  const [level, setLevel] = useState(defaultLevel);
  const [sector, setSector] = useState<string>("A");
  const [spot, setSpot] = useState("");

  function handleSave() {
    if (!spot.trim()) {
      toast.error("Вкажіть номер місця");
      return;
    }
    saveSpot({ level, sector, spot: spot.trim(), savedAt: new Date().toISOString() });
    toast.success("Місце збережено", { description: `${level} · сектор ${sector} · №${spot}` });
    onOpenChange(false);
    setSpot("");
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Де ваш автомобіль?</SheetTitle>
        </SheetHeader>

        <div className="mt-5 flex flex-col gap-4">
          <div>
            <p className="mb-1.5 text-xs font-semibold text-muted-foreground">Рівень</p>
            <div className="flex gap-2">
              {["P1", "P2", "P3"].map((l) => (
                <button
                  key={l}
                  onClick={() => setLevel(l)}
                  className={cn(
                    "flex-1 rounded-xl border py-2.5 text-sm font-semibold transition-colors",
                    level === l ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground"
                  )}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-1.5 text-xs font-semibold text-muted-foreground">Сектор</p>
            <div className="flex gap-2">
              {parkingSectors.map((s) => (
                <button
                  key={s}
                  onClick={() => setSector(s)}
                  className={cn(
                    "flex-1 rounded-xl border py-2.5 text-sm font-semibold transition-colors",
                    sector === s ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground"
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-1.5 text-xs font-semibold text-muted-foreground">Номер місця</p>
            <Input value={spot} onChange={(e) => setSpot(e.target.value)} placeholder="Наприклад, 24" inputMode="numeric" />
          </div>

          <Button size="lg" className="mt-2 w-full" onClick={handleSave}>
            Зберегти місце
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
