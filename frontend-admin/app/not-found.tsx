import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#f2f5f9] px-6 text-center text-slate-800 dark:bg-slate-950 dark:text-slate-100">
      <section className="max-w-lg rounded-3xl border border-[#e6dcc5] bg-white p-10 shadow-xl shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#ad8841]">404</p>
        <h1 className="mt-3 text-3xl font-semibold">Page not found</h1>
        <p className="mt-3 text-slate-500 dark:text-slate-400">The URL you entered does not match a page in AstroGati Admin.</p>
        <Link href="/dashboard" className="mt-7 inline-flex rounded-xl bg-[#ad8841] px-5 py-3 font-medium text-white hover:bg-[#967438]">Go to dashboard</Link>
      </section>
    </main>
  );
}
