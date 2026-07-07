import type { StoreCategory } from "@/types/store";
import type { LucideIcon } from "lucide-react";

export interface CategoryMeta {
  id: StoreCategory;
  label: string;
  icon: LucideIcon;
}
