/**
 * The MallConfig is the single source of truth for a mall's identity.
 * Every visual token (colors, radius, fonts, shadows) and structural
 * fact (floors, hours, contacts) is read from here — nothing is
 * hard-coded downstream. To re-skin the app for a different mall,
 * author a new object of this shape and point `data/mall.ts` at it;
 * colors, typography, cards, buttons, icons and floor structure
 * all follow automatically.
 */

export type ThemeMode = "light" | "dark";

export interface ColorTokens {
  background: string;
  foreground: string;
  surface: string;
  surfaceMuted: string;
  card: string;
  cardForeground: string;
  popover: string;
  popoverForeground: string;
  primary: string;
  primaryForeground: string;
  secondary: string;
  secondaryForeground: string;
  accent: string;
  accentForeground: string;
  muted: string;
  mutedForeground: string;
  destructive: string;
  destructiveForeground: string;
  success: string;
  successForeground: string;
  border: string;
  input: string;
  ring: string;
  shadowColor: string;
}

export interface MallTypography {
  displayFont: string;
  bodyFont: string;
  /** Google Fonts family names to load, in "Name:wght@400;600;700" form */
  googleFontImport: string;
  trackingTight: boolean;
}

export type IconStyle = "rounded" | "sharp";
export type MotionPersonality = "snappy" | "gentle" | "playful";

export interface MallBrand {
  slug: string;
  name: string;
  fullName: string;
  tagline: string;
  wordmarkStyle: "serif-caps" | "geometric-sans" | "condensed";
  logoMonogram: string;
  iconStyle: IconStyle;
  radius: string;
  motion: MotionPersonality;
  bannerGradient: string;
  patternMotif: "compass" | "grid" | "wave";
}

export interface MallContact {
  address: string;
  addressLandmarks: string;
  city: string;
  phone: string;
  phoneInfoDesk: string;
  email: string;
  website: string;
  instagram: string;
  wifiNetwork: string;
  wifiPassword: string;
}

export interface MallHours {
  shoppingGallery: string;
  entertainment: string;
  supermarket: string;
  parking: string;
}

export interface FloorDefinition {
  id: string;
  /** Machine sortable index, underground floors are negative */
  level: number;
  label: string;
  shortLabel: string;
  description: string;
  categories: string[];
  accentColor: string;
}

export interface MallConfig {
  brand: MallBrand;
  contact: MallContact;
  hours: MallHours;
  typography: MallTypography;
  colors: Record<ThemeMode, ColorTokens>;
  floors: FloorDefinition[];
  parkingLevels: string[];
  totalParkingSpots: number;
  evChargers: number;
}
