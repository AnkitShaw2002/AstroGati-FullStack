import type { DashboardCategoryMetric } from "@/features/typescript/dashboard.type";

const COLORS = ["#b99b5b", "#176178", "#a35c8c", "#7789aa", "#d5b778", "#53917e"];

export default function CategoryComparisonChart({ title, categories }: { title: string; categories: DashboardCategoryMetric[] }) {
  const highest = Math.max(...categories.map((item) => item.count), 0);

  return <article className="min-w-0 rounded-2xl border border-slate-100 bg-white p-4 shadow-[0_12px_35px_rgba(25,42,56,0.05)] sm:p-6 dark:border-slate-800 dark:bg-slate-900">
    <h2 className="font-semibold">{title}</h2>
    <p className="mt-1 text-sm text-slate-500">Highest and lowest represented categories</p>
    {categories.length > 0 ? <div className="mt-7 space-y-4">
      {categories.map((item, index) => <div key={item.id} className="grid grid-cols-[minmax(0,1fr)_minmax(48px,1.4fr)_30px] items-center gap-3 text-sm">
        <span className="min-w-0 truncate text-slate-600 dark:text-slate-300" title={item.name}>{item.name}</span>
        <div className="h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-full rounded-full" style={{ width: `${highest ? item.count / highest * 100 : 0}%`, backgroundColor: COLORS[index % COLORS.length] }} /></div>
        <span className="text-right font-medium">{item.count.toLocaleString()}</span>
      </div>)}
    </div> : <p className="py-12 text-center text-sm text-slate-400">No categories available.</p>}
  </article>;
}
