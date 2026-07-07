import storesData from "@/data/stores.json";
import promotionsData from "@/data/promotions.json";
import newsData from "@/data/news.json";
import type { Store } from "@/types/store";
import type { Promotion } from "@/types/promotion";
import type { NewsArticle } from "@/types/news";

export const stores = storesData as Store[];
export const promotions = promotionsData as Promotion[];
export const news = newsData as NewsArticle[];

export function getStoreById(id: string): Store | undefined {
  return stores.find((s) => s.id === id);
}

export function getPromotionById(id: string): Promotion | undefined {
  return promotions.find((p) => p.id === id);
}

export function getNewsById(id: string): NewsArticle | undefined {
  return news.find((n) => n.id === id);
}

export function getStoresByFloor(floorId: string): Store[] {
  return stores.filter((s) => s.floorId === floorId);
}
