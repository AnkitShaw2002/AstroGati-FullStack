export default function AdminLoading({ label = "Loading admin workspace" }: { label?: string }) {
  return <div role="status" className="mx-auto max-w-[1500px] animate-pulse"><span className="sr-only">{label}</span><div className="mb-7 h-8 w-56 rounded-lg bg-slate-200 dark:bg-slate-800" /><div className="mb-7 grid gap-4 sm:grid-cols-3">{[1, 2, 3].map((item) => <div key={item} className="h-28 rounded-2xl bg-slate-100 dark:bg-slate-900" />)}</div><div className="h-96 rounded-2xl bg-slate-100 dark:bg-slate-900" /></div>;
}
