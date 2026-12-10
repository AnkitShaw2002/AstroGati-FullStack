import React from "react";
import Link from "next/link";

interface ZodiacSign {
  name: string;
  src: string;
}

const zodiacSigns: ZodiacSign[] = [
  {
    name: "Aquarius",
    src: "https://mysta.peerduck.com/wp-content/uploads/2022/01/aquarius-300x300.png",
  },
  {
    name: "Pisces",
    src: "https://mysta.peerduck.com/wp-content/uploads/2022/01/pisces-300x300.png",
  },
  { name: "Aries", src: "https://mysta.peerduck.com/wp-content/uploads/2022/01/aries-300x300.png" },
  {
    name: "Taurus",
    src: "https://mysta.peerduck.com/wp-content/uploads/2022/01/tarius-300x300.png",
  },
  {
    name: "Gemini",
    src: "https://mysta.peerduck.com/wp-content/uploads/2022/01/gemini-300x300.png",
  },
  {
    name: "Cancer",
    src: "https://mysta.peerduck.com/wp-content/uploads/2022/01/cancer-300x300.png",
  },
  { name: "Leo", src: "https://mysta.peerduck.com/wp-content/uploads/2022/01/leo-300x300.png" },
  { name: "Virgo", src: "https://mysta.peerduck.com/wp-content/uploads/2022/01/virgo-300x300.png" },
  { name: "Libra", src: "https://mysta.peerduck.com/wp-content/uploads/2022/01/libre-300x300.png" },
  {
    name: "Scorpio",
    src: "https://mysta.peerduck.com/wp-content/uploads/2022/01/scorpio-300x300.png",
  },
  {
    name: "Sagittarius",
    src: "https://mysta.peerduck.com/wp-content/uploads/2022/01/sagittarius-300x300.png",
  },
  {
    name: "Capricorn",
    src: "https://mysta.peerduck.com/wp-content/uploads/2022/01/capricorn-300x300.png",
  },
];

export default function WhatWeDoSection() {
  return (
    <section
      aria-labelledby="what-we-do-heading"
      className="relative overflow-hidden bg-[#0b0914] py-16 text-white sm:py-20 lg:py-24"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-radial from-purple-900/15 via-transparent to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Split: Floating Hands Image + Copy */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Floating Hands Illustration */}
          <div className="flex items-center justify-center lg:col-span-6">
            <div className="relative flex w-full max-w-md items-center justify-center lg:max-w-lg">
              <div
                aria-hidden="true"
                className="absolute inset-8 rounded-full bg-amber-400/10 blur-3xl"
              />
              <img
                src="https://mysta.peerduck.com/wp-content/uploads/2022/01/hands-845x1024.png"
                alt="Mystic hands reading destiny"
                width={845}
                height={1024}
                loading="lazy"
                className="relative h-auto w-full max-w-[380px] sm:max-w-[440px] object-contain animate-[floatY_4s_ease-in-out_infinite]"
              />
            </div>
          </div>

          {/* Right Column: Section Copy & CTA */}
          <div className="flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left">
            <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-amber-300 sm:text-sm">
              What we do
            </span>

            <h2
              id="what-we-do-heading"
              className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl xl:text-5xl"
            >
              We know everything about astrology
            </h2>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-300">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam mi tellus, pulvinar vel
              tempus eget, finibus vitae ante. Fusce sit amet velit eleifend, iaculis velit quis,
              malesuada lacus. Vestibulum sodales magna a volutpat tempus. Mauris vestibulum id urna
              viverra ultrices. Nullam rhoncus elit eget libero varius dapibus.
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

        {/* Bottom Row: Infinite Zodiac Carousel */}
        <div className="group relative mt-16 border-t border-white/10 pt-12 lg:mt-20">
          {/* Edge Fade Masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-linear-to-r from-[#0b0914] to-transparent sm:w-16"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-linear-to-l from-[#0b0914] to-transparent sm:w-16"
          />

          <div className="overflow-hidden">
            <div className="flex w-max items-center gap-[51px] animate-[marquee_28s_linear_infinite] group-hover:[animation-play-state:paused]">
              {[...zodiacSigns, ...zodiacSigns].map((sign, index) => (
                <figure
                  key={`${sign.name}-${index}`}
                  className="flex w-[calc((100vw-8rem)/2)] sm:w-[calc((100vw-12rem)/4)] lg:w-[116px] shrink-0 flex-col items-center justify-center"
                >
                  <img
                    src={sign.src}
                    alt={sign.name}
                    width={300}
                    height={300}
                    loading="lazy"
                    className="size-24 sm:size-28 object-contain opacity-85 transition-all duration-300 hover:scale-110 hover:opacity-100"
                  />
                  <figcaption className="mt-2 text-xs font-medium tracking-wide text-gray-400">
                    {sign.name}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
