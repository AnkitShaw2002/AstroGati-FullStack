import { HydrationBoundary, QueryClient, dehydrate } from "@tanstack/react-query";
import { AstrologersBrowse } from "@/features/catalog/component/CatalogBrowse";
import { getAstrologers } from "@/features/catalog/api/catalogApi";
import { connection } from "next/server";
import { Suspense } from "react";
import type { PageParams } from "@/features/typescript/catalog.type";

const initialParams: PageParams = { page: 1, limit: 8, search: "", category: "" };

async function AstrologerResults() {
  await connection();
  const queryClient = new QueryClient();
  const initialData = await getAstrologers(initialParams);
  queryClient.setQueryData(["astrologers", initialParams], initialData);
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <AstrologersBrowse initialData={initialData} />
    </HydrationBoundary>
  );
}

export default function AstrologersPage() {
  return (
    <main className="listing-page">
      <div className="section-inner">
        <span className="eyebrow">Verified guidance</span>
        <h1 className="listing-title">Find your astrologer</h1>
        <p className="hero-copy">
          Connect with experienced astrologers for thoughtful guidance on your journey.
        </p>
        <Suspense
          fallback={
            <div
              className="skeleton mt-6"
              aria-label="Loading astrologers"
            />
          }
        >
          <AstrologerResults />
        </Suspense>
      </div>
    </main>
  );
}
