"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function AccessDeniedContent() {
  const params = useSearchParams();
  const reason = params.get("reason");
  const message = reason === "admin"
    ? "An administrator account is required to visit this URL."
    : "You must have a valid login token to visit this URL.";

  return (
    <main className="grid min-h-screen place-items-center bg-[#f2f5f9] px-6 text-center text-slate-800">
      <section className="max-w-lg rounded-3xl border border-[#e6dcc5] bg-white p-10 shadow-xl shadow-slate-900/5">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#f5eedf] text-2xl text-[#aa8845]">!</div>
        <h1 className="mt-5 text-2xl font-semibold">Access restricted</h1>
        <p className="mt-3 text-slate-500">{message}</p>
        <Link href="/" className="mt-7 inline-flex rounded-xl bg-[#ad8841] px-5 py-3 font-medium text-white hover:bg-[#967438]">Return to admin login</Link>
      </section>
    </main>
  );
}

export default function AccessDeniedPage() {
  return <Suspense><AccessDeniedContent /></Suspense>;
}
