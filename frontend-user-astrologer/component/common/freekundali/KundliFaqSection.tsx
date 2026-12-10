"use client";

import React, { useState } from "react";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const DEFAULT_FAQS: FaqItem[] = [
  {
    id: "make-kundali-online",
    question: "How to Make a Kundali Online?",
    answer:
      "You can generate a free Kundli online by entering your birth details in AstroGati's Kundli calculator.",
  },
  {
    id: "generate-without-name",
    question: "How to Generate a Janam Kundli by Date of Birth and Time Without Name?",
    answer:
      "Your name is not important for Kundli generation. You just need to insert your birth details.",
  },
  {
    id: "make-kundali-chart",
    question: "How to Make a Kundali Chart?",
    answer:
      "A Kundli chart is created by considering the planetary positions and movements at the time of birth using Vedic Astrology principles.",
  },
  {
    id: "read-own-kundli",
    question: "How Can I Read My Own Kundli?",
    answer:
      "You can start by understanding your Lagna, Moon Sign, current Dasha, and planetary placements.",
  },
  {
    id: "exact-birth-time-missing",
    question: "What happens if I don't know my exact birth time for Kundli?",
    answer:
      "If you do not know the exact birth time for Kundli, it can impact the details of predictions. This is because the ascendant, or lagna, changes every two hours, making it difficult to predict the planets' placements in specific houses and the moon's exact degree.",
  },
  {
    id: "different-types-of-kundli",
    question: "What are the different types of Kundli?",
    answer:
      "There are three types of kundli, or core astrological charts: the ascendant chart, moon chart, and sun chart. The ascendant chart represents overall personality and physical body. The sun chart represents your soul's purpose, ego, and public vitality. The moon chart represents your mind and emotional nature.",
  },
  {
    id: "sample-kundli-pdf",
    question: "Can I see a sample Kundli PDF before entering my birth details?",
    answer:
      "Enter your birth details to generate your Kundli on this page. The chart shown is calculated from the date, time, and place you provide.",
  },
  {
    id: "calculate-and-verify-accuracy",
    question: "How is my Kundli calculated?",
    answer:
      "The calculator uses your birth date, time, and birthplace to determine the ascendant and planetary positions in your birth chart. Accurate birth details help produce a more precise chart.",
  },
  {
    id: "safe-birth-details-online",
    question: "Is it safe to enter my birth details online?",
    answer:
      "Birth details are personal information. Review AstroGati's privacy information before sharing them, and only provide details you are comfortable submitting.",
  },
  {
    id: "edit-birth-details",
    question: "Can I edit my birth details after generating my Kundli?",
    answer:
      "Yes. Update the birth date, time, or place and generate the chart again to see the Kundli for the corrected details.",
  },
];

interface KundliFaqSectionProps {
  faqs?: FaqItem[];
  defaultOpenId?: string | null;
}

export default function KundliFaqSection({
  faqs = DEFAULT_FAQS,
  defaultOpenId = "make-kundali-online",
}: KundliFaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      aria-label="Frequently Asked Questions"
      className="kundli-info-section kundli-faq-section"
    >
      <div className="section-inner">
        <div className="pwa-hide kundli-faq-panel">
          <div className="kundli-info-panel-heading">
            <span className="kundli-info-number">05</span>
            <div>
              <span className="kundli-info-kicker">Quick answers</span>
              <h2>Frequently asked questions</h2>
              <p>Helpful details about creating and understanding your birth chart.</p>
            </div>
          </div>

          <div className="kundli-faq-list">
            {faqs.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;

              return (
                <div
                  key={item.id}
                  className="kundli-faq-item"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(item.id)}
                    className="kundli-faq-question"
                  >
                    <span>{item.question}</span>
                    <span
                      aria-hidden="true"
                      className={`kundli-faq-icon ${isOpen ? "rotate-45 bg-[#F1E135]" : ""}`}
                    >
                      +
                    </span>
                  </button>

                  <div
                    id={panelId}
                    className="overflow-hidden transition-[max-height] duration-300 ease-in-out"
                    style={{ maxHeight: isOpen ? "2000px" : "0px" }}
                  >
                    <p className="kundli-faq-answer">{item.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
