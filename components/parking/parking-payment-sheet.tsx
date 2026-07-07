"use client";

import { useState } from "react";
import { toast } from "sonner";
import { CreditCard } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useParkingStore } from "@/hooks/use-parking-store";
import { RATE_PER_HOUR, getPaidThroughTimestamp } from "@/lib/parking-billing";
import type { SavedParkingSpot } from "@/types/parking";

export function ParkingPaymentSheet({
  open,
  onOpenChange,
  spot,
  amount,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  spot: SavedParkingSpot;
  amount: number;
}) {
  const markPaid = useParkingStore((s) => s.markPaid);
  const [processing, setProcessing] = useState(false);

  function handlePay() {
    setProcessing(true);
    setTimeout(() => {
      markPaid(getPaidThroughTimestamp(spot));
      setProcessing(false);
      onOpenChange(false);
      toast.success("Оплату проведено", { description: `${amount} грн · ${spot.level} ${spot.sector}-${spot.spot}` });
    }, 700);
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Оплата паркування</SheetTitle>
        </SheetHeader>

        <div className="mt-4 flex flex-col gap-4">
          <div className="flex items-center justify-between rounded-xl bg-muted px-4 py-3">
            <span className="text-sm text-muted-foreground">Місце</span>
            <span className="text-sm font-semibold">
              {spot.level} · сектор {spot.sector} · №{spot.spot}
            </span>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-muted px-4 py-3">
            <span className="text-sm text-muted-foreground">Тариф понад безкоштовну годину</span>
            <span className="text-sm font-semibold">{RATE_PER_HOUR} грн/год</span>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-primary/10 px-4 py-3">
            <span className="text-sm font-semibold text-primary">До сплати</span>
            <span className="font-display text-xl font-bold text-primary">{amount} грн</span>
          </div>

          <Button size="lg" className="w-full gap-2" onClick={handlePay} disabled={processing}>
            <CreditCard className="h-4 w-4" />
            {processing ? "Обробка..." : "Оплатити карткою"}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
