import React from "react";
import Link from "next/link";

interface StatItem {
  value: string;
  label: string;
}

const stats: StatItem[] = [
  { value: "95", label: "Countries" },
  { value: "58", label: "Astrologers" },
  { value: "10", label: "Years" },
  { value: "40", label: "Partners" },
];

export default function TarotStatsSection() {
  return (
    <section
      aria-labelledby="tarot-services-heading"
      className="relative overflow-hidden bg-[#0b0914] py-16 text-white sm:py-20 lg:py-24"
    >
      {/* Subtle Cosmic Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-radial from-amber-500/8 via-purple-950/15 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top 2-Column Split: Floating Tarot Image + Copy */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Floating Tarot Consultation Image */}
          <div className="flex items-center justify-center lg:col-span-6">
            <div className="relative flex w-full max-w-md items-center justify-center lg:max-w-lg">
              <div
                aria-hidden="true"
                className="absolute inset-8 rounded-full bg-amber-400/10 blur-3xl"
              />
              <img
                src="https://mysta.peerduck.com/wp-content/uploads/2022/01/tarot-consultation-1024x973.png"
                alt="Tarot card consultation illustration"
                width={1024}
                height={973}
                loading="lazy"
                className="relative h-auto w-full max-w-[400px] sm:max-w-[460px] object-contain animate-[floatY_4s_ease-in-out_infinite]"
              />
            </div>
          </div>

          {/* Right Column: Eyebrow, Heading, Copy & CTA */}
          <div className="flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left">
            <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-amber-300 sm:text-sm">
              Other services
            </span>

            <h2
              id="tarot-services-heading"
              className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl xl:text-5xl"
            >
              Tarot consultations on various topics
            </h2>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-300 sm:text-lg">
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
                Learn more
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom 4-Column Stat Counter Row */}
        <div className="mt-16 grid grid-cols-2 gap-6 border-t border-white/10 pt-12 sm:gap-8 lg:mt-20 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="group relative flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#141124]/70 px-4 py-8 text-center backdrop-blur-xs transition-colors duration-300 hover:border-amber-300/30 hover:bg-[#19152e]"
            >
              {/* Large Background Numeral */}
              <span
                aria-hidden="true"
                className="select-none text-5xl font-extrabold tracking-tight text-amber-400/15 transition-colors duration-300 group-hover:text-amber-400/25 sm:text-6xl"
              >
                {stat.value}
              </span>

              {/* Foreground Stat Figure & Label */}
              <div className="-mt-4 flex flex-col items-center">
                <span className="text-2xl font-bold text-amber-300 sm:text-3xl">{stat.value}+</span>
                <h3 className="mt-1 text-sm font-semibold uppercase tracking-[0.16em] text-gray-200 sm:text-base">
                  {stat.label}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
