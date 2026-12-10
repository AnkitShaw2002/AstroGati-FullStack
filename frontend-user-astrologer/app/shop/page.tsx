import { HydrationBoundary, QueryClient, dehydrate } from "@tanstack/react-query";
import { GemstonesBrowse } from "@/features/catalog/component/CatalogBrowse";
import { getGemstones } from "@/features/catalog/api/catalogApi";
import { connection } from "next/server";
import { Suspense } from "react";
import type { PageParams } from "@/features/typescript/catalog.type";

const initialParams: PageParams = { page: 1, limit: 8, search: "", category: "" };

async function GemstoneResults() {
  await connection();
  const queryClient = new QueryClient();
  const initialData = await getGemstones(initialParams);
  queryClient.setQueryData(["gemstones", initialParams], initialData);
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <GemstonesBrowse initialData={initialData} />
    </HydrationBoundary>
  );
}

export default function GemstoneShopPage() {
  return (
    <main className="listing-page">
      <div className="section-inner">
        <span className="eyebrow">AstroGati shop</span>
        <h1 className="listing-title">Gemstones for your journey</h1>
        <p className="hero-copy">
          Explore zodiac jewellery and thoughtfully selected spiritual essentials.
        </p>
        <Suspense
          fallback={
            <div
              className="skeleton mt-6"
              aria-label="Loading gemstones"
            />
          }
        >
          <GemstoneResults />
        </Suspense>
      </div>
    </main>
  );
}
