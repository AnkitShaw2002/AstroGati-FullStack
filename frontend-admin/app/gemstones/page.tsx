import { Suspense } from "react";
import { cookies } from "next/headers";
import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import AdminLoading from "@/component/common/AdminLoading";
import GemstoneExplorer from "@/component/catalog/GemstoneExplorer";
import { getAllServerItems } from "@/features/api/adminApi";
import { adminQueries } from "@/features/tanstack-query/adminQueries";
import type { Entity } from "@/features/typescript/admin.type";
import { endPoints } from "@/services/endpoints/endpoints";

export default function GemstonesPage() {
  return <Suspense fallback={<AdminLoading label="Loading gemstone categories" />}><GemstoneData /></Suspense>;
}

async function GemstoneData() {
  const token = (await cookies()).get("token")?.value ?? "";
  const result = await getAllServerItems<Entity>(endPoints.adminGemstone.getAllGemstones, token);
  const counts = new Map<string, number>();
  for (const gemstone of result.items) {
    const categoryValue = gemstone.category;
    const category = typeof categoryValue === "object" && categoryValue
      ? String(categoryValue.name ?? "").trim()
      : String(categoryValue ?? "").trim();
    if (category) counts.set(category, (counts.get(category) ?? 0) + 1);
  }
  const categories = [...counts.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([name, count]) => ({ id: `gemstone-category-${name}`, name, count }));

  const queryClient = new QueryClient();
  if (!result.error) {
    queryClient.setQueryData(adminQueries.list("gemstones", 1).queryKey, {
      items: result.items.slice(0, 20), total: result.total, page: 1, limit: 20,
    });
  }

  return <HydrationBoundary state={dehydrate(queryClient)}><GemstoneExplorer categories={categories} initialItems={result.items.slice(0, 20)} total={result.total} /></HydrationBoundary>;
}
