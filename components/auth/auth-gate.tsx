"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AuthForm } from "@/components/auth/auth-form";
import { useAuthStore } from "@/hooks/use-auth-store";
import { mallConfig } from "@/data/mall";

export function AuthGate() {
  const user = useAuthStore((s) => s.user);
  const [dismissed, setDismissed] = useState(false);

  const visible = !user && !dismissed;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[60] mx-auto flex w-full max-w-app flex-col justify-end bg-background/98 backdrop-blur-sm"
        >
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-5 rounded-t-2xl border-t border-border/60 bg-card p-6 pb-8 shadow-float safe-bottom"
          >
            <div className="flex flex-col items-center gap-3 text-center">
              <div
                className="flex h-14 w-14 items-center justify-center rounded-2xl shadow-soft"
                style={{ background: mallConfig.brand.bannerGradient }}
              >
                <span className="font-display text-xl font-bold text-white">{mallConfig.brand.logoMonogram}</span>
              </div>
              <div>
                <p className="font-display text-lg font-semibold">Ласкаво просимо до {mallConfig.brand.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Увійдіть, щоб зберігати обране та отримувати персональні акції
                </p>
              </div>
            </div>

            <AuthForm onSuccess={() => setDismissed(true)} />

            <button
              onClick={() => setDismissed(true)}
              className="text-center text-sm font-semibold text-muted-foreground underline-offset-4 hover:underline"
            >
              Продовжити без входу
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
