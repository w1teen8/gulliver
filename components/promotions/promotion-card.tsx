"use client";

import { motion } from "framer-motion";
import { daysUntil } from "@/lib/utils";
import { mallConfig } from "@/data/mall";
import type { Promotion } from "@/types/promotion";

export function PromotionCard({
  promotion,
  index = 0,
  onClick,
}: {
  promotion: Promotion;
  index?: number;
  onClick: () => void;
}) {
  const floor = mallConfig.floors.find((f) => f.id === promotion.floorId);
  const left = daysUntil(promotion.endDate);

  return (
    <motion.button
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.3) }}
      onClick={onClick}
      className="relative flex h-40 w-full flex-col justify-end overflow-hidden rounded-2xl p-4 text-left shadow-card transition-transform active:scale-[0.98]"
      style={{ background: promotion.gradient }}
    >
      <span className="absolute right-4 top-4 rounded-full bg-white/20 px-2.5 py-1 text-xs font-bold text-white backdrop-blur">
        {promotion.badge}
      </span>
      <p className="text-xs font-medium text-white/70">
        {promotion.storeName} · {floor?.shortLabel}
      </p>
      <h3 className="mt-1 font-display text-lg font-semibold leading-tight text-white">{promotion.title}</h3>
      <p className="mt-1 text-xs text-white/70">
        {left > 0 ? `Залишилось ${left} дн.` : left === 0 ? "Останній день" : "Акція завершилась"}
      </p>
    </motion.button>
  );
}
