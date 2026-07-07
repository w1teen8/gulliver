"use client";

import { useRouter } from "next/navigation";
import { Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function RouteButton({
  storeId,
  floorId,
  className,
  size = "default",
  variant = "accent",
}: {
  storeId: string;
  floorId: string;
  className?: string;
  size?: "default" | "sm" | "lg";
  variant?: "accent" | "default" | "outline" | "secondary";
}) {
  const router = useRouter();

  return (
    <Button
      variant={variant}
      size={size}
      className={cn("gap-1.5", className)}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        router.push(`/navigation?store=${storeId}&floor=${floorId}`);
      }}
    >
      <Navigation className="h-4 w-4" />
      Побудувати маршрут
    </Button>
  );
}
