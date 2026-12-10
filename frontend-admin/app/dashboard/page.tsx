import { cookies } from "next/headers";
import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import DashboardView from "@/component/dashboard/DashboardView";
import { getAllServerItems } from "@/features/api/adminApi";
import { adminQueries } from "@/features/tanstack-query/adminQueries";
import type { Entity } from "@/features/typescript/admin.type";
import { endPoints } from "@/services/endpoints/endpoints";
import { Suspense } from "react";
import AdminLoading from "@/component/common/AdminLoading";

async function getCategories(token: string): Promise<Entity[]> {
  const result = await getAllServerItems<Entity>(endPoints.adminCategory.getCategories, token);
  return result.items;
}

export default function DashboardPage() {
  return <Suspense fallback={<AdminLoading />}><DashboardData /></Suspense>;
}

async function DashboardData() {
  const token = (await cookies()).get("token")?.value ?? "";
  const [astrologers, gemstones, categories] = await Promise.all([
    getAllServerItems<Entity>(endPoints.astrologer.getAstrologers, token),
    getAllServerItems<Entity>(endPoints.adminGemstone.getAllGemstones, token),
    getCategories(token),
  ]);
  const queryClient = new QueryClient();
  if (!astrologers.error) queryClient.setQueryData(adminQueries.list("astrologers", 1).queryKey, { items: astrologers.items.slice(0, 20), total: astrologers.total, page: 1, limit: 20 });
  if (!gemstones.error) queryClient.setQueryData(adminQueries.list("gemstones", 1).queryKey, { items: gemstones.items.slice(0, 20), total: gemstones.total, page: 1, limit: 20 });
  return <HydrationBoundary state={dehydrate(queryClient)}><DashboardView categories={categories} astrologers={astrologers.items} gemstones={gemstones.items} astrologerTotal={astrologers.total} gemstoneTotal={gemstones.total} hasLoadError={Boolean(astrologers.error || gemstones.error)} /></HydrationBoundary>;
}
