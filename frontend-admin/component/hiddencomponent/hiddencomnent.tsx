"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import Sidebar from "@/component/layout/sidebar";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";

const ADMIN_ROUTES = new Set([
  "/dashboard",
  "/astrologers",
  "/gemstones",
  "/categories/astrologer",
]);

export default function ConditionalLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpenPath, setSidebarOpenPath] = useState<string | null>(null);
  const sidebarOpen = sidebarOpenPath === pathname;
  const hideLayout = !ADMIN_ROUTES.has(pathname);
  useEffect(() => {
    const root = document.documentElement;
    const preference = localStorage.getItem("theme") ?? localStorage.getItem("admin-theme");
    root.classList.toggle("dark", preference === "dark");
    localStorage.setItem("theme", preference === "dark" ? "dark" : "light");
    localStorage.removeItem("admin-theme");
    const syncThemePreference = () => localStorage.setItem("theme", root.classList.contains("dark") ? "dark" : "light");
    const observer = new MutationObserver(syncThemePreference);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!sidebarOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSidebarOpenPath(null);
    };
    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [sidebarOpen]);

  if (hideLayout) return <>{children}</>;
  const label = pathname.split("/").filter(Boolean).at(-1)?.replaceAll("-", " ") || "Dashboard";

  return <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100 md:flex">
    <Sidebar open={sidebarOpen} onClose={() => setSidebarOpenPath(null)} />
    <div className="min-w-0 flex-1 md:ml-[260px]">
      <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-slate-100 bg-[#f4f6f9]/95 px-3 backdrop-blur sm:px-5 md:px-7 dark:border-slate-800 dark:bg-slate-950/95">
        <button type="button" onClick={() => setSidebarOpenPath(pathname)} aria-label="Open navigation menu" aria-expanded={sidebarOpen} aria-controls="admin-sidebar" className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm md:hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"><Menu className="h-5 w-5" /></button>
        <div className="text-sm text-slate-500"><span className="text-slate-400">Home</span><span className="mx-2">›</span><span className="capitalize text-slate-900 dark:text-slate-100">{label}</span></div>
        <div className="flex items-center gap-3"><AnimatedThemeToggler variant="circle" aria-label="Toggle dark mode" className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 hover:text-[#ad8841] [&_svg]:h-4 [&_svg]:w-4 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200" /><div className="grid h-9 w-9 place-items-center rounded-full bg-[#e6e9ec] text-sm font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-200">A</div></div>
      </header>
      <main className="min-h-[calc(100vh-4rem)] min-w-0 px-4 py-5 sm:px-6 sm:py-7 lg:px-7">{children}</main>
    </div>
  </div>;
}
