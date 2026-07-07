"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, Compass, Search, ArrowUp, ArrowDown } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { SearchBar } from "@/components/common/search-bar";
import { OriginPicker } from "@/components/navigation/origin-picker";
import { FloorMap } from "@/components/navigation/floor-map";
import { EmptyState } from "@/components/common/empty-state";
import { categories } from "@/data/categories";
import { mallConfig } from "@/data/mall";
import { useNavigationStore } from "@/hooks/use-navigation-store";
import { isOpenNow } from "@/lib/store-hours";
import { getStoreById, getStoresByFloor, stores } from "@/lib/queries";
import { cn, formatUnitCode } from "@/lib/utils";
import type { StoreCategory } from "@/types/store";

const retailFloors = [...mallConfig.floors.filter((f) => !f.categories.includes("parking"))].sort(
  (a, b) => b.level - a.level
);

export function NavigationView() {
  const searchParams = useSearchParams();
  const {
    originNodeId,
    originFloorId,
    destinationStoreId,
    activeFloorId,
    setOrigin,
    setOriginFloor,
    setDestination,
    setActiveFloor,
    reset,
  } = useNavigationStore();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<StoreCategory | null>(null);
  const [openNow, setOpenNow] = useState(false);
  const [floorQuery, setFloorQuery] = useState("");

  useEffect(() => {
    const storeParam = searchParams.get("store");
    const floorParam = searchParams.get("floor");
    if (storeParam) {
      const store = getStoreById(storeParam);
      if (store) setDestination(store.id, store.floorId);
    } else if (floorParam) {
      setActiveFloor(floorParam);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const destinationStore = destinationStoreId ? getStoreById(destinationStoreId) : null;
  const resultsOpen = search.trim().length > 0 || category !== null || openNow;

  const results = useMemo(() => {
    if (!resultsOpen) return [];
    return stores.filter((store) => {
      if (category && store.category !== category) return false;
      if (openNow && !isOpenNow(store.hours)) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        if (!`${store.name} ${store.tags.join(" ")}`.toLowerCase().includes(q)) return false;
      }
      return true;
    });
  }, [search, category, openNow, resultsOpen]);

  function pickDestination(storeId: string) {
    const store = getStoreById(storeId);
    if (!store) return;
    setDestination(store.id, store.floorId);
    setSearch("");
    setCategory(null);
    setOpenNow(false);
    setFloorQuery("");
  }

  const activeFloor = mallConfig.floors.find((f) => f.id === activeFloorId);

  const effectiveOriginFloorId = originNodeId === "core" ? originFloorId : "f1";
  const originFloor = mallConfig.floors.find((f) => f.id === effectiveOriginFloorId);
  const destinationFloor = destinationStore ? mallConfig.floors.find((f) => f.id === destinationStore.floorId) : null;
  const crossFloor = Boolean(
    destinationStore && originFloor && destinationFloor && originFloor.id !== destinationFloor.id
  );
  const goingUp = Boolean(originFloor && destinationFloor && destinationFloor.level > originFloor.level);

  const floorResults = useMemo(() => {
    if (!floorQuery.trim()) return [];
    const q = floorQuery.trim().toLowerCase();
    return getStoresByFloor(activeFloorId).filter((store) => store.name.toLowerCase().includes(q));
  }, [floorQuery, activeFloorId]);

  return (
    <div className="flex flex-col gap-4 px-4 pb-6">
      <PageHeader title="Навігація" subtitle="Побудуйте маршрут по ТРЦ" />

      <OriginPicker value={originNodeId} onChange={setOrigin} floorValue={originFloorId} onFloorChange={setOriginFloor} />

      <div className="flex flex-col gap-2">
        <p className="text-xs font-semibold text-muted-foreground">Куди прямуєте</p>
        <SearchBar value={search} onChange={setSearch} placeholder="Пошук магазину, бренду, ресторану" />

        <div className="-mx-4 flex gap-2 overflow-x-auto no-scrollbar px-4">
          <Chip active={openNow} onClick={() => setOpenNow((v) => !v)}>
            Зараз відкрито
          </Chip>
          {categories.map((c) => (
            <Chip key={c.id} active={category === c.id} onClick={() => setCategory(category === c.id ? null : c.id)}>
              {c.label}
            </Chip>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {resultsOpen ? (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="flex flex-col gap-2"
          >
            {results.length === 0 ? (
              <EmptyState icon={Compass} title="Нічого не знайдено" description="Змініть запит або фільтри пошуку." />
            ) : (
              results.map((store) => {
                const floor = mallConfig.floors.find((f) => f.id === store.floorId);
                return (
                  <button
                    key={store.id}
                    onClick={() => pickDestination(store.id)}
                    className="flex items-center justify-between rounded-xl border border-border/60 bg-card px-4 py-3 text-left shadow-soft transition-colors hover:bg-muted/50"
                  >
                    <div>
                      <p className="text-sm font-semibold">{store.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {floor?.label} · прим. {formatUnitCode(store.unit)}
                      </p>
                    </div>
                    <Compass className="h-4 w-4 text-primary" />
                  </button>
                );
              })
            )}
          </motion.div>
        ) : (
          <motion.div key="map" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col gap-3">
            {destinationStore && (
              <div className="flex flex-col gap-2.5 rounded-xl bg-primary/10 px-4 py-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground">Маршрут до</p>
                    <p className="text-sm font-semibold text-primary">{destinationStore.name}</p>
                  </div>
                  <button
                    onClick={reset}
                    className="flex items-center gap-1.5 rounded-full bg-card px-3 py-1.5 text-xs font-semibold shadow-soft transition-colors hover:bg-muted"
                    aria-label="Скинути маршрут"
                  >
                    Скинути
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>

                {crossFloor && originFloor && destinationFloor && (
                  <div className="flex flex-col gap-1.5 rounded-lg bg-card/80 px-3 py-2.5 text-xs">
                    <div className="flex items-start gap-2">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                        1
                      </span>
                      <span>
                        Ви на <b>{originFloor.label}</b>. {goingUp ? "Піднімітеся" : "Спустіться"} ескалаторами
                        або ліфтом {goingUp ? <ArrowUp className="inline h-3 w-3 text-primary" /> : <ArrowDown className="inline h-3 w-3 text-primary" />} до{" "}
                        <b>{destinationFloor.label}</b>.
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                        2
                      </span>
                      <span>
                        На поверсі <b>{destinationFloor.shortLabel}</b> прямуйте до <b>{destinationStore.name}</b> — маршрут показано на схемі нижче.
                      </span>
                    </div>
                  </div>
                )}
              </div>
            )}

            <FloorPillTabs floors={retailFloors} activeFloorId={activeFloorId} onChange={setActiveFloor} />

            <div className="overflow-hidden rounded-2xl border border-border/60 shadow-soft">
              <FloorMap
                key={activeFloorId}
                floorId={activeFloorId}
                originNodeId={originNodeId}
                destinationStoreId={destinationStoreId}
                onSelectStore={pickDestination}
              />

              <div className="relative border-t border-border/60 bg-card">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  value={floorQuery}
                  onChange={(e) => setFloorQuery(e.target.value)}
                  placeholder={`Пошук на поверсі «${activeFloor?.shortLabel ?? ""}»`}
                  className="h-12 w-full bg-transparent pl-11 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                />

                {floorQuery.trim() && (
                  <div className="absolute inset-x-0 top-full z-10 max-h-56 overflow-y-auto rounded-b-2xl border border-t-0 border-border/60 bg-card shadow-float">
                    {floorResults.length === 0 ? (
                      <p className="px-4 py-3 text-sm text-muted-foreground">Нічого не знайдено на цьому поверсі</p>
                    ) : (
                      floorResults.map((store) => (
                        <button
                          key={store.id}
                          onClick={() => pickDestination(store.id)}
                          className="flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition-colors hover:bg-muted/60"
                        >
                          <span className="font-medium">{store.name}</span>
                          <span className="text-xs text-muted-foreground">прим. {formatUnitCode(store.unit)}</span>
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>
            </div>

            {!destinationStore && (
              <p className="text-center text-xs text-muted-foreground">
                Оберіть магазин у пошуку вище або торкніться його на схемі поверху
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
        active
          ? "border-primary bg-primary text-primary-foreground shadow-soft"
          : "border-border bg-surface text-muted-foreground hover:bg-muted"
      )}
    >
      {children}
    </button>
  );
}

function FloorPillTabs({
  floors,
  activeFloorId,
  onChange,
}: {
  floors: typeof retailFloors;
  activeFloorId: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="-mx-4 overflow-x-auto no-scrollbar px-4">
      <div className="inline-flex min-w-full gap-0.5 rounded-full bg-muted p-1">
        {floors.map((f) => {
          const active = activeFloorId === f.id;
          return (
            <button
              key={f.id}
              onClick={() => onChange(f.id)}
              className="relative shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors"
            >
              {active && (
                <motion.span
                  layoutId="floor-pill-active"
                  className="absolute inset-0 rounded-full bg-primary shadow-soft"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className={cn("relative z-10", active ? "text-primary-foreground" : "text-muted-foreground")}>
                {f.shortLabel}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
