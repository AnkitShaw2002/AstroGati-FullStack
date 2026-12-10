import React from "react";
import Link from "next/link";

export default function GiftCardSection() {
  return (
    <section
      aria-labelledby="gift-card-heading"
      className="relative overflow-hidden bg-[#0b0914] py-16 text-white sm:py-20 lg:py-24"
    >
      {/* Subtle Cosmic Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-radial from-amber-500/10 via-purple-950/15 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Eyebrow, Heading, Copy & CTA */}
          <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-6 lg:items-start lg:text-left">
            <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-amber-300 sm:text-sm">
              Gift cards
            </span>

            <h2
              id="gift-card-heading"
              className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl xl:text-5xl"
            >
              Free astrological express consultation
            </h2>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-300 sm:text-lg">
              The way that I see astrology is as a repository of thought and psychology. A system
              we’ve created as a culture as way to make things mean things.
            </p>

            <div className="mt-8">
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center rounded-full bg-linear-to-r from-amber-400 to-orange-500 px-8 py-3.5 text-sm font-semibold text-gray-950 shadow-lg shadow-amber-500/20 transition-all duration-200 hover:brightness-110 active:scale-95 sm:text-base"
              >
                Learn more
              </Link>
            </div>
          </div>

          {/* Right Column: Floating Planets Illustration */}
          <div className="order-1 flex items-center justify-center lg:order-2 lg:col-span-6">
            <div className="relative flex w-full max-w-md items-center justify-center lg:max-w-lg">
              <div
                aria-hidden="true"
                className="absolute inset-8 rounded-full bg-amber-400/10 blur-3xl"
              />
              <img
                src="https://mysta.peerduck.com/wp-content/uploads/2022/01/planets-1.png"
                alt="Floating celestial planets illustration"
                width={800}
                height={761}
                loading="lazy"
                className="relative h-auto w-full max-w-[400px] sm:max-w-[460px] object-contain animate-[floatY_4s_ease-in-out_infinite]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
