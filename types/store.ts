export type StoreCategory =
  | "fashion"
  | "beauty"
  | "electronics"
  | "kids"
  | "books"
  | "home"
  | "jewelry"
  | "food"
  | "grocery"
  | "entertainment"
  | "accessories"
  | "sport";

export interface Store {
  id: string;
  name: string;
  category: StoreCategory;
  logoInitials: string;
  brandColor: string;
  description: string;
  floorId: string;
  unit: string;
  hours: string;
  tags: string[];
  images: string[];
  phone?: string;
}
