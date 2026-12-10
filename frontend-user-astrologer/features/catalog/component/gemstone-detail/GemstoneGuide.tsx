import type { Gemstone } from "@/features/typescript/catalog.type";
import GemstoneText from "@/features/catalog/component/gemstone-detail/GemstoneText";

interface GemstoneGuideProps {
  gemstone: Gemstone;
}

export default function GemstoneGuide({ gemstone }: GemstoneGuideProps) {
  const benefits = gemstone.benefits?.filter((benefit) => benefit.trim()) ?? [];
  const mantra = gemstone.wearingMantra?.trim();

  if (!benefits.length && !mantra) return null;

  return (
    <section
      className="gemstone-extra-info"
      aria-labelledby="gemstone-guide-title"
    >
      <div className="gemstone-section-heading">
        <span className="eyebrow">Gemstone guide</span>
        <h2 id="gemstone-guide-title">More about {gemstone.name}</h2>
        <p>Traditional and cultural associations shared for general information.</p>
      </div>

      {benefits.length > 0 && (
        <div className="gemstone-guide-grid">
          {benefits.map((benefit, index) => (
            <article
              className="gemstone-guide-item"
              key={`${index}-${benefit.slice(0, 24)}`}
            >
              <span
                className="gemstone-guide-marker"
                aria-hidden="true"
              >
                &#10022;
              </span>
              <GemstoneText text={benefit} />
            </article>
          ))}
        </div>
      )}

      {mantra && (
        <div className="gemstone-mantra">
          <span>Wearing mantra</span>
          <GemstoneText text={mantra} />
        </div>
      )}
    </section>
  );
}
