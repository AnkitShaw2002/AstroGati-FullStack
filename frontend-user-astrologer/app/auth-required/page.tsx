import Link from "next/link";
import { Suspense } from "react";

async function AuthRequiredContent({ searchParams }: PageProps<"/auth-required">) {
  const { from } = await searchParams;
  const destination = Array.isArray(from) ? from[0] : from;
  return (
    <main className="required-page">
      <div>
        <span className="eyebrow">Account required</span>
        <h1 className="listing-title">You must sign in to visit this page</h1>
        <p className="hero-copy">Sign in to AstroGati to view your kundali and account details.</p>
        <Link
          className="button-primary mt-6"
          href={`/?auth=signin&from=${encodeURIComponent(destination ?? "/kundali")}`}
        >
          Sign in to continue →
        </Link>
      </div>
    </main>
  );
}

export default function AuthRequiredPage(props: PageProps<"/auth-required">) {
  return (
    <Suspense
      fallback={
        <main className="required-page">
          <p>Loading sign-in options…</p>
        </main>
      }
    >
      <AuthRequiredContent {...props} />
    </Suspense>
  );
}
