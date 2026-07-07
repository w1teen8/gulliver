"use client";

import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";

const MallMapInner = dynamic(() => import("@/components/home/mall-map-inner").then((m) => m.MallMapInner), {
  ssr: false,
  loading: () => <Skeleton className="h-full w-full rounded-2xl" />,
});

export function MallMap() {
  return (
    <div className="h-44 w-full overflow-hidden rounded-2xl border border-border/60 shadow-soft">
      <MallMapInner />
    </div>
  );
}
