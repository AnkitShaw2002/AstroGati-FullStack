import type { ReactNode } from "react";

export default function PageHeading({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#ad8841]">AstroGati Admin</p><h1 className="text-2xl font-semibold capitalize tracking-tight text-slate-900 dark:text-white">{title}</h1>{description && <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{description}</p>}</div>{action}</div>;
}
