import axios from "axios";
import AxiosInstance from "@/services/axios/axiosInstance";
import { endPoints } from "@/services/endpoints/endpoints";
import type {
  Astrologer,
  CatalogCategory,
  Gemstone,
  PageParams,
  PageResult,
} from "@/features/typescript/catalog.type";

function unwrapList<T>(payload: unknown): { items: T[]; total?: number } {
  if (Array.isArray(payload)) return { items: payload as T[] };
  if (!payload || typeof payload !== "object") return { items: [] };
  const root = payload as Record<string, unknown>;
  const data =
    root.data && typeof root.data === "object" && !Array.isArray(root.data)
      ? (root.data as Record<string, unknown>)
      : root.result && typeof root.result === "object" && !Array.isArray(root.result)
        ? (root.result as Record<string, unknown>)
        : root;
  const listKeys = [
    "items",
    "results",
    "astrologers",
    "gemstones",
    "categories",
    "products",
    "data",
  ];
  const rows = Array.isArray(root.data)
    ? root.data
    : Array.isArray(root.result)
      ? root.result
      : (listKeys.map((key) => data[key]).find(Array.isArray) ??
        listKeys.map((key) => root[key]).find(Array.isArray));
  if (Array.isArray(rows)) {
    const pagination = (data.pagination ?? root.pagination) as Record<string, unknown> | undefined;
    const totalPages = Number(pagination?.totalPages ?? data.totalPages ?? root.totalPages);
    const limit = Number(pagination?.limit ?? data.limit ?? root.limit);
    const rawTotal = Number(
      data.total ??
        data.count ??
        data.totalItems ??
        data.totalCount ??
        root.total ??
        root.count ??
        pagination?.total ??
        pagination?.totalItems,
    );
    return {
      items: rows as T[],
      total: rawTotal || (totalPages && limit ? totalPages * limit : undefined),
    };
  }
  return { items: [] };
}

function mediaUrl(value: unknown): string | undefined {
  const candidate =
    typeof value === "string"
      ? value.trim()
      : value && typeof value === "object" && "url" in value && typeof value.url === "string"
        ? value.url.trim()
        : undefined;
  if (!candidate) return undefined;
  if (candidate.startsWith("/")) return candidate.startsWith("//") ? undefined : candidate;
  try {
    const parsed = new URL(candidate);
    return parsed.protocol === "https:" || parsed.protocol === "http:" ? candidate : undefined;
  } catch {
    return undefined;
  }
}

function stringList(value: unknown): string[] {
  const values = Array.isArray(value) ? value : typeof value === "string" ? value.split(",") : [];
  return values.flatMap((entry) => {
    if (typeof entry === "string") return entry.trim() ? [entry.trim()] : [];
    if (entry && typeof entry === "object") {
      const record = entry as Record<string, unknown>;
      const label = record.name ?? record.title ?? record.label ?? record.value;
      return typeof label === "string" && label.trim() ? [label.trim()] : [];
    }
    return [];
  });
}

function normalizeAstrologer(value: unknown, categoryName?: string): Astrologer {
  const item = value && typeof value === "object" ? (value as Record<string, unknown>) : {};
  const image = mediaUrl(item.image) ?? mediaUrl(item.profileImage) ?? mediaUrl(item.avatar);
  const categoryValue =
    item.category && typeof item.category === "object"
      ? (item.category as Record<string, unknown>).name
      : item.category;
  return {
    id: String(
      item.id ??
        item._id ??
        item.userId ??
        String(item.name ?? item.fullName ?? "astrologer")
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-"),
    ),
    name: String(item.name ?? item.fullName ?? "Astrologer"),
    specialties: stringList(
      item.specialties ??
        item.speciality ??
        item.specialization ??
        item.specialtiesName ??
        item.expertise ??
        item.skills,
    ),
    languages: stringList(item.languages ?? item.language),
    experience: Number(item.experience ?? item.experienceYears ?? item.yearsOfExperience ?? 0),
    rating: Number(item.rating ?? item.averageRating ?? 0),
    reviews:
      item.reviews != null || item.totalReviews != null || item.reviewCount != null
        ? String(item.reviews ?? item.totalReviews ?? item.reviewCount)
        : undefined,
    price: Number(item.price ?? item.chatPrice ?? item.pricePerMinute ?? 0),
    badge: item.badge != null || item.tag != null ? String(item.badge ?? item.tag) : undefined,
    verified: Boolean(item.isVerified ?? item.verified),
    image,
    bio: typeof item.bio === "string" && item.bio.trim() ? item.bio.trim() : undefined,
    category:
      typeof categoryValue === "string" && !/^[a-f\d]{24}$/i.test(categoryValue)
        ? categoryValue
        : categoryName,
  };
}

export function normalizeGemstone(value: unknown): Gemstone {
  const item = value && typeof value === "object" ? (value as Record<string, unknown>) : {};
  const mainImage =
    mediaUrl(item.image) ??
    mediaUrl(item.imageUrl) ??
    mediaUrl(item.thumbnail) ??
    mediaUrl(Array.isArray(item.images) ? item.images[0] : undefined);
  const gallerySource = item.gallery ?? item.images;
  const gallery = Array.isArray(gallerySource)
    ? gallerySource.map(mediaUrl).filter((url): url is string => Boolean(url))
    : [];
  const weightValue =
    item.weight && typeof item.weight === "object" ? (item.weight as Record<string, unknown>) : {};
  const price = Number(item.price ?? item.sellingPrice ?? 0);
  return {
    id: String(
      item.id ??
        item._id ??
        item.slug ??
        String(item.name ?? item.title ?? "gemstone")
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-"),
    ),
    name: String(item.name ?? item.title ?? "Gemstone"),
    category: String(item.category ?? item.categoryName ?? item.type ?? "Gemstone"),
    image: mainImage ?? gallery[0] ?? null,
    price,
    mrp: Number(item.mrp ?? item.originalPrice ?? item.compareAtPrice ?? price),
    rating: Number(item.rating ?? item.averageRating ?? 0),
    slug: typeof item.slug === "string" ? item.slug : undefined,
    hindiName: typeof item.hindiName === "string" ? item.hindiName : undefined,
    planet: typeof item.planet === "string" ? item.planet : undefined,
    description: typeof item.description === "string" ? item.description : undefined,
    benefits: stringList(item.benefits),
    gallery: gallery.filter((url) => url !== mainImage),
    weight: {
      value: Number(weightValue.value) || undefined,
      unit: typeof weightValue.unit === "string" ? weightValue.unit : undefined,
    },
    metal: stringList(item.metal),
    suitableFor: stringList(item.suitableFor),
    wearingFinger: typeof item.wearingFinger === "string" ? item.wearingFinger : undefined,
    wearingDay: typeof item.wearingDay === "string" ? item.wearingDay : undefined,
    wearingMantra: typeof item.wearingMantra === "string" ? item.wearingMantra : undefined,
  };
}

export async function getGemstoneById(id: string): Promise<Gemstone | null> {
  try {
    const { data } = await AxiosInstance.get(endPoints.userGemstone.getGemstoneDetails(id));
    const record = data && typeof data === "object" ? (data as Record<string, unknown>) : {};
    const candidate = record.data ?? record.result ?? data;
    const item =
      candidate && typeof candidate === "object" && !Array.isArray(candidate)
        ? ((candidate as Record<string, unknown>).gemstone ??
          (candidate as Record<string, unknown>).product ??
          candidate)
        : candidate;
    if (item && typeof item === "object") return normalizeGemstone(item);
  } catch {
    return null;
  }
  return null;
}

function pageResult<T>(
  items: T[],
  total: number | undefined,
  params: PageParams,
  error?: string,
  categories?: CatalogCategory[],
): PageResult<T> {
  return {
    items,
    total: total ?? items.length,
    page: params.page,
    limit: params.limit,
    error,
    categories,
  };
}

function normalizeCategory(value: unknown): CatalogCategory | null {
  if (!value || typeof value !== "object") return null;
  const item = value as Record<string, unknown>;
  const name = String(item.name ?? "").trim();
  const slug = String(item.slug ?? "").trim();
  if (!name || !slug) return null;
  return { id: String(item.id ?? item._id ?? slug), name, slug };
}

async function getAstrologerCategories(): Promise<CatalogCategory[]> {
  const { data } = await AxiosInstance.get(endPoints.userCategory.getActiveCategories);
  return unwrapList<unknown>(data)
    .items.map(normalizeCategory)
    .filter((item): item is CatalogCategory => item !== null);
}

export async function getAstrologers(params: PageParams): Promise<PageResult<Astrologer>> {
  try {
    const categories = await getAstrologerCategories();
    const selectedCategories = params.category
      ? categories.filter((category) => category.slug === params.category)
      : categories;
    if (!selectedCategories.length) return pageResult([], 0, params, undefined, categories);

    const perCategoryLimit = params.category
      ? params.limit
      : Math.max(1, Math.ceil(params.limit / selectedCategories.length));
    const responses = await Promise.all(
      selectedCategories.map(async (category) => {
        const { data } = await AxiosInstance.get(
          endPoints.userCategory.getCategoryWiseAstrologers(category.slug),
          {
            params: {
              page: params.page,
              limit: perCategoryLimit,
              search: params.search || undefined,
            },
          },
        );
        return { category, result: unwrapList<unknown>(data) };
      }),
    );
    const unique = new Map<string, Astrologer>();
    for (const { category, result } of responses) {
      for (const raw of result.items) {
        const astrologer = normalizeAstrologer(raw, category.name);
        unique.set(astrologer.id, astrologer);
      }
    }
    const items = Array.from(unique.values()).slice(0, params.limit);
    const total = responses.reduce(
      (sum, response) => sum + (response.result.total ?? response.result.items.length),
      0,
    );
    return pageResult(items, total, params, undefined, categories);
  } catch {
    return pageResult([], 0, params, "Astrologers could not be loaded. Please try again.");
  }
}

export async function getAstrologerById(id: string): Promise<Astrologer | null> {
  try {
    const categories = await getAstrologerCategories();
    const pageSize = 100;
    const matches = await Promise.all(
      categories.map(async (category) => {
        for (let page = 1; page <= 1000; page += 1) {
          const { data } = await AxiosInstance.get(
            endPoints.userCategory.getCategoryWiseAstrologers(category.slug),
            {
              params: { page, limit: pageSize },
            },
          );
          const result = unwrapList<unknown>(data);
          const match = result.items.find((value) => {
            if (!value || typeof value !== "object") return false;
            const record = value as Record<string, unknown>;
            return String(record.id ?? record._id ?? record.userId ?? "") === id;
          });
          if (match) return normalizeAstrologer(match, category.name);
          if (
            result.items.length < pageSize ||
            (result.total !== undefined && page * pageSize >= result.total)
          )
            break;
        }
        return null;
      }),
    );
    return matches.find((match): match is Astrologer => match !== null) ?? null;
  } catch {
    return null;
  }
}

export async function getGemstones(params: PageParams): Promise<PageResult<Gemstone>> {
  try {
    const { data } = await AxiosInstance.get(endPoints.userGemstone.getGemstones, {
      params: {
        page: params.page,
        limit: params.limit,
        search: params.search,
        category: params.category || undefined,
      },
    });
    const parsed = unwrapList<Gemstone>(data);
    return pageResult(parsed.items.map(normalizeGemstone), parsed.total, params);
  } catch (error: unknown) {
    const status = axios.isAxiosError(error) ? error.response?.status : undefined;
    return pageResult(
      [],
      0,
      params,
      status
        ? `Gemstone service returned HTTP ${status}. Please try again later.`
        : "Gemstones could not be loaded. Please try again.",
    );
  }
}
