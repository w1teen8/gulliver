"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { StoreVisual } from "@/components/common/store-visual";
import { FavoriteButton } from "@/components/common/favorite-button";
import { Badge } from "@/components/ui/badge";
import { getCategoryMeta } from "@/data/categories";
import { mallConfig } from "@/data/mall";
import { isOpenNow } from "@/lib/store-hours";
import { formatUnitCode } from "@/lib/utils";
import type { Store } from "@/types/store";

export function StoreCard({ store, index = 0 }: { store: Store; index?: number }) {
  const category = getCategoryMeta(store.category);
  const floor = mallConfig.floors.find((f) => f.id === store.floorId);
  const open = isOpenNow(store.hours);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.3), ease: [0.16, 1, 0.3, 1] }}
    >
      <Link
        href={`/stores/${store.id}`}
        className="group flex gap-3 rounded-xl border border-border/60 bg-card p-2.5 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-card"
      >
        <StoreVisual store={store} className="h-20 w-20 shrink-0 rounded-lg" />
        <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
          <div>
            <div className="flex items-start justify-between gap-2">
              <h3 className="truncate font-display text-[15px] font-semibold leading-tight">{store.name}</h3>
              <FavoriteButton storeId={store.id} storeName={store.name} size="sm" chrome={false} className="shrink-0" />
            </div>
            <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">{category.label}</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              {floor?.shortLabel} · прим. {formatUnitCode(store.unit)}
            </span>
            <Badge variant={open ? "success" : "muted"} className="py-0.5">
              {open ? "Відкрито" : "Закрито"}
            </Badge>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
