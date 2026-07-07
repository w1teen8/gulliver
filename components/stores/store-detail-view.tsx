"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronLeft, Clock, MapPin, Phone } from "lucide-react";
import { StoreVisual } from "@/components/common/store-visual";
import { StoreGallery } from "@/components/stores/store-gallery";
import { FavoriteButton } from "@/components/common/favorite-button";
import { RouteButton } from "@/components/common/route-button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { getCategoryMeta } from "@/data/categories";
import { mallConfig } from "@/data/mall";
import { isOpenNow } from "@/lib/store-hours";
import { formatUnitCode } from "@/lib/utils";
import type { Store } from "@/types/store";

export function StoreDetailView({ store }: { store: Store }) {
  const category = getCategoryMeta(store.category);
  const floor = mallConfig.floors.find((f) => f.id === store.floorId);
  const open = isOpenNow(store.hours);

  return (
    <div className="flex flex-col gap-5 pb-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
        className="relative"
      >
        <StoreVisual store={store} className="h-52 w-full" />
        <Link
          href="/stores"
          className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/25 text-white backdrop-blur-md"
        >
          <ChevronLeft className="h-5 w-5" />
        </Link>
        <FavoriteButton
          storeId={store.id}
          storeName={store.name}
          className="absolute right-4 top-4 bg-black/25 text-white [&_svg]:stroke-white"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.05 }}
        className="flex flex-col gap-4 px-4"
      >
        <div>
          <div className="flex items-start justify-between gap-2">
            <h1 className="font-display text-2xl font-bold leading-tight">{store.name}</h1>
            <Badge variant={open ? "success" : "muted"}>{open ? "Відкрито" : "Закрито"}</Badge>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">{category.label}</p>
        </div>

        <p className="text-sm leading-relaxed text-foreground/90">{store.description}</p>

        <div className="flex flex-wrap gap-1.5">
          {store.tags.map((tag) => (
            <Badge key={tag} variant="outline">
              {tag}
            </Badge>
          ))}
        </div>

        <Separator />

        <div className="flex flex-col gap-3 text-sm">
          <div className="flex items-center gap-2.5">
            <MapPin className="h-4 w-4 shrink-0 text-primary" />
            <span>
              {floor?.label} · приміщення {formatUnitCode(store.unit)}
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <Clock className="h-4 w-4 shrink-0 text-primary" />
            <span>{store.hours}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Phone className="h-4 w-4 shrink-0 text-primary" />
            <span>{store.phone ?? mallConfig.contact.phoneInfoDesk}</span>
          </div>
        </div>

        <Separator />

        <div>
          <p className="mb-2 text-sm font-semibold">Фото</p>
          <StoreGallery store={store} />
        </div>

        <RouteButton storeId={store.id} floorId={store.floorId} size="lg" className="mt-2 w-full" />
      </motion.div>
    </div>
  );
}
