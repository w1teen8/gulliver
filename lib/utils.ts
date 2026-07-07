import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(iso: string, locale = "uk-UA") {
  return new Date(iso).toLocaleDateString(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function daysUntil(iso: string) {
  const diff = new Date(iso).setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0);
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

/** Store units are coded "{floor}.{seq}" (e.g. "1.02"); the floor is already
 * shown separately next to the unit, so strip that redundant prefix here. */
export function formatUnitCode(unit: string) {
  const dotIndex = unit.indexOf(".");
  return dotIndex === -1 ? unit : unit.slice(dotIndex + 1);
}
