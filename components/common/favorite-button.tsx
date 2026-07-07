"use client";

import { Heart } from "lucide-react";
import { toast } from "sonner";
import { useFavoritesStore } from "@/hooks/use-favorites-store";
import { cn } from "@/lib/utils";

export function FavoriteButton({
  storeId,
  storeName,
  size = "default",
  chrome = true,
  className,
}: {
  storeId: string;
  storeName: string;
  size?: "default" | "sm";
  /** Renders the circular background pill behind the icon; set false for inline use inside a card row. */
  chrome?: boolean;
  className?: string;
}) {
  const isFavorite = useFavoritesStore((s) => s.isFavorite(storeId));
  const toggleFavorite = useFavoritesStore((s) => s.toggleFavorite);

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(storeId);
        toast(isFavorite ? "Видалено з обраного" : "Додано в обране", {
          description: storeName,
        });
      }}
      aria-label={isFavorite ? "Прибрати з обраного" : "Додати в обране"}
      className={cn(
        "flex items-center justify-center rounded-full transition-transform active:scale-90",
        chrome && "bg-card/90 shadow-soft backdrop-blur",
        size === "sm" ? "h-8 w-8" : "h-10 w-10",
        className
      )}
    >
      <Heart
        className={cn(size === "sm" ? "h-4 w-4" : "h-[18px] w-[18px]", "transition-colors")}
        fill={isFavorite ? "hsl(var(--destructive))" : "none"}
        stroke={isFavorite ? "hsl(var(--destructive))" : "currentColor"}
        strokeWidth={2}
      />
    </button>
  );
}
