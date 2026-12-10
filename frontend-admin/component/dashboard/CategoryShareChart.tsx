import type { DashboardCategoryMetric } from "@/features/typescript/dashboard.type";

const COLORS = ["#b99b5b", "#176178", "#a35c8c", "#7789aa", "#d5b778", "#53917e"];

export default function CategoryShareChart({ title, categories }: { title: string; categories: DashboardCategoryMetric[] }) {
  const total = categories.reduce((sum, item) => sum + item.count, 0);
  let start = 0;
  const slices = categories.map((item, index) => {
    const percent = total ? item.count / total * 100 : 100 / Math.max(categories.length, 1);
    const slice = `${COLORS[index % COLORS.length]} ${start}% ${start + percent}%`;
    start += percent;
    return slice;
  });
  const pie = total && slices.length ? `conic-gradient(${slices.join(",")})` : "#e2e8f0";

  return <article className="min-w-0 rounded-2xl border border-slate-100 bg-white p-4 shadow-[0_12px_35px_rgba(25,42,56,0.05)] sm:p-6 dark:border-slate-800 dark:bg-slate-900">
    <h2 className="font-semibold">{title}</h2>
    <p className="mt-1 text-sm text-slate-500">Distribution within this catalog</p>
    <div className="mt-7 flex flex-wrap items-center justify-center gap-8">
      <div className="grid h-48 w-48 shrink-0 place-items-center rounded-full" style={{ background: pie }}>
        <div className="grid h-28 w-28 place-items-center rounded-full bg-white text-center dark:bg-slate-900"><div><p className="text-2xl font-semibold">{total.toLocaleString()}</p><p className="text-xs text-slate-500">catalog items</p></div></div>
      </div>
      <ul className="w-full min-w-0 space-y-3 sm:w-auto">
        {categories.map((item, index) => <li key={item.id} className="flex min-w-0 items-center gap-2 text-sm">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
          <span className="min-w-0 flex-1 truncate">{item.name}</span>
          <span className="font-semibold">{item.count.toLocaleString()}</span>
        </li>)}
        {categories.length === 0 && <li className="py-4 text-sm text-slate-400">No categories available.</li>}
      </ul>
    </div>
  </article>;
}
