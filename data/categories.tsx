import type { CategoryMeta } from "@/types/category";
import {
  Shirt,
  Sparkles,
  Smartphone,
  Baby,
  BookOpen,
  Home,
  Gem,
  UtensilsCrossed,
  ShoppingBasket,
  Popcorn,
  Watch,
  Dumbbell,
} from "lucide-react";

export const categories: CategoryMeta[] = [
  { id: "fashion", label: "Мода", icon: Shirt },
  { id: "beauty", label: "Краса", icon: Sparkles },
  { id: "electronics", label: "Техніка", icon: Smartphone },
  { id: "kids", label: "Діти", icon: Baby },
  { id: "books", label: "Книги", icon: BookOpen },
  { id: "home", label: "Дім", icon: Home },
  { id: "jewelry", label: "Прикраси", icon: Gem },
  { id: "food", label: "Ресторани", icon: UtensilsCrossed },
  { id: "grocery", label: "Продукти", icon: ShoppingBasket },
  { id: "entertainment", label: "Розваги", icon: Popcorn },
  { id: "accessories", label: "Аксесуари", icon: Watch },
  { id: "sport", label: "Спорт", icon: Dumbbell },
];

export function getCategoryMeta(id: string): CategoryMeta {
  return categories.find((c) => c.id === id) ?? categories[0];
}

/** Soft zone-tint color per category, used to shade store clusters on the floor map. */
export const categoryZoneColors: Record<string, string> = {
  fashion: "340 45% 55%",
  beauty: "330 55% 55%",
  electronics: "205 70% 50%",
  kids: "265 50% 55%",
  books: "25 55% 45%",
  home: "16 40% 40%",
  jewelry: "340 60% 55%",
  food: "20 75% 50%",
  grocery: "152 55% 34%",
  entertainment: "260 55% 45%",
  accessories: "220 20% 45%",
  sport: "142 50% 40%",
};
