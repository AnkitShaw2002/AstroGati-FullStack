"use client";

import Link from "next/link";
import GemstoneCard from "@/component/catalog/GemstoneCard";
import { useGemstonesQuery } from "@/features/catalog/hooks/useCatalogQuery";

export default function ProductsSection() {
  const { data, isFetching, refetch } = useGemstonesQuery({
    page: 1,
    limit: 6,
    search: "",
    category: "",
  });

  return (
    <section
      aria-labelledby="products-heading"
      className="content-section"
    >
      <div className="section-inner">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Gemstone shop</span>
            <h2 id="products-heading">Explore gemstones</h2>
          </div>
          <Link
            className="button-outline"
            href="/shop"
          >
            Shop all gemstones →
          </Link>
        </div>
        <div
          className="cards-grid"
          aria-busy={isFetching}
        >
          {isFetching ? (
            Array.from({ length: 4 }, (_, index) => (
              <div
                className="skeleton"
                key={index}
              />
            ))
          ) : data?.error ? (
            <p className="empty-state">
              {data.error}{" "}
              <button
                className="ml-2 underline"
                type="button"
                onClick={() => void refetch()}
              >
                Retry
              </button>
            </p>
          ) : data?.items.length ? (
            data.items.map((gemstone) => (
              <GemstoneCard
                key={gemstone.id}
                gemstone={gemstone}
              />
            ))
          ) : (
            <p className="empty-state">No gemstones are available right now.</p>
          )}
        </div>
      </div>
    </section>
  );
}
