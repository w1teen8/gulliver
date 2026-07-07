"use client";

import { motion } from "framer-motion";
import { mallConfig } from "@/data/mall";

export function SplashScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 mx-auto flex w-full max-w-app flex-col items-center justify-center gap-4"
      style={{ background: mallConfig.brand.bannerGradient }}
    >
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="flex h-20 w-20 items-center justify-center rounded-[1.75rem] bg-white/10 backdrop-blur-md ring-1 ring-white/25"
      >
        <span className="font-display text-4xl font-bold text-white">{mallConfig.brand.logoMonogram}</span>
      </motion.div>
      <motion.div
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.15, duration: 0.5 }}
        className="flex flex-col items-center gap-1"
      >
        <span className="font-display text-2xl font-semibold tracking-wide text-white">
          {mallConfig.brand.name.toUpperCase()}
        </span>
        <span className="text-sm text-white/70">{mallConfig.brand.tagline}</span>
      </motion.div>
    </motion.div>
  );
}
