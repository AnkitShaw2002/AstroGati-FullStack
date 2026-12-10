"use client";

import { useCallback, useState } from "react";
import { Gem } from "lucide-react";
import CatalogManager from "@/component/catalog/CatalogManager";
import PageHeading from "@/component/common/PageHeading";
import type { Entity } from "@/features/typescript/admin.type";

type GemstoneCategory = Entity & { count: number };

export default function GemstoneExplorer({ categories, initialItems, total }: { categories: GemstoneCategory[]; initialItems: Entity[]; total: number }) {
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>();
  const [categoryList, setCategoryList] = useState(categories);
  const [gemstoneTotal, setGemstoneTotal] = useState(total);
  const handleGemstoneCreated = useCallback((categoryName: string) => {
    const name = categoryName.trim();
    if (!name) return;

    setGemstoneTotal((current) => current + 1);
    setCategoryList((current) => {
      const existing = current.find((category) => String(category.name).toLowerCase() === name.toLowerCase());
      if (existing) {
        return current.map((category) => category === existing ? { ...category, count: category.count + 1 } : category);
      }
      return [...current, { id: `gemstone-category-${name}`, name, count: 1 }].sort((a, b) => String(a.name).localeCompare(String(b.name)));
    });
  }, []);

  return <div className="mx-auto max-w-[1700px]">
    <PageHeading title="Gemstones" description="Choose a category on the left to filter the gemstone catalog." />
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <aside aria-labelledby="gemstone-categories-title" className="rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_12px_35px_rgba(25,42,56,0.05)] dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex items-center justify-between gap-3"><div><h2 id="gemstone-categories-title" className="text-lg font-semibold">Categories</h2><p className="mt-1 text-sm text-slate-500">Filter gemstones by category.</p></div><span className="shrink-0 text-xs text-slate-400">{categoryList.length}</span></div>
        <div className="space-y-2">
          <button aria-pressed={!selectedCategory} onClick={() => setSelectedCategory(undefined)} className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition ${!selectedCategory ? "border-[#cbb574] bg-[#faf6ea] text-[#755d2c] dark:border-[#8c7540] dark:bg-slate-800 dark:text-[#e0c57e]" : "border-transparent text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800"}`}><span className="flex items-center gap-3"><Gem className="h-4 w-4" /><span className="font-medium">All gemstones</span></span><span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold dark:bg-slate-950">{gemstoneTotal.toLocaleString()}</span></button>
          {categoryList.map((category) => {
            const name = String(category.name);
            const active = selectedCategory === name;
            return <button key={String(category.id ?? name)} aria-pressed={active} onClick={() => setSelectedCategory(name)} className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition ${active ? "border-[#cbb574] bg-[#faf6ea] text-[#755d2c] dark:border-[#8c7540] dark:bg-slate-800 dark:text-[#e0c57e]" : "border-transparent text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800"}`}><span className="flex min-w-0 items-center gap-3"><Gem className="h-4 w-4 shrink-0 text-[#ad8841]" /><span className="truncate font-medium">{name}</span></span><span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold dark:bg-slate-950">{category.count.toLocaleString()}</span></button>;
          })}
          {categoryList.length === 0 && <p className="rounded-xl border border-dashed border-slate-200 p-4 text-sm text-slate-500 dark:border-slate-700">No gemstone categories are present yet.</p>}
        </div>
      </aside>
      <section aria-label="Gemstone catalog" className="min-w-0">
        <CatalogManager key={selectedCategory ?? "all-gemstones"} section="gemstones" initialItems={selectedCategory ? [] : initialItems} initialTotal={selectedCategory ? undefined : gemstoneTotal} categoryFilter={selectedCategory} onGemstoneCreated={handleGemstoneCreated} />
      </section>
    </div>
  </div>;
}
