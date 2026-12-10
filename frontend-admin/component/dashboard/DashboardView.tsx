"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Gem, Shapes, UsersRound } from "lucide-react";
import PageHeading from "@/component/common/PageHeading";
import DashboardCharts from "@/component/dashboard/DashboardCharts";
import { SkeletonCard } from "@/component/common/skeleton";
import { AnimatedCircularProgressBar } from "@/components/ui/animated-circular-progress-bar";
import { adminQueries } from "@/features/tanstack-query/adminQueries";
import type { Entity } from "@/features/typescript/admin.type";
import type { DashboardCategoryMetric } from "@/features/typescript/dashboard.type";

export default function DashboardView({ categories, astrologers: allAstrologers, gemstones: allGemstones, astrologerTotal, gemstoneTotal, hasLoadError }: { categories: Entity[]; astrologers: Entity[]; gemstones: Entity[]; astrologerTotal: number; gemstoneTotal: number; hasLoadError: boolean }) {
  const astrologers = useQuery(adminQueries.list("astrologers", 1));
  const gemstones = useQuery(adminQueries.list("gemstones", 1));
  const gemstoneCategoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const gemstone of allGemstones) {
      const value = gemstone.category;
      const name = (typeof value === "object" && value ? String(value.name ?? "") : String(value ?? "")).trim();
      if (name) counts.set(name, (counts.get(name) ?? 0) + 1);
    }
    return [...counts.entries()].sort(([a], [b]) => a.localeCompare(b));
  }, [allGemstones]);
  const categoryMetrics = useMemo<DashboardCategoryMetric[]>(() => {
    const astrologerMetrics = categories.map((category) => {
      const id = String(category._id ?? category.id ?? "");
      const name = String(category.name ?? category.title ?? "Category");
      const count = allAstrologers.filter((astrologer) => {
        const value = astrologer.category;
        const valueId = typeof value === "object" && value ? String(value._id ?? "") : String(value ?? astrologer.categoryId ?? "");
        const valueName = typeof value === "object" && value ? String(value.name ?? "") : "";
        return (id && valueId === id) || valueName.toLowerCase() === name.toLowerCase();
      }).length;
      return { id: `astrologer:${id || name}`, name, count, type: "Astrologer" as const };
    });
    const gemstoneMetrics = gemstoneCategoryCounts.map(([name, count]) => ({ id: `gemstone:${name}`, name, count, type: "Gemstone" as const }));
    return [...astrologerMetrics, ...gemstoneMetrics];
  }, [allAstrologers, categories, gemstoneCategoryCounts]);
  const cards = [
    { label: "Astrologers", value: astrologers.data?.total ?? astrologerTotal, href: "/astrologers", icon: UsersRound },
    { label: "Gemstones", value: gemstones.data?.total ?? gemstoneTotal, href: "/gemstones", icon: Gem },
    { label: "Astrologer categories", value: categories.length, href: "/categories/astrologer", icon: Shapes },
    { label: "Gemstone categories", value: gemstoneCategoryCounts.length, href: "/gemstones", icon: Gem },
    { label: "Categories", value: categories.length + gemstoneCategoryCounts.length, href: "/categories/astrologer", icon: Shapes },
  ];
  const totalCategories = categories.length + gemstoneCategoryCounts.length;
  return <div className="mx-auto max-w-[1500px]"><PageHeading title="Dashboard" description="An overview of your astrologer and gemstone catalog." />
    <div className="mb-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">{cards.map(({ label, value, href, icon: Icon }) => <Link href={href} key={label} className="group flex min-w-0 items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-[0_12px_35px_rgba(25,42,56,0.05)] transition hover:-translate-y-0.5 sm:p-5 dark:border-slate-800 dark:bg-slate-900">{value === undefined ? <SkeletonCard className="w-full border-0 p-0 shadow-none" /> : <><div className="min-w-0"><p className="text-sm font-medium text-slate-500">Total {label}</p><p className="mt-2 text-3xl font-semibold tracking-tight">{value.toLocaleString()}</p></div>{label === "Astrologer categories" || label === "Gemstone categories" ? <span aria-hidden="true" title="Share of all astrologer and gemstone categories"><AnimatedCircularProgressBar value={totalCategories ? value / totalCategories * 100 : 0} max={100} gaugePrimaryColor={label === "Gemstone categories" ? "#176178" : "#b99b5b"} gaugeSecondaryColor="rgba(148, 163, 184, .22)" className="size-14 shrink-0 text-xs sm:size-16" /></span> : <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#d7c184] to-[#9a7a39] text-white shadow-lg shadow-[#ad8841]/20 sm:h-14 sm:w-14"><Icon className="h-6 w-6" /></span>}</>}</Link>)}</div>
    {hasLoadError || astrologers.isError || gemstones.isError ? <div role="status" className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">Some catalog data could not be loaded. Check the API connection and refresh the page.</div> : null}
    <DashboardCharts categories={categoryMetrics} />
  </div>;
}
