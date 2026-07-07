"use client";

import { useState } from "react";
import { Percent } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { PromotionCard } from "@/components/promotions/promotion-card";
import { PromotionModal } from "@/components/promotions/promotion-modal";
import { EmptyState } from "@/components/common/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { useSimulatedLoading } from "@/hooks/use-simulated-loading";
import { promotions } from "@/lib/queries";
import type { Promotion } from "@/types/promotion";

export default function PromotionsPage() {
  const isLoading = useSimulatedLoading(400);
  const [selected, setSelected] = useState<Promotion | null>(null);
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col gap-4 px-4 pb-6">
      <PageHeader title="Акції" subtitle={`${promotions.length} активних пропозицій`} />

      {isLoading ? (
        <div className="flex flex-col gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-40 w-full rounded-2xl" />
          ))}
        </div>
      ) : promotions.length === 0 ? (
        <EmptyState icon={Percent} title="Наразі немає акцій" description="Заглядайте пізніше — тут з'являться нові пропозиції." />
      ) : (
        <div className="flex flex-col gap-3">
          {promotions.map((promo, i) => (
            <PromotionCard
              key={promo.id}
              promotion={promo}
              index={i}
              onClick={() => {
                setSelected(promo);
                setOpen(true);
              }}
            />
          ))}
        </div>
      )}

      <PromotionModal promotion={selected} open={open} onOpenChange={setOpen} />
    </div>
  );
}
