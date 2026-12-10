import { queryOptions } from "@tanstack/react-query";
import { adminApi, PAGE_SIZE } from "@/features/api/adminApi";
import type { AdminSection } from "@/features/typescript/admin.type";

export const adminQueries = {
  list: (section: AdminSection, page: number, category?: string) => queryOptions({
    queryKey: ["admin", section, page, PAGE_SIZE, category ?? null],
    queryFn: () => adminApi.list(section, page, PAGE_SIZE, category),
    staleTime: 30_000,
    placeholderData: (previous) => previous,
  }),
};
