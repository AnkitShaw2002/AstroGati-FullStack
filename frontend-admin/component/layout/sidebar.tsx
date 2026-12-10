"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { deleteCookie } from "cookies-next";
import { clearSession } from "@/features/redux-toolkit/slice/authSlice";
import type { AppDispatch } from "@/features/redux-toolkit/store/store";
import { Gem, LayoutDashboard, LogOut, Shapes, Sparkles, UsersRound, X } from "lucide-react";

const navigation = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Astrologer Categories", href: "/categories/astrologer", icon: Shapes },
  { label: "Astrologers", href: "/astrologers", icon: UsersRound },
  { label: "Gemstones", href: "/gemstones", icon: Gem },
];

export default function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const logout = () => {
    dispatch(clearSession());
    for (const name of ["token", "refresh-token", "role", "user"]) deleteCookie(name, { path: "/" });
    onClose();
    router.replace("/");
  };

  return (
    <>
      {open && <button type="button" aria-label="Close navigation menu" onClick={onClose} className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-[1px] md:hidden" />}
      <aside id="admin-sidebar" aria-label="Admin navigation" className={`fixed inset-y-0 left-0 z-50 flex w-[min(84vw,280px)] flex-col border-r border-slate-200 bg-[#f0f4f8] px-4 py-5 shadow-xl transition-transform duration-200 md:w-[260px] md:translate-x-0 md:shadow-none dark:border-slate-800 dark:bg-slate-950 ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}>
        <div className="mb-8 flex items-center justify-between gap-2 px-3">
          <Link href="/dashboard" onClick={onClose} className="flex min-w-0 items-center gap-3">
            <Image src="/icon.png" alt="" aria-hidden="true" width={42} height={38} className="h-10 w-10 shrink-0 object-contain" />
            <span className="truncate font-serif text-xl font-semibold text-slate-700 dark:text-slate-100">AstroGati</span>
          </Link>
          <button type="button" onClick={onClose} aria-label="Close navigation menu" className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-slate-500 hover:bg-white md:hidden dark:text-slate-300 dark:hover:bg-slate-800"><X className="h-5 w-5" /></button>
        </div>
        <nav className="flex-1 space-y-2 overflow-y-auto">
          {navigation.map(({ label, href, icon: Icon }) => {
            const active = pathname === href || (label === "Astrologer Categories" && pathname.startsWith("/categories"));
            return <Link key={href} href={href} onClick={onClose} className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${active ? "bg-white text-[#887039] shadow-[0_8px_24px_rgba(32,50,65,0.08)] dark:bg-slate-800 dark:text-[#e0c57e]" : "text-slate-600 hover:bg-white/70 dark:text-slate-300 dark:hover:bg-slate-900"}`}>
              <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${active ? "bg-[#b89a58] text-white" : "bg-white text-slate-600 shadow-sm dark:bg-slate-800 dark:text-slate-200"}`}><Icon className="h-4 w-4" /></span>
              <span>{label}</span>
            </Link>;
          })}
        </nav>
        <div className="mt-4 border-t border-slate-200 pt-4 dark:border-slate-800">
          <p className="mb-3 px-3 text-xs text-slate-400"><Sparkles className="mr-1 inline h-3.5 w-3.5" />Administrator workspace</p>
          <button onClick={logout} className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-500 hover:bg-white hover:text-red-600 dark:text-slate-300 dark:hover:bg-slate-900"><LogOut className="ml-2 h-4 w-4" /><span>Sign out</span></button>
        </div>
      </aside>
    </>
  );
}
