"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { SavedParkingSpot } from "@/types/parking";

interface ParkingState {
  savedSpot: SavedParkingSpot | null;
  saveSpot: (spot: SavedParkingSpot) => void;
  clearSpot: () => void;
  markPaid: (paidUntil: string) => void;
}

export const useParkingStore = create<ParkingState>()(
  persist(
    (set) => ({
      savedSpot: null,
      saveSpot: (spot) => set({ savedSpot: spot }),
      clearSpot: () => set({ savedSpot: null }),
      markPaid: (paidUntil) =>
        set((state) => (state.savedSpot ? { savedSpot: { ...state.savedSpot, paidUntil } } : state)),
    }),
    { name: "gulliver-parking-spot" }
  )
);
