import React from "react";
import Link from "next/link";

interface FeatureItem {
  title: string;
  description: string;
  iconSrc: string;
  alt: string;
}

const features: FeatureItem[] = [
  {
    title: "Privacy",
    description: "Information obtained during the consultation is private.",
    iconSrc: "https://mysta.peerduck.com/wp-content/uploads/2022/01/icon-3@2x.png",
    alt: "Privacy consultation icon",
  },
  {
    title: "Result guarantee",
    description: "We provide a guaranteed 100% result",
    iconSrc: "https://mysta.peerduck.com/wp-content/uploads/2022/01/icon-1@2x.png",
    alt: "Result guarantee icon",
  },
  {
    title: "Competence",
    description: "We only take on issues that we can solve",
    iconSrc: "https://mysta.peerduck.com/wp-content/uploads/2022/01/icon-2@2x.png",
    alt: "Competence icon",
  },
];

export default function AstroHeroSection() {
  return (
    <section
      aria-label="Hero Banner"
      className="relative overflow-hidden bg-[#0b0914] text-white"
    >
      {/* Subtle Cosmic Background Glow Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-radial from-amber-500/12 via-purple-950/20 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        {/* Main 2-Column Hero Row (reversed on mobile/tablet so wheel & copy stack cleanly) */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Copy & CTA */}
          <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-6 lg:items-start lg:text-left">
            <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-amber-300 sm:text-sm">
              Ask one question for free
            </span>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl xl:text-6xl">
              Learn more about your destiny
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-300 sm:text-lg">
              Fusce sit amet velit eleifend, iaculis velit quis, malesuada lacus. Lorem ipsum dolor
              sit amet, consectetur adipiscing elit.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center rounded-full bg-linear-to-r from-amber-400 to-orange-500 px-8 py-3.5 text-sm font-semibold text-gray-950 shadow-lg shadow-amber-500/20 transition-all duration-200 hover:brightness-110 active:scale-95 sm:text-base"
              >
                Get started
              </Link>
            </div>
          </div>

          {/* Right Column: Rotating Astrology Circle */}
          <div className="order-1 flex items-center justify-center lg:order-2 lg:col-span-6">
            <div className="relative flex size-72 items-center justify-center sm:size-96 xl:size-[480px]">
              {/* Soft ambient ring behind the wheel */}
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-full bg-amber-400/10 blur-2xl"
              />
              <img
                src="https://mysta.peerduck.com/wp-content/uploads/2022/01/astrology-circle-orance-dots-1024x1024.png"
                alt="Astrology wheel with orange celestial dots"
                width={1024}
                height={1024}
                className="relative size-full object-contain animate-[spin_30s_linear_infinite]"
              />
            </div>
          </div>
        </div>

        {/* Bottom 3-Column Feature Strip */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-white/10 pt-12 md:grid-cols-3 lg:mt-20">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex items-center gap-5 rounded-2xl border border-white/5 bg-white/[0.02] p-4 transition-colors hover:border-amber-300/20 hover:bg-white/[0.04]"
            >
              <div className="flex size-16 shrink-0 items-center justify-center rounded-xl bg-amber-400/10 p-2.5 sm:size-20">
                <img
                  src={feature.iconSrc}
                  alt={feature.alt}
                  width={160}
                  height={160}
                  loading="lazy"
                  className="size-full object-contain"
                />
              </div>

              <div>
                <h2 className="text-lg font-semibold text-white">{feature.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-gray-400">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
