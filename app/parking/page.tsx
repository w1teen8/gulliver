"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Car, Trash2, CreditCard } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { ParkingLevelCard } from "@/components/parking/parking-level-card";
import { ParkingSpotMap } from "@/components/parking/parking-spot-map";
import { ParkingTimer } from "@/components/parking/parking-timer";
import { ParkingPaymentSheet } from "@/components/parking/parking-payment-sheet";
import { SaveSpotSheet } from "@/components/parking/save-spot-sheet";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { parkingStatus } from "@/data/parking-status";
import { mallConfig } from "@/data/mall";
import { useParkingStore } from "@/hooks/use-parking-store";
import { formatDate } from "@/lib/utils";
import { getFreeMinutesLeft, getOwedAmount } from "@/lib/parking-billing";

export default function ParkingPage() {
  const savedSpot = useParkingStore((s) => s.savedSpot);
  const clearSpot = useParkingStore((s) => s.clearSpot);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 5000);
    return () => clearInterval(timer);
  }, []);

  const totalFree = parkingStatus.reduce((sum, s) => sum + s.freeSpots, 0);
  const freeMinutesLeft = savedSpot ? getFreeMinutesLeft(savedSpot, now) : 0;
  const owedAmount = savedSpot ? getOwedAmount(savedSpot, now) : 0;

  return (
    <div className="flex flex-col gap-4 px-4 pb-6">
      <PageHeader title="Парковка" subtitle={`${totalFree} з ${mallConfig.totalParkingSpots} місць вільно`} />

      {savedSpot ? (
        <div className="flex flex-col gap-3 rounded-2xl border border-border/60 bg-card p-4 shadow-soft">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/15">
                <Car className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-sm font-semibold">
                  {savedSpot.level} · сектор {savedSpot.sector} · №{savedSpot.spot}
                </p>
                <p className="text-xs text-muted-foreground">Збережено {formatDate(savedSpot.savedAt)}</p>
              </div>
            </div>
            <button
              onClick={() => {
                clearSpot();
                toast("Місце видалено");
              }}
              className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground hover:bg-muted"
              aria-label="Видалити збережене місце"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>

          <ParkingSpotMap spot={savedSpot} />

          <ParkingTimer savedAt={savedSpot.savedAt} />

          {owedAmount > 0 ? (
            <div className="flex items-center justify-between gap-3 rounded-xl bg-destructive/10 px-4 py-3">
              <div>
                <p className="text-xs text-muted-foreground">До сплати</p>
                <p className="font-display text-lg font-bold text-destructive">{owedAmount} грн</p>
              </div>
              <Button variant="accent" className="gap-1.5" onClick={() => setPaymentOpen(true)}>
                <CreditCard className="h-4 w-4" />
                Оплатити
              </Button>
            </div>
          ) : (
            <Badge variant="success" className="w-fit">
              Безкоштовно ще {freeMinutesLeft} хв
            </Badge>
          )}

          <Button variant="outline" className="w-full" onClick={() => setSheetOpen(true)}>
            Змінити місце
          </Button>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border py-10 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted">
            <Car className="h-6 w-6 text-muted-foreground" />
          </div>
          <div className="px-8">
            <p className="font-display text-base font-semibold">Де ваш автомобіль?</p>
            <p className="text-sm text-muted-foreground">Збережіть місце, щоб швидко знайти машину після шопінгу.</p>
          </div>
          <Button onClick={() => setSheetOpen(true)}>Зберегти місце</Button>
        </div>
      )}

      <div>
        <p className="mb-2 text-sm font-semibold">Рівні паркінгу</p>
        <div className="flex flex-col gap-2.5">
          {parkingStatus.map((status) => (
            <ParkingLevelCard key={status.level} status={status} />
          ))}
        </div>
      </div>

      <p className="text-center text-xs text-muted-foreground">Паркінг працює цілодобово · перша година безкоштовно</p>

      <SaveSpotSheet open={sheetOpen} onOpenChange={setSheetOpen} defaultLevel={savedSpot?.level ?? "P1"} />
      {savedSpot && (
        <ParkingPaymentSheet open={paymentOpen} onOpenChange={setPaymentOpen} spot={savedSpot} amount={owedAmount} />
      )}
    </div>
  );
}
