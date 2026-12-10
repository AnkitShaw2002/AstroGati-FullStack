"use client";

import { useMemo, useState } from "react";
import ReactPaginate from "react-paginate";
import type { Astrologer, Gemstone } from "@/features/typescript/catalog.type";
import { useAstrologersQuery, useGemstonesQuery } from "@/features/catalog/hooks/useCatalogQuery";
import AstrologerCard from "@/component/catalog/AstrologerCard";
import GemstoneCard from "@/component/catalog/GemstoneCard";

const PAGE_SIZE = 8;
export function AstrologersBrowse({
  initialData,
}: {
  initialData: {
    items: Astrologer[];
    total: number;
    page: number;
    limit: number;
    error?: string;
    categories?: { id: string; name: string; slug: string }[];
  };
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState(0);
  const params = useMemo(
    () => ({
      page: page + 1,
      limit: PAGE_SIZE,
      search,
      category: category === "All" ? "" : category,
    }),
    [page, search, category],
  );
  const { data, isFetching, refetch } = useAstrologersQuery(params);
  const items = data?.items ?? initialData.items;
  const total = data?.total ?? initialData.total;
  const categories = useMemo(
    () => data?.categories ?? initialData.categories ?? [],
    [data?.categories, initialData.categories],
  );
  return (
    <>
      <div className="listing-tools">
        <input
          aria-label="Search astrologers"
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setPage(0);
          }}
          placeholder="Search name or specialty"
        />
        <select
          aria-label="Filter astrologers"
          value={category}
          onChange={(event) => {
            setCategory(event.target.value);
            setPage(0);
          }}
        >
          <option value="All">All categories</option>
          {categories.map((value) => (
            <option
              key={value.id}
              value={value.slug}
            >
              {value.name}
            </option>
          ))}
        </select>
        <span className="card-meta self-center">
          {isFetching ? "Updating…" : `${total} astrologers`}
        </span>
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
        ) : items.length ? (
          items.map((item) => (
            <AstrologerCard
              key={item.id}
              astrologer={item}
            />
          ))
        ) : (
          <p className="empty-state">No astrologers match your search.</p>
        )}
      </div>
      {items.length > 0 && total > PAGE_SIZE && (
        <ReactPaginate
          previousLabel="Previous"
          nextLabel="Next"
          breakLabel="..."
          pageCount={Math.ceil(total / PAGE_SIZE)}
          forcePage={page}
          onPageChange={({ selected }) => setPage(selected)}
          containerClassName="pagination"
          activeClassName="selected"
          disabledClassName="disabled"
        />
      )}
    </>
  );
}

export function GemstonesBrowse({
  initialData,
}: {
  initialData: { items: Gemstone[]; total: number; page: number; limit: number };
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState(0);
  const params = useMemo(
    () => ({
      page: page + 1,
      limit: PAGE_SIZE,
      search,
      category: category === "All" ? "" : category,
    }),
    [page, search, category],
  );
  const { data, isFetching, refetch } = useGemstonesQuery(params);
  const items = data?.items ?? initialData.items;
  const total = data?.total ?? initialData.total;
  const categories = useMemo(
    () => Array.from(new Set(items.map((item) => item.category).filter(Boolean))).sort(),
    [items],
  );
  return (
    <>
      <div className="chip-row">
        <button
          type="button"
          className={`chip ${category === "All" ? "!border-amber-300 !text-amber-200" : ""}`}
          onClick={() => {
            setCategory("All");
            setPage(0);
          }}
        >
          All
        </button>
        {categories.map((item) => (
          <button
            type="button"
            className={`chip ${category === item ? "!border-amber-300 !text-amber-200" : ""}`}
            key={item}
            onClick={() => {
              setCategory(item);
              setPage(0);
            }}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="listing-tools">
        <input
          aria-label="Search gemstones"
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setPage(0);
          }}
          placeholder="Search gemstones and jewellery"
        />
        <select
          aria-label="Filter gemstone category"
          value={category}
          onChange={(event) => {
            setCategory(event.target.value);
            setPage(0);
          }}
        >
          <option value="All">All categories</option>
          {categories.map((value) => (
            <option key={value}>{value}</option>
          ))}
        </select>
        <span className="card-meta self-center">
          {isFetching ? "Updating…" : `${total} products`}
        </span>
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
        ) : items.length ? (
          items.map((item) => (
            <GemstoneCard
              key={item.id}
              gemstone={item}
            />
          ))
        ) : (
          <p className="empty-state">No products match your search.</p>
        )}
      </div>
      {items.length > 0 && total > PAGE_SIZE && (
        <ReactPaginate
          previousLabel="Previous"
          nextLabel="Next"
          breakLabel="..."
          pageCount={Math.ceil(total / PAGE_SIZE)}
          forcePage={page}
          onPageChange={({ selected }) => setPage(selected)}
          containerClassName="pagination"
          activeClassName="selected"
          disabledClassName="disabled"
        />
      )}
    </>
  );
}
