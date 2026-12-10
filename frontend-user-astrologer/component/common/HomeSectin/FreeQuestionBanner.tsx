import React from "react";
import Link from "next/link";

export default function FreeQuestionBanner() {
  return (
    <section
      aria-labelledby="free-question-heading"
      className="relative overflow-hidden bg-[#0b0914] py-16 text-white sm:py-20 lg:py-24"
    >
      {/* Subtle Ambient Cosmic Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-radial from-amber-500/8 via-purple-950/15 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Call-to-Action Card Container */}
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-linear-to-br from-[#19142e] via-[#141024] to-[#0f0c1d] px-6 py-12 shadow-2xl shadow-purple-950/30 backdrop-blur-xs sm:px-12 sm:py-14 lg:px-16 lg:py-16">
          {/* Decorative Inner Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 size-72 rounded-full bg-amber-400/12 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -bottom-24 size-80 rounded-full bg-purple-600/15 blur-3xl"
          />

          {/* 33% / 66% Two-Column Split (4 cols / 8 cols on 12-col grid) */}
          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column (33%): Floating Planets Illustration */}
            <div className="flex items-center justify-center lg:col-span-4">
              <div className="relative flex w-full max-w-[260px] items-center justify-center sm:max-w-[300px] lg:max-w-full">
                <div
                  aria-hidden="true"
                  className="absolute inset-6 rounded-full bg-amber-400/15 blur-2xl"
                />
                <img
                  src="https://mysta.peerduck.com/wp-content/uploads/2022/01/planets-2-1.png"
                  alt="Floating celestial planets and stars"
                  width={800}
                  height={989}
                  loading="lazy"
                  className="relative h-auto w-full object-contain animate-[floatY_4s_ease-in-out_infinite]"
                />
              </div>
            </div>

            {/* Right Column (66%): Heading, Subtext & CTA */}
            <div className="flex flex-col items-center text-center lg:col-span-8 lg:items-start lg:text-left">
              <h2
                id="free-question-heading"
                className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl xl:text-5xl"
              >
                Get an answer to one question for free
              </h2>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-300 sm:text-lg">
                Your path is illuminated by a road-map of stars. I am here to guide you!
              </p>

              <div className="mt-8">
                <Link
                  href="/contact-us"
                  className="inline-flex items-center justify-center rounded-full bg-linear-to-r from-amber-400 to-orange-500 px-8 py-3.5 text-sm font-semibold text-gray-950 shadow-lg shadow-amber-500/20 transition-all duration-200 hover:brightness-110 active:scale-95 sm:text-base"
                >
                  Get started
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
