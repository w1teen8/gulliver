import { Skeleton } from "@/components/ui/skeleton";

export function StoreCardSkeleton() {
  return (
    <div className="flex gap-3 rounded-xl border border-border/60 bg-card p-2.5 shadow-soft">
      <Skeleton className="h-20 w-20 shrink-0 rounded-lg" />
      <div className="flex flex-1 flex-col justify-between py-1">
        <div className="flex flex-col gap-2">
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-3 w-1/3" />
        </div>
        <Skeleton className="h-3 w-1/2" />
      </div>
    </div>
  );
}
