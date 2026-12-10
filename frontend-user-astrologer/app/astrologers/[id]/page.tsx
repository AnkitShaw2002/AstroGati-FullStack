import { notFound } from "next/navigation";
import { Suspense } from "react";
import { connection } from "next/server";
import { getAstrologerById } from "@/features/catalog/api/catalogApi";
import AstrologerDetailView from "@/features/catalog/component/AstrologerDetailView";

type AstrologerRouteProps = { params: Promise<{ id: string }> };

async function AstrologerDetails({ params }: AstrologerRouteProps) {
  const { id } = await params;
  await connection();
  const astrologer = await getAstrologerById(decodeURIComponent(id));
  if (!astrologer) notFound();
  return <AstrologerDetailView astrologer={astrologer} />;
}

export default function AstrologerDetailsPage(props: AstrologerRouteProps) {
  return (
    <Suspense
      fallback={
        <main className="listing-page">
          <div
            className="section-inner skeleton"
            aria-label="Loading astrologer profile"
          />
        </main>
      }
    >
      <AstrologerDetails {...props} />
    </Suspense>
  );
}
