import React from "react";
import Link from "next/link";

interface FreeToolCardItem {
  title: string;
  subtitle: string;
  href: string;
  icon: "matching" | "horoscope" | "panchang";
}

const FREE_TOOL_CARDS: FreeToolCardItem[] = [
  {
    title: "Kundli Matching",
    subtitle: "Guna Milan out of 36",
    href: "/matchmaking",
    icon: "matching",
  },
  {
    title: "Daily Horoscope",
    subtitle: "Today for all 12 raashis",
    href: "/horoscope/daily-horoscope",
    icon: "horoscope",
  },
  {
    title: "Panchang",
    subtitle: "Tithi, nakshatra & muhurat",
    href: "/panchang/today-panchang",
    icon: "panchang",
  },
];

function ToolIcon({ icon }: { icon: FreeToolCardItem["icon"] }) {
  if (icon === "matching") {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle
          cx="9"
          cy="14"
          r="5"
        />
        <circle
          cx="15"
          cy="14"
          r="5"
        />
        <path d="M9 4l1.5 2.5M15 4l-1.5 2.5" />
      </svg>
    );
  }

  if (icon === "horoscope") {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle
          cx="12"
          cy="12"
          r="4"
        />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    );
  }

  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z" />
    </svg>
  );
}

export default function OtherFreeToolsSection() {
  return (
    <section
      aria-label="Other free tools"
      className="kundli-info-section kundli-tools-section"
    >
      <div className="section-inner">
        <div className="kundli-info-panel">
          <div className="kundli-info-panel-heading">
            <span className="kundli-info-number">04</span>
            <div>
              <span className="kundli-info-kicker">Keep exploring</span>
              <h2>Other free tools</h2>
              <p>
                Explore more ways to understand your day, relationships, and auspicious timings.
              </p>
            </div>
          </div>
          <div className="kundli-tools-grid">
            {FREE_TOOL_CARDS.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="kundli-tool-link"
              >
                <span className="kundli-tool-icon">
                  <ToolIcon icon={tool.icon} />
                </span>

                <span className="min-w-0">
                  <b className="kundli-tool-title">{tool.title}</b>
                  <span className="kundli-tool-subtitle">{tool.subtitle}</span>
                </span>
                <span
                  className="kundli-tool-arrow"
                  aria-hidden="true"
                >
                  &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
