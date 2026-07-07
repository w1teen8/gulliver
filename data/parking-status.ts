import type { ParkingLevelStatus } from "@/types/parking";

export const parkingStatus: ParkingLevelStatus[] = [
  { level: "P1", totalSpots: 150, freeSpots: 34, evChargers: 3, evFree: 1 },
  { level: "P2", totalSpots: 150, freeSpots: 78, evChargers: 3, evFree: 2 },
  { level: "P3", totalSpots: 150, freeSpots: 112, evChargers: 2, evFree: 2 },
];

export const parkingSectors = ["A", "B", "C", "D"] as const;
