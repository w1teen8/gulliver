import { gulliverConfig } from "@/data/malls/gulliver";
import type { MallConfig } from "@/types/mall";

/**
 * Active mall for this build. To re-skin the entire app for a different
 * shopping center, author `data/malls/<slug>.ts` following the MallConfig
 * shape and swap the import/export below — every color, font, radius,
 * floor list and contact detail in the UI is derived from this object,
 * nothing else needs to change.
 */
export const mallConfig: MallConfig = gulliverConfig;
