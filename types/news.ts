export type NewsCategory = "Подія" | "Новий магазин" | "Акція" | "Оголошення" | "Розваги";

export interface NewsArticle {
  id: string;
  title: string;
  category: NewsCategory;
  excerpt: string;
  body: string[];
  date: string;
  gradient: string;
  /** Store this news item is about, if any — used to show a "build route" CTA on the detail page. */
  storeId?: string;
}
