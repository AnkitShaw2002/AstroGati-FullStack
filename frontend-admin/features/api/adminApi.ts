import AxiosInstance from "@/services/axios/axiosInstance";
import { endPoints } from "@/services/endpoints/endpoints";
import type { AdminSection, Entity, PageResult } from "@/features/typescript/admin.type";

export const PAGE_SIZE = 20;

export function unwrapList<T extends Entity>(response: unknown, page = 1, limit = PAGE_SIZE): PageResult<T> {
  const root = (response && typeof response === "object" ? response : {}) as Record<string, unknown>;
  const data = (root.data && typeof root.data === "object" ? root.data : root) as Record<string, unknown>;
  const meta = (root.pagination ?? data.pagination ?? {}) as Record<string, unknown>;
  const list = Array.isArray(root) ? root : Array.isArray(root.data) ? root.data :
    ["items", "results", "astrologers", "gemstones", "categories"].map((key) => data[key]).find(Array.isArray);
  const items = (Array.isArray(list) ? list : []) as T[];
  const requestedPage = Number(data.page ?? meta.page ?? page);
  const requestedLimit = Number(data.limit ?? meta.limit ?? limit);
  const totalValue = data.total ?? data.totalCount ?? data.count ?? root.total ?? meta.total ?? meta.totalCount;
  const total = Number(totalValue ?? items.length);
  const hasServerPagination = totalValue !== undefined || data.pages !== undefined || data.totalPages !== undefined;
  const pageItems = hasServerPagination ? items : items.slice((requestedPage - 1) * requestedLimit, requestedPage * requestedLimit);
  return { items: pageItems as T[], total: Number.isFinite(total) ? total : items.length, page: requestedPage, limit: requestedLimit };
}

function buildGemstoneFormData(data: Record<string, unknown>) {
  const formData = new FormData();
  const fileFields = new Set(["imageFile", "galleryFiles", "image", "gallery"]);

  for (const [key, value] of Object.entries(data)) {
    if (fileFields.has(key)) continue;
    if (value === undefined || value === null) continue;
    if (key === "weight" && typeof value === "object" && !Array.isArray(value)) {
      for (const [weightKey, weightValue] of Object.entries(value)) {
        if (weightValue !== undefined && weightValue !== null && weightValue !== "") {
          formData.append(`weight[${weightKey}]`, String(weightValue));
        }
      }
      continue;
    }
    if (Array.isArray(value)) {
      for (const item of value) formData.append(`${key}[]`, String(item));
      continue;
    }
    formData.append(key, String(value));
  }

  if (data.imageFile instanceof File) formData.append("image", data.imageFile);
  const galleryFiles = data.galleryFiles;
  if (Array.isArray(galleryFiles)) {
    for (const file of galleryFiles) {
      if (file instanceof File) formData.append("gallery", file);
    }
  }

  return formData;
}

export const adminApi = {
  async list(section: AdminSection, page: number, limit = PAGE_SIZE, category?: string) {
    const url = section === "astrologers" ? endPoints.astrologer.getAstrologers : endPoints.adminGemstone.getAllGemstones;
    const response = await AxiosInstance.get(url, { params: { page, limit, ...(category ? { category } : {}) } });
    return unwrapList<Entity>(response.data, page, limit);
  },
  async save(section: AdminSection, id: string | undefined, data: Record<string, unknown>) {
    if (section === "astrologers") {
      return id ? AxiosInstance.put(endPoints.astrologer.updateAstrologer(id), data) : AxiosInstance.post(endPoints.astrologer.addAstrologer, data);
    }
    const formData = buildGemstoneFormData(data);
    // Leave Content-Type unset so the browser adds the multipart boundary required by Multer.
    return id
      ? AxiosInstance.put(endPoints.adminGemstone.updateGemstone(id), formData, { headers: { Accept: "application/json" } })
      : AxiosInstance.post(endPoints.adminGemstone.createGemstone, formData, { headers: { Accept: "application/json" } });
  },
  async remove(section: AdminSection, id: string) {
    const url = section === "astrologers" ? endPoints.astrologer.deleteAstrologer(id) : endPoints.adminGemstone.deleteGemstone(id);
    return AxiosInstance.delete(url);
  },
  async setGemstoneStatus(id: string, available: boolean) {
    return AxiosInstance.patch(endPoints.adminGemstone.updateGemstoneStatus(id), { status: available ? "active" : "inactive" });
  },
  async deleteGemstoneMainImage(id: string) {
    try {
      return await AxiosInstance.delete(endPoints.adminGemstone.deleteMainImage(id));
    } catch (error) {
      if ((error as { response?: { status?: number } }).response?.status !== 404) throw error;
      // The deployed backend has also exposed this action under the gemstone resource path.
      return AxiosInstance.delete(endPoints.adminGemstone.deleteMainImageByGemstone(id));
    }
  },
  async deleteGemstoneGalleryImage(id: string, imageId: string) {
    try {
      return await AxiosInstance.delete(endPoints.adminGemstone.deleteGalleryImage(id, imageId));
    } catch (error) {
      if ((error as { response?: { status?: number } }).response?.status !== 404) throw error;
      return AxiosInstance.delete(endPoints.adminGemstone.deleteGalleryImageByGemstone(id, imageId));
    }
  },
};

export async function getDistinctGemstoneCategories(): Promise<Entity[]> {
  const names = new Set<string>();
  for (let page = 1; page <= 100; page += 1) {
    const result = await adminApi.list("gemstones", page, 100);
    for (const gemstone of result.items) {
      const category = gemstone.category;
      const name = typeof category === "object" && category
        ? String(category.name ?? "")
        : String(category ?? "");
      if (name.trim()) names.add(name.trim());
    }
    if (!result.items.length || page * 100 >= result.total || result.items.length < 100) break;
  }
  return [...names].sort((a, b) => a.localeCompare(b)).map((name) => ({
    id: `gemstone-category-${name}`,
    name,
    description: "Category value used by gemstones",
    isActive: true,
    status: "in use",
  } satisfies Entity));
}

export async function getServerList<T extends Entity>(url: string, token: string, page = 1, limit = PAGE_SIZE) {
  const base = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
  try {
    const response = await fetch(`${base}${url}?page=${page}&limit=${limit}`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (!response.ok) return { items: [] as T[], total: 0, page, limit, error: `API request failed (${response.status})` };
    return unwrapList<T>(await response.json(), page, limit);
  } catch {
    return { items: [] as T[], total: 0, page, limit, error: "Could not connect to the API" };
  }
}

export async function getAllServerItems<T extends Entity>(url: string, token: string, limit = 100) {
  const all: T[] = [];
  let error: string | undefined;
  let total = 0;
  for (let page = 1; page <= 100; page += 1) {
    const result = await getServerList<T>(url, token, page, limit);
    error = result.error;
    total = result.total;
    if (error) break;
    all.push(...result.items);
    if (!result.items.length || all.length >= result.total || result.items.length < limit) break;
  }
  return { items: all, total, error };
}
