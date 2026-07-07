"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface FavoritesState {
  favoriteIds: string[];
  toggleFavorite: (storeId: string) => void;
  isFavorite: (storeId: string) => boolean;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favoriteIds: [],
      toggleFavorite: (storeId) =>
        set((state) => ({
          favoriteIds: state.favoriteIds.includes(storeId)
            ? state.favoriteIds.filter((id) => id !== storeId)
            : [...state.favoriteIds, storeId],
        })),
      isFavorite: (storeId) => get().favoriteIds.includes(storeId),
    }),
    { name: "gulliver-favorites" }
  )
);
