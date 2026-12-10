"use client";

import { useState } from "react";
import type { Gemstone } from "@/features/typescript/catalog.type";
import GemstoneGallery from "@/features/catalog/component/gemstone-detail/GemstoneGallery";
import GemstoneGuide from "@/features/catalog/component/gemstone-detail/GemstoneGuide";
import GemstonePurchasePanel from "@/features/catalog/component/gemstone-detail/GemstonePurchasePanel";
import GemstoneSpecifications from "@/features/catalog/component/gemstone-detail/GemstoneSpecifications";

interface GemstoneDetailViewProps {
  gemstone: Gemstone;
}

export default function GemstoneDetailView({ gemstone }: GemstoneDetailViewProps) {
  const photos = [gemstone.image, ...(gemstone.gallery ?? [])].filter((url): url is string =>
    Boolean(url?.trim()),
  );
  const [activeImage, setActiveImage] = useState(photos[0] ?? "");

  return (
    <main className="listing-page gemstone-detail-page">
      <div className="section-inner">
        <div className="gemstone-detail-grid">
          <GemstoneGallery
            name={gemstone.name}
            photos={photos}
            activeImage={activeImage}
            onSelectImage={setActiveImage}
          />
          <GemstonePurchasePanel gemstone={gemstone} />
        </div>

        <GemstoneSpecifications gemstone={gemstone} />
        <GemstoneGuide gemstone={gemstone} />
      </div>
    </main>
  );
}
