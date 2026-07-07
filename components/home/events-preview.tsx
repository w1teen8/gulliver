"use client";

import Link from "next/link";
import { formatDate } from "@/lib/utils";
import { news, promotions } from "@/lib/queries";

export function EventsPreview() {
  const items = [
    ...promotions.slice(0, 2).map((p) => ({
      id: p.id,
      title: p.title,
      meta: p.badge,
      gradient: p.gradient,
      href: "/promotions",
    })),
    ...news.slice(0, 2).map((n) => ({
      id: n.id,
      title: n.title,
      meta: formatDate(n.date),
      gradient: n.gradient,
      href: `/news/${n.id}`,
    })),
  ];

  return (
    <div className="-mx-4 flex gap-3 overflow-x-auto no-scrollbar px-4 pb-1">
      {items.map((item) => (
        <Link
          key={item.id}
          href={item.href}
          className="relative flex h-32 w-48 shrink-0 flex-col justify-end overflow-hidden rounded-xl p-3.5 shadow-soft transition-transform active:scale-[0.98]"
          style={{ background: item.gradient }}
        >
          <span className="w-fit rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur">
            {item.meta}
          </span>
          <p className="mt-1.5 line-clamp-2 font-display text-sm font-semibold leading-snug text-white">
            {item.title}
          </p>
        </Link>
      ))}
    </div>
  );
}
