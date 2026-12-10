"use client";

import { useMemo } from "react";
import CategoryComparisonChart from "@/component/dashboard/CategoryComparisonChart";
import CategoryShareChart from "@/component/dashboard/CategoryShareChart";
import type { DashboardCategoryMetric } from "@/features/typescript/dashboard.type";

export default function DashboardCharts({ categories }: { categories: DashboardCategoryMetric[] }) {
  const astrologerCategories = useMemo(() => categories.filter((category) => category.type === "Astrologer").sort((a, b) => b.count - a.count), [categories]);
  const gemstoneCategories = useMemo(() => categories.filter((category) => category.type === "Gemstone").sort((a, b) => b.count - a.count), [categories]);

  return <section className="grid min-w-0 gap-5 xl:grid-cols-2">
    <CategoryShareChart title="Astrologer category share" categories={astrologerCategories} />
    <CategoryShareChart title="Gemstone category share" categories={gemstoneCategories} />
    <CategoryComparisonChart title="Astrologer category comparison" categories={astrologerCategories} />
    <CategoryComparisonChart title="Gemstone category comparison" categories={gemstoneCategories} />
  </section>;
}
