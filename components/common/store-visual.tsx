import { getCategoryMeta } from "@/data/categories";
import type { Store } from "@/types/store";
import { cn } from "@/lib/utils";

/**
 * Real store photography isn't available for this MVP, so each store gets a
 * generated brand tile instead: its own accent color plus a category icon.
 * This keeps every card visually distinct without relying on stock photos.
 */
export function StoreVisual({ store, className }: { store: Store; className?: string }) {
  const { icon: Icon } = getCategoryMeta(store.category);

  return (
    <div
      className={cn("relative flex items-center justify-center overflow-hidden", className)}
      style={{
        background: `linear-gradient(150deg, hsl(${store.brandColor} / 0.9), hsl(${store.brandColor} / 0.55))`,
      }}
    >
      <div
        className="absolute -right-6 -top-6 h-24 w-24 rounded-full"
        style={{ background: `hsl(${store.brandColor} / 0.35)` }}
      />
      <div
        className="absolute -bottom-8 -left-8 h-28 w-28 rounded-full"
        style={{ background: "hsl(0 0% 100% / 0.08)" }}
      />
      <span className="relative font-display text-2xl font-bold tracking-wide text-white/95">
        {store.logoInitials}
      </span>
      <Icon className="absolute bottom-2 right-2 h-4 w-4 text-white/70" strokeWidth={2} />
    </div>
  );
}
