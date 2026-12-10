"use client";

import { useRouter } from "next/navigation";
import { ShinyButton } from "@/components/ui/shiny-button";
import { PulsatingButton } from "@/components/ui/pulsating-button";

export default function HomeHeroActions() {
  const router = useRouter();
  return (
    <div className="hero-actions">
      <ShinyButton
        className="hero-shiny-button"
        onClick={() => router.push("/astrologers")}
      >
        Talk to an astrologer →
      </ShinyButton>
      <PulsatingButton
        className="hero-pulse-button"
        pulseColor="#f0bd5270"
        onClick={() => router.push("/public/freekundli")}
      >
        Explore free Kundali
      </PulsatingButton>
    </div>
  );
}
