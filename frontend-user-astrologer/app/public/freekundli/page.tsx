"use client";

import React, { useState } from "react";
import FreeKundaliArticleSection from "@/component/common/freekundali/FreeKundaliArticleSection";
import { FreeKundliHeaderSection } from "@/component/common/freekundali/FreeKundliHeaderSection";
import KundliFaqSection from "@/component/common/freekundali/KundliFaqSection";
import KundliTypesSection from "@/component/common/freekundali/KundliTypesSection";
import NewKundliFormSection, {
  type KundliBirthDetails,
} from "@/component/common/freekundali/NewKundliFormSection";
import OtherFreeToolsSection from "@/component/common/freekundali/OtherFreeToolsSection";

export type { KundliBirthDetails };

interface FreeKundliSectionProps {
  onSaveKundli?: (details: KundliBirthDetails) => void;
  onSelectTool?: (href: string) => void;
}

export default function FreeKundliSection({
  onSaveKundli,
  onSelectTool,
}: FreeKundliSectionProps) {
  const [kundliReady, setKundliReady] = useState(false);

  return (
    <div
      data-kundli-ready={kundliReady ? "true" : "false"}
      className="free-kundli-page w-full"
    >
      {/* 1. Header of Free Kundali Section */}
      <FreeKundliHeaderSection />

      {/* 2. New Kundli Section (Enter DOB & Save Kundli -> Basic Kundli Details) */}
      <NewKundliFormSection
        onSaveKundli={onSaveKundli}
        onKundliGenerated={() => setKundliReady(true)}
      />

      {/* 4. North Indian vs South Indian Kundli Section */}
      <FreeKundaliArticleSection />

      {/* 7. Kundli-Type Section */}
      <KundliTypesSection />

      {/* 8. Other Free Tools Section */}
      <OtherFreeToolsSection />

      {/* 9. FAQs Section */}
      <KundliFaqSection />
    </div>
  );
}
