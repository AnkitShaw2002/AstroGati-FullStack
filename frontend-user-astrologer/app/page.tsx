import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { MorphingText } from "@/components/ui/morphing-text";
import Text3DFlip from "@/components/ui/text-3d-flip";
import { ScrollVelocityContainer, ScrollVelocityRow } from "@/components/ui/scroll-based-velocity";
import HomeHeroActions from "@/component/home/HomeHeroActions";
import HomeCatalogSections from "@/component/home/HomeCatalogSections";
import HomeCatalogSkeleton from "@/component/home/HomeCatalogSkeleton";

export default function Home() {
  return (
    <main className="site-home">
      <section className="hero-wrap">
        <AnimatedGridPattern
          className="hero-grid-pattern"
          numSquares={24}
          maxOpacity={0.12}
          duration={5}
        />
        <div className="hero-inner">
          <div className="hero-grid">
            <div>
              <AnimatedShinyText className="eyebrow hero-eyebrow">
                Your guide to the stars
              </AnimatedShinyText>
              <h1 className="hero-title">
                Find your path.
                <br />
                <Text3DFlip
                  className="hero-flip"
                  textClassName="hero-flip-text"
                  flipTextClassName="hero-flip-text"
                  rotateDirection="top"
                >
                  Follow your stars
                </Text3DFlip>
              </h1>
              <MorphingText
                className="hero-morph"
                texts={["Your Kundali", "Trusted guidance", "Cosmic clarity"]}
              />
              <p className="hero-copy">
                Meet trusted astrologers, explore your Kundali, and discover meaningful gemstones
                for every chapter of your journey.
              </p>
              <HomeHeroActions />
            </div>
            <div className="hero-art">
              <Image
                src="/astro/astrology-circle-orance-dots.png"
                alt="Celestial astrology chart"
                width={900}
                height={900}
                priority
              />
            </div>
          </div>
          <div className="trust-row">
            <div>
              <strong>One-to-one guidance</strong>Connect with an astrologer
            </div>
            <div>
              <strong>Your birth chart</strong>Explore your Kundali
            </div>
            <div>
              <strong>Gemstone collection</strong>Browse the shop
            </div>
          </div>
        </div>
      </section>

      <ScrollVelocityContainer
        className="trust-marquee"
        aria-label="AstroGati services"
      >
        <ScrollVelocityRow
          baseVelocity={3}
          direction={1}
          className="trust-marquee-row"
        >
          ASTROLOGY <span>✦</span> KUNDALI <span>✦</span> GEMSTONES <span>✦</span> PERSONAL GUIDANCE{" "}
          <span>✦</span>
        </ScrollVelocityRow>
      </ScrollVelocityContainer>

      <Suspense fallback={<HomeCatalogSkeleton />}>
        <HomeCatalogSections />
      </Suspense>

      <section className="content-section">
        <div className="section-inner grid items-center gap-8 rounded-3xl border border-white/10 bg-gradient-to-r from-[#211a2e] to-[#171321] p-8 sm:grid-cols-[1fr_auto] sm:p-12">
          <div>
            <span className="eyebrow">Your birth chart</span>
            <h2 className="section-heading !mb-2 !mt-2 !block">
              <span className="listing-title">Begin with your Kundali</span>
            </h2>
            <p className="hero-copy">
              Understand your planetary placements and explore the questions that matter to you.
            </p>
          </div>
          <Link
            className="button-primary"
            href="/public/freekundli"
          >
            Create free Kundali →
          </Link>
        </div>
      </section>
    </main>
  );
}
