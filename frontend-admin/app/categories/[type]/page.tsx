import CategoryManager from "@/component/categories/CategoryManager";
import { Suspense } from "react";
import AdminLoading from "@/component/common/AdminLoading";
import { notFound, redirect } from "next/navigation";

export default function CategoryPage({ params }: { params: Promise<{ type: string }> }) {
  return <Suspense fallback={<AdminLoading label="Loading categories" />}><CategoryContent params={params} /></Suspense>;
}

async function CategoryContent({ params }: { params: Promise<{ type: string }> }) {
  const { type } = await params;
  if (type === "gemstone") redirect("/gemstones");
  if (type !== "astrologer") notFound();
  return <CategoryManager />;
}
