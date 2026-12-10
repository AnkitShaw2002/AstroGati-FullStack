export interface PageParams {
  page: number;
  limit: number;
  search: string;
  category: string;
}

export interface CatalogCategory {
  id: string;
  name: string;
  slug: string;
}

export interface PageResult<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  error?: string;
  categories?: CatalogCategory[];
}

export interface Astrologer {
  id: string;
  name: string;
  specialties: string[];
  languages: string[];
  experience: number;
  rating: number;
  reviews?: string;
  price: number;
  badge?: string;
  verified?: boolean;
  image?: string;
  bio?: string;
  category?: string;
}

export interface Gemstone {
  id: string;
  name: string;
  category: string;
  image: string | null;
  price: number;
  mrp: number;
  rating: number;
  slug?: string;
  hindiName?: string;
  planet?: string;
  description?: string;
  benefits?: string[];
  gallery?: string[];
  weight?: { value?: number; unit?: string };
  metal?: string[];
  suitableFor?: string[];
  wearingFinger?: string;
  wearingDay?: string;
  wearingMantra?: string;
}

export interface BasketEntry {
  gemstone: Gemstone;
  quantity: number;
  /** Cart subdocument id used by authenticated update/remove endpoints. */
  cartItemId?: string;
}
