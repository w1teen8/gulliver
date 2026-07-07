export interface ParkingLevelStatus {
  level: string;
  totalSpots: number;
  freeSpots: number;
  evChargers: number;
  evFree: number;
}

export interface SavedParkingSpot {
  level: string;
  sector: string;
  spot: string;
  savedAt: string;
  /** Timestamp up to which parking time has been paid for; billing resumes counting from here. */
  paidUntil?: string;
  note?: string;
}
