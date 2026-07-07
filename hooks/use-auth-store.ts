"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { normalizePhone, isValidUkrainianPhone } from "@/lib/phone";
import type { AppUser } from "@/types/user";

interface AuthResult {
  ok: boolean;
  error?: string;
}

interface AuthState {
  user: AppUser | null;
  accounts: AppUser[];
  notificationsEnabled: boolean;
  register: (data: { name: string; phone: string }) => AuthResult;
  login: (data: { phone: string }) => AuthResult;
  logout: () => void;
  setNotificationsEnabled: (value: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accounts: [],
      notificationsEnabled: true,

      register: ({ name, phone }) => {
        if (!name.trim()) {
          return { ok: false, error: "Вкажіть ваше ім'я" };
        }
        if (!isValidUkrainianPhone(phone)) {
          return { ok: false, error: "Вкажіть коректний номер телефону" };
        }
        const normalizedPhone = normalizePhone(phone);
        if (get().accounts.some((a) => a.phone === normalizedPhone)) {
          return { ok: false, error: "Цей номер вже зареєстровано" };
        }
        const account: AppUser = { name: name.trim(), phone: normalizedPhone };
        set((state) => ({
          accounts: [...state.accounts, account],
          user: account,
        }));
        return { ok: true };
      },

      login: ({ phone }) => {
        if (!isValidUkrainianPhone(phone)) {
          return { ok: false, error: "Вкажіть коректний номер телефону" };
        }
        const normalizedPhone = normalizePhone(phone);
        const account = get().accounts.find((a) => a.phone === normalizedPhone);
        if (!account) {
          return { ok: false, error: "Акаунт не знайдено — зареєструйтесь" };
        }
        set({ user: account });
        return { ok: true };
      },

      logout: () => set({ user: null }),
      setNotificationsEnabled: (value) => set({ notificationsEnabled: value }),
    }),
    { name: "gulliver-auth" }
  )
);
