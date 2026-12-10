import Link from "next/link";
import { connection } from "next/server";
import AstrologerCard from "@/component/catalog/AstrologerCard";
import GemstoneCard from "@/component/catalog/GemstoneCard";
import { getAstrologers, getGemstones } from "@/features/catalog/api/catalogApi";

export default async function HomeCatalogSections() {
  await connection();
  const homeParams = { page: 1, limit: 4, search: "", category: "" };
  const [astrologerResult, gemstoneResult] = await Promise.all([
    getAstrologers(homeParams),
    getGemstones(homeParams),
  ]);

  return (
    <>
      <section
        className="content-section"
        aria-labelledby="astrologer-heading"
      >
        <div className="section-inner">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Personal guidance</span>
              <h2 id="astrologer-heading">Talk to an astrologer</h2>
            </div>
            <Link
              className="button-outline"
              href="/astrologers"
            >
              View all astrologers →
            </Link>
          </div>
          <p className="hero-copy mb-7">
            Explore astrologer profiles, areas of expertise, and consultation options.
          </p>
          <div className="cards-grid">
            {astrologerResult.items.length ? (
              astrologerResult.items.map((astrologer) => (
                <AstrologerCard
                  key={astrologer.id}
                  astrologer={astrologer}
                />
              ))
            ) : (
              <p className="empty-state">
                {astrologerResult.error ?? "No astrologers are available right now."}
              </p>
            )}
          </div>
        </div>
      </section>

      <section
        className="content-section bg-white/[0.025]"
        aria-labelledby="gemstone-heading"
      >
        <div className="section-inner">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Gemstone shop</span>
              <h2 id="gemstone-heading">Explore gemstones</h2>
            </div>
            <Link
              className="button-outline"
              href="/shop"
            >
              Shop all gemstones →
            </Link>
          </div>
          <div className="cards-grid">
            {gemstoneResult.items.length ? (
              gemstoneResult.items.map((gemstone) => (
                <GemstoneCard
                  key={gemstone.id}
                  gemstone={gemstone}
                />
              ))
            ) : (
              <p className="empty-state">
                {gemstoneResult.error ?? "No gemstones are available right now."}
              </p>
            )}
          </div>
          <Link
            className="view-all"
            href="/shop"
          >
            View all gemstones&nbsp; →
          </Link>
        </div>
      </section>
    </>
  );
}
