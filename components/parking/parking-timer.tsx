"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { formatDuration } from "@/lib/parking-billing";

export function ParkingTimer({ savedAt }: { savedAt: string }) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const elapsedMs = now.getTime() - new Date(savedAt).getTime();

  return (
    <div className="flex items-center gap-2 rounded-xl bg-card/80 px-3 py-2.5 text-sm font-semibold">
      <Clock className="h-4 w-4 text-primary" />
      Ви на парковці: {formatDuration(Math.max(0, elapsedMs))}
    </div>
  );
}
