"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { RouteButton } from "@/components/common/route-button";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import { mallConfig } from "@/data/mall";
import type { Promotion } from "@/types/promotion";

export function PromotionModal({
  promotion,
  open,
  onOpenChange,
}: {
  promotion: Promotion | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  if (!promotion) return null;
  const floor = mallConfig.floors.find((f) => f.id === promotion.floorId);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <div
          className="-mx-6 -mt-6 mb-1 flex h-36 items-end p-5"
          style={{ background: promotion.gradient }}
        >
          <Badge variant="outline" className="border-white/40 text-white">
            {promotion.badge}
          </Badge>
        </div>
        <DialogHeader>
          <DialogTitle>{promotion.title}</DialogTitle>
          <DialogDescription>
            {promotion.storeName} · {floor?.label}
          </DialogDescription>
        </DialogHeader>

        <p className="text-sm leading-relaxed text-foreground/90">{promotion.fullDescription}</p>

        <p className="text-xs text-muted-foreground">
          Діє до <span className="font-semibold text-foreground">{formatDate(promotion.endDate)}</span>
        </p>

        <RouteButton storeId={promotion.storeId} floorId={promotion.floorId} className="w-full" size="lg" />
      </DialogContent>
    </Dialog>
  );
}
