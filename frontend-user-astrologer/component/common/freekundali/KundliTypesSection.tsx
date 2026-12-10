import Link from "next/link";

export interface KundliTypeItem {
  label: string;
  href: string;
}

const KUNDLI_TYPE_LINKS: KundliTypeItem[] = [
  { label: "Kundli Matching", href: "/matchmaking" },
  { label: "Houses in Astrology", href: "/freekundli/house" },
  { label: "Ascendant in Astrology", href: "/freekundli/ascendant" },
  { label: "Kundali Mahadasha", href: "/freekundli/mahadasha" },
  { label: "Kundali Dosha", href: "/freekundli/dosha" },
  { label: "Sade Sati Calculator", href: "/shani-sade-sati-calculator" },
  { label: "Manglik Dosh Calculator", href: "/mangal-dosha-calculator" },
  { label: "Mahadasha Calculator", href: "/dasha-calculator" },
  {
    label: "Darakaraka Calculator",
    href: "/atmakaraka-and-darakaraka-calculator",
  },
];

interface KundliTypesSectionProps {
  items?: KundliTypeItem[];
  onSelectTool?: (href: string) => void;
}

export default function KundliTypesSection({
  items = KUNDLI_TYPE_LINKS,
  onSelectTool,
}: KundliTypesSectionProps) {
  return (
    <section
      id="kundli-types"
      aria-label="Kundli Types and Calculators"
      className="kundli-info-section kundli-types-section"
    >
      <div className="section-inner">
        <div className="kundli-types-panel">
          <div className="kundli-info-panel-heading">
            <span className="kundli-info-number">03</span>
            <div>
              <span className="kundli-info-kicker">Explore more</span>
              <h2>Kundli guides & calculators</h2>
              <p>Continue learning about the parts of your birth chart.</p>
            </div>
          </div>
          <div className="kundli-types-grid">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={
                  onSelectTool
                    ? () => {
                        onSelectTool(item.href);
                      }
                    : undefined
                }
                className="kundli-type-link"
              >
                <span>{item.label}</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
