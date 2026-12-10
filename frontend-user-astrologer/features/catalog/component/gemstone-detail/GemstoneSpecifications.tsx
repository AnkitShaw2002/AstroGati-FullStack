import type { Gemstone } from "@/features/typescript/catalog.type";
import GemstoneText from "@/features/catalog/component/gemstone-detail/GemstoneText";

interface GemstoneSpecificationsProps {
  gemstone: Gemstone;
}

interface Specification {
  label: string;
  value: string;
  className?: string;
}

function getSpecificationWidth(value: string, preferWide = false) {
  if (value.length > 480) return "full";
  if (preferWide || value.length > 170) return "wide";
  return undefined;
}

function getSpecifications(gemstone: Gemstone): Specification[] {
  const weight = [gemstone.weight?.value, gemstone.weight?.unit].filter(Boolean).join(" ");
  const metal = gemstone.metal?.join(" \u00b7 ") ?? "";
  const suitableFor = gemstone.suitableFor?.join("; ") ?? "";

  return [
    { label: "Weight", value: weight, className: getSpecificationWidth(weight) },
    { label: "Metal", value: metal, className: getSpecificationWidth(metal) },
    {
      label: "Suitable for",
      value: suitableFor,
      className: getSpecificationWidth(suitableFor, true),
    },
    { label: "Wearing finger", value: gemstone.wearingFinger ?? "" },
    { label: "Suggested day", value: gemstone.wearingDay ?? "" },
  ].filter((specification) => specification.value.trim());
}

export default function GemstoneSpecifications({ gemstone }: GemstoneSpecificationsProps) {
  const specifications = getSpecifications(gemstone);

  if (!specifications.length) return null;

  return (
    <section
      className="gemstone-specifications"
      aria-labelledby="gemstone-specifications-title"
    >
      <div className="gemstone-section-heading">
        <span className="eyebrow">Product details</span>
        <h2 id="gemstone-specifications-title">Stone &amp; wearing information</h2>
        <p>Traditional guidance and product information provided for this gemstone.</p>
      </div>

      <dl className="gemstone-attributes">
        {specifications.map((specification) => (
          <div
            className={specification.className ?? ""}
            key={specification.label}
          >
            <dt>{specification.label}</dt>
            <dd>
              <GemstoneText text={specification.value} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
