import Link from "next/link";
import { notFound } from "next/navigation";
import { getGemstoneById } from "@/features/catalog/api/catalogApi";
import GemstoneDetailView from "@/features/catalog/component/GemstoneDetailView";
import { connection } from "next/server";
import { Suspense } from "react";

async function GemstoneDetails({ params }: PageProps<"/shop/[id]">) {
  const { id } = await params;
  await connection();
  const gemstone = await getGemstoneById(decodeURIComponent(id));
  if (!gemstone) notFound();
  return (
    <>
      <div className="mx-auto w-full max-w-7xl px-5 pt-5 sm:px-8">
        <Link
          className="back-link"
          href="/shop"
        >
          &larr; Back to gemstones
        </Link>
      </div>
      <GemstoneDetailView gemstone={gemstone} />
    </>
  );
}

export default function GemstoneDetailsPage(props: PageProps<"/shop/[id]">) {
  return (
    <Suspense
      fallback={
        <main className="listing-page">
          <div
            className="section-inner skeleton"
            aria-label="Loading gemstone details"
          />
        </main>
      }
    >
      <GemstoneDetails {...props} />
    </Suspense>
  );
}
