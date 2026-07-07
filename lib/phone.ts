/** Formats free-typed digits into "+380 XX XXX XX XX" as the user types. */
export function formatUkrainianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (!digits) return "";

  let national = digits;
  if (national.startsWith("380")) national = national.slice(3);
  else if (national.startsWith("0")) national = national.slice(1);
  national = national.slice(0, 9);

  let out = "+380";
  if (national.length > 0) out += ` ${national.slice(0, 2)}`;
  if (national.length > 2) out += ` ${national.slice(2, 5)}`;
  if (national.length > 5) out += ` ${national.slice(5, 7)}`;
  if (national.length > 7) out += ` ${national.slice(7, 9)}`;
  return out;
}

export function isValidUkrainianPhone(formatted: string): boolean {
  const digits = formatted.replace(/\D/g, "");
  const national = digits.startsWith("380") ? digits.slice(3) : digits;
  return national.length === 9;
}

/** Canonical "+380XXXXXXXXX" form used as the account identifier. */
export function normalizePhone(formatted: string): string {
  const digits = formatted.replace(/\D/g, "");
  const national = digits.startsWith("380") ? digits.slice(3) : digits.startsWith("0") ? digits.slice(1) : digits;
  return `+380${national}`;
}
