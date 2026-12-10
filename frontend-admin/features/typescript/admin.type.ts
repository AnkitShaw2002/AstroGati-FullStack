export type Entity = Record<string, unknown> & {
  _id?: string;
  id?: string | number;
  name?: string;
  title?: string;
  status?: string | boolean;
  isActive?: boolean;
  category?: string | { _id?: string; name?: string };
  categoryId?: string;
  count?: number;
};

export type PageResult<T> = { items: T[]; total: number; page: number; limit: number; error?: string };
export type AdminSection = "astrologers" | "gemstones";
