import type { SavedParkingSpot } from "@/types/parking";

export const FREE_MINUTES = 60;
export const RATE_PER_HOUR = 20;

export function getFreeUntil(spot: SavedParkingSpot): Date {
  return new Date(new Date(spot.savedAt).getTime() + FREE_MINUTES * 60_000);
}

/** Point in time billing resumes counting from — later of the free window ending or the last payment. */
export function getBillingStart(spot: SavedParkingSpot): Date {
  const freeUntil = getFreeUntil(spot);
  const paidUntil = spot.paidUntil ? new Date(spot.paidUntil) : null;
  return paidUntil && paidUntil > freeUntil ? paidUntil : freeUntil;
}

export function getOwedAmount(spot: SavedParkingSpot, now: Date = new Date()): number {
  const billingStart = getBillingStart(spot);
  const billableMs = now.getTime() - billingStart.getTime();
  if (billableMs <= 0) return 0;
  const hours = Math.ceil(billableMs / 3_600_000);
  return hours * RATE_PER_HOUR;
}

/**
 * Timestamp to record as `paidUntil` when the owed amount is paid right now.
 * Advances the billing checkpoint by exactly the number of hours being paid
 * for (not to `now`) — otherwise any positive elapsed time rounds up to a
 * full billable hour in getOwedAmount, so paying would show a new charge
 * again moments later.
 */
export function getPaidThroughTimestamp(spot: SavedParkingSpot, now: Date = new Date()): string {
  const billingStart = getBillingStart(spot);
  const billableMs = now.getTime() - billingStart.getTime();
  if (billableMs <= 0) return billingStart.toISOString();
  const hours = Math.ceil(billableMs / 3_600_000);
  return new Date(billingStart.getTime() + hours * 3_600_000).toISOString();
}

export function getFreeMinutesLeft(spot: SavedParkingSpot, now: Date = new Date()): number {
  const freeUntil = getFreeUntil(spot);
  const msLeft = freeUntil.getTime() - now.getTime();
  return Math.max(0, Math.ceil(msLeft / 60_000));
}

export function formatDuration(ms: number): string {
  const totalMinutes = Math.floor(ms / 60_000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours <= 0) return `${minutes} хв`;
  return `${hours} год ${minutes} хв`;
}
