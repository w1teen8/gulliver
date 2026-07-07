"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Home, Compass, Store, Percent, Newspaper, ParkingSquare } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/", label: "Головна", icon: Home },
  { href: "/navigation", label: "Навігація", icon: Compass },
  { href: "/stores", label: "Магазини", icon: Store },
  { href: "/promotions", label: "Акції", icon: Percent },
  { href: "/news", label: "Новини", icon: Newspaper },
  { href: "/parking", label: "Парковка", icon: ParkingSquare },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-1/2 z-40 w-full max-w-app -translate-x-1/2 border-t border-border/60 bg-card/90 px-1.5 pt-1.5 backdrop-blur-xl safe-bottom">
      <ul className="grid grid-cols-6 gap-0.5">
        {items.map((item) => {
          const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className="relative flex flex-col items-center gap-1 rounded-xl px-1 py-2 transition-colors"
              >
                {active && (
                  <motion.span
                    layoutId="bottom-nav-active"
                    className="absolute inset-x-1 top-0.5 h-8 rounded-lg bg-primary/10"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <Icon
                  className={cn(
                    "relative z-10 h-5 w-5 transition-colors",
                    active ? "text-primary" : "text-muted-foreground"
                  )}
                  strokeWidth={active ? 2.4 : 2}
                />
                <span
                  className={cn(
                    "relative z-10 text-[10px] font-semibold leading-none transition-colors",
                    active ? "text-primary" : "text-muted-foreground"
                  )}
                >
                  {item.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
