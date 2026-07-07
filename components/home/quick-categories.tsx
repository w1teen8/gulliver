"use client";

import Link from "next/link";
import { categories } from "@/data/categories";

export function QuickCategories() {
  return (
    <div className="-mx-4 flex gap-3 overflow-x-auto no-scrollbar px-4 pb-1">
      {categories.map((c) => {
        const Icon = c.icon;
        return (
          <Link
            key={c.id}
            href={`/stores?category=${c.id}`}
            className="flex shrink-0 flex-col items-center gap-1.5"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-surface shadow-soft transition-transform active:scale-90">
              <Icon className="h-6 w-6 text-primary" strokeWidth={1.75} />
            </div>
            <span className="text-[11px] font-medium text-muted-foreground">{c.label}</span>
          </Link>
        );
      })}
    </div>
  );
}
