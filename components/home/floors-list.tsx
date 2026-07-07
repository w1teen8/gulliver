"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { mallConfig } from "@/data/mall";
import { getCategoryMeta } from "@/data/categories";
import { getStoresByFloor } from "@/lib/queries";

export function FloorsList() {
  const floors = [...mallConfig.floors].sort((a, b) => b.level - a.level);

  return (
    <div className="flex flex-col gap-2">
      {floors.map((floor, i) => {
        const isParking = floor.categories.includes("parking");
        const storeCount = getStoresByFloor(floor.id).length;
        const href = isParking ? "/parking" : `/navigation?floor=${floor.id}`;

        return (
          <motion.div
            key={floor.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: Math.min(i * 0.03, 0.3) }}
          >
            <Link
              href={href}
              className="flex items-center gap-3 rounded-xl border border-border/60 bg-card p-3 shadow-soft transition-colors hover:bg-muted/50"
            >
              <div
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg font-display text-sm font-bold text-white"
                style={{ backgroundColor: `hsl(${floor.accentColor})` }}
              >
                {floor.shortLabel}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{floor.label}</p>
                <p className="truncate text-xs text-muted-foreground">{floor.description}</p>
              </div>
              {!isParking && (
                <div className="flex shrink-0 -space-x-1.5">
                  {floor.categories.slice(0, 3).map((catId) => {
                    const meta = getCategoryMeta(catId);
                    const Icon = meta.icon;
                    return (
                      <div
                        key={catId}
                        className="flex h-6 w-6 items-center justify-center rounded-full bg-muted ring-2 ring-card"
                      >
                        <Icon className="h-3 w-3 text-muted-foreground" />
                      </div>
                    );
                  })}
                </div>
              )}
              {!isParking && storeCount > 0 && (
                <span className="shrink-0 text-xs text-muted-foreground">{storeCount}</span>
              )}
              <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
}
