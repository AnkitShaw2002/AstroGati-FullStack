import { cookies } from "next/headers";
import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import CatalogManager from "@/component/catalog/CatalogManager";
import { getServerList } from "@/features/api/adminApi";
import { adminQueries } from "@/features/tanstack-query/adminQueries";
import type { Entity } from "@/features/typescript/admin.type";
import { endPoints } from "@/services/endpoints/endpoints";
import { Suspense } from "react";
import AdminLoading from "@/component/common/AdminLoading";

export default function AstrologersPage() {
  return <Suspense fallback={<AdminLoading label="Loading astrologers" />}><AstrologersData /></Suspense>;
}

async function AstrologersData() {
  const token = (await cookies()).get("token")?.value ?? "";

  const initial = await getServerList<Entity>(endPoints.astrologer.getAstrologers, token);

  const queryClient = new QueryClient();

  if (!initial.error) queryClient.setQueryData(adminQueries.list("astrologers", 1).queryKey, initial);
  return <HydrationBoundary state={dehydrate(queryClient)}>
    <CatalogManager section="astrologers" initialItems={initial.items} initialTotal={initial.total} />
  </HydrationBoundary>;
}
