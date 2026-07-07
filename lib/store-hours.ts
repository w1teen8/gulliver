/** Parses "10:00 – 22:00" / "07:00 – 24:00" style ranges and checks current time. */
export function isOpenNow(hours: string): boolean {
  const match = hours.match(/(\d{1,2}):(\d{2})\s*[–-]\s*(\d{1,2}):(\d{2})/);
  if (!match) return true;

  const [, openH, openM, closeH, closeM] = match.map(Number) as unknown as number[];
  const now = new Date();
  const minutesNow = now.getHours() * 60 + now.getMinutes();
  const openMinutes = openH * 60 + openM;
  let closeMinutes = closeH * 60 + closeM;
  if (closeMinutes <= openMinutes) closeMinutes += 24 * 60;

  return minutesNow >= openMinutes && minutesNow <= closeMinutes;
}
