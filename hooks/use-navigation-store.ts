"use client";

import { create } from "zustand";

interface NavigationState {
  originNodeId: string;
  /** Floor the visitor is currently standing on when origin is the escalator/lift core (entrances are always on f1). */
  originFloorId: string;
  destinationStoreId: string | null;
  activeFloorId: string;
  setOrigin: (nodeId: string) => void;
  setOriginFloor: (floorId: string) => void;
  setDestination: (storeId: string | null, floorId?: string) => void;
  setActiveFloor: (floorId: string) => void;
  reset: () => void;
}

export const useNavigationStore = create<NavigationState>((set) => ({
  originNodeId: "entrance-main",
  originFloorId: "f1",
  destinationStoreId: null,
  activeFloorId: "f1",
  setOrigin: (nodeId) => set({ originNodeId: nodeId }),
  setOriginFloor: (floorId) => set({ originFloorId: floorId }),
  setDestination: (storeId, floorId) =>
    set((state) => ({
      destinationStoreId: storeId,
      activeFloorId: floorId ?? state.activeFloorId,
    })),
  setActiveFloor: (floorId) => set({ activeFloorId: floorId }),
  reset: () => set({ originNodeId: "entrance-main", originFloorId: "f1", destinationStoreId: null }),
}));
