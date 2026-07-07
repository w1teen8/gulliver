"use client";

import { Clock } from "lucide-react";
import { SearchBar } from "@/components/common/search-bar";
import { categories } from "@/data/categories";
import { mallConfig } from "@/data/mall";
import { cn } from "@/lib/utils";
import type { StoreCategory } from "@/types/store";

const retailFloors = mallConfig.floors.filter((f) => !f.categories.includes("parking"));

interface StoreFilterBarProps {
  search: string;
  onSearchChange: (v: string) => void;
  category: StoreCategory | null;
  onCategoryChange: (v: StoreCategory | null) => void;
  floorId: string | null;
  onFloorChange: (v: string | null) => void;
  openNow: boolean;
  onOpenNowChange: (v: boolean) => void;
  searchPlaceholder?: string;
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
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

export function StoreFilterBar({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  floorId,
  onFloorChange,
  openNow,
  onOpenNowChange,
  searchPlaceholder,
}: StoreFilterBarProps) {
  return (
    <div className="flex flex-col gap-3">
      <SearchBar value={search} onChange={onSearchChange} placeholder={searchPlaceholder} />

      <div className="-mx-4 flex gap-2 overflow-x-auto no-scrollbar px-4">
        <Chip active={openNow} onClick={() => onOpenNowChange(!openNow)}>
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> Зараз відкрито
          </span>
        </Chip>
        <Chip active={floorId === null} onClick={() => onFloorChange(null)}>
          Всі поверхи
        </Chip>
        {retailFloors.map((f) => (
          <Chip key={f.id} active={floorId === f.id} onClick={() => onFloorChange(f.id)}>
            {f.shortLabel}
          </Chip>
        ))}
      </div>

      <div className="-mx-4 flex gap-2 overflow-x-auto no-scrollbar px-4">
        <Chip active={category === null} onClick={() => onCategoryChange(null)}>
          Усі категорії
        </Chip>
        {categories.map((c) => (
          <Chip key={c.id} active={category === c.id} onClick={() => onCategoryChange(c.id)}>
            {c.label}
          </Chip>
        ))}
      </div>
    </div>
  );
}
