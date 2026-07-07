"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Store as StoreIcon, HeartOff } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { StoreFilterBar } from "@/components/common/store-filter-bar";
import { StoreCard } from "@/components/stores/store-card";
import { StoreCardSkeleton } from "@/components/stores/store-card-skeleton";
import { EmptyState } from "@/components/common/empty-state";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useFavoritesStore } from "@/hooks/use-favorites-store";
import { useSimulatedLoading } from "@/hooks/use-simulated-loading";
import { isOpenNow } from "@/lib/store-hours";
import { stores } from "@/lib/queries";
import type { StoreCategory } from "@/types/store";

export function StoresView() {
  const searchParams = useSearchParams();
  const isLoading = useSimulatedLoading(450);

  const [view, setView] = useState<"all" | "favorites">(
    searchParams.get("view") === "favorites" ? "favorites" : "all"
  );
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<StoreCategory | null>(
    (searchParams.get("category") as StoreCategory) || null
  );
  const [floorId, setFloorId] = useState<string | null>(searchParams.get("floor"));
  const [openNow, setOpenNow] = useState(false);

  useEffect(() => {
    setView(searchParams.get("view") === "favorites" ? "favorites" : "all");
    setCategory((searchParams.get("category") as StoreCategory) || null);
    setFloorId(searchParams.get("floor"));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const favoriteIds = useFavoritesStore((s) => s.favoriteIds);

  const filtered = useMemo(() => {
    return stores.filter((store) => {
      if (view === "favorites" && !favoriteIds.includes(store.id)) return false;
      if (category && store.category !== category) return false;
      if (floorId && store.floorId !== floorId) return false;
      if (openNow && !isOpenNow(store.hours)) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        const haystack = `${store.name} ${store.description} ${store.tags.join(" ")}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [view, favoriteIds, category, floorId, openNow, search]);

  return (
    <div className="flex flex-col gap-4 px-4 pb-6">
      <PageHeader title="Магазини" subtitle={`${stores.length} магазинів та закладів`} />

      <Tabs value={view} onValueChange={(v) => setView(v as "all" | "favorites")}>
        <TabsList className="w-full">
          <TabsTrigger value="all">Усі магазини</TabsTrigger>
          <TabsTrigger value="favorites">Обране {favoriteIds.length > 0 && `(${favoriteIds.length})`}</TabsTrigger>
        </TabsList>
      </Tabs>

      <StoreFilterBar
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={setCategory}
        floorId={floorId}
        onFloorChange={setFloorId}
        openNow={openNow}
        onOpenNowChange={setOpenNow}
        searchPlaceholder="Пошук магазинів, брендів, ресторанів"
      />

      {isLoading ? (
        <div className="flex flex-col gap-2.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <StoreCardSkeleton key={i} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        view === "favorites" ? (
          <EmptyState
            icon={HeartOff}
            title="Тут поки що порожньо"
            description="Додавайте магазини в обране, натискаючи на сердечко — вони з'являться тут."
          />
        ) : (
          <EmptyState
            icon={StoreIcon}
            title="Нічого не знайдено"
            description="Спробуйте змінити пошуковий запит або скинути фільтри."
          />
        )
      ) : (
        <motion.div layout className="flex flex-col gap-2.5">
          {filtered.map((store, i) => (
            <StoreCard key={store.id} store={store} index={i} />
          ))}
        </motion.div>
      )}
    </div>
  );
}
