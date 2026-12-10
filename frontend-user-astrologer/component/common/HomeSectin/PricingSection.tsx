import React from "react";
import Link from "next/link";

interface PricingPlan {
  id: string;
  tier: string;
  price: string;
  billing: string;
  iconSrc: string;
  iconAlt: string;
  features: string[];
  featured?: boolean;
}

const plans: PricingPlan[] = [
  {
    id: "star",
    tier: "Star",
    price: "$30",
    billing: "monthly payment",
    iconSrc: "https://mysta.peerduck.com/wp-content/uploads/2022/01/star-3-4x.png",
    iconAlt: "Star plan emblem",
    features: ["Personal life advice", "Forecast for month", "Natal chart", "Forecast for year"],
  },
  {
    id: "sky",
    tier: "Sky",
    price: "$50",
    billing: "monthly payment",
    iconSrc: "https://mysta.peerduck.com/wp-content/uploads/2022/01/star-4x.png",
    iconAlt: "Sky plan emblem",
    featured: true,
    features: ["Personal life advice", "Forecast for month", "Natal chart", "Forecast for year"],
  },
  {
    id: "space",
    tier: "Space",
    price: "$80",
    billing: "monthly payment",
    iconSrc: "https://mysta.peerduck.com/wp-content/uploads/2022/01/star-104x.png",
    iconAlt: "Space plan emblem",
    features: ["Personal life advice", "Forecast for month", "Natal chart", "Forecast for year"],
  },
];

export default function PricingSection() {
  return (
    <section
      aria-labelledby="pricing-heading"
      className="relative overflow-hidden bg-[#0b0914] py-16 text-white sm:py-20 lg:py-24"
    >
      {/* Subtle Cosmic Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-radial from-amber-500/8 via-purple-950/15 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <img
            src="https://mysta.peerduck.com/wp-content/uploads/2022/01/image-stars.png"
            alt="Celestial stars emblem"
            width={81}
            height={81}
            loading="lazy"
            className="mb-4 size-14 object-contain sm:size-16"
          />

          <span className="mb-2.5 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-amber-300 sm:text-sm">
            Pricing
          </span>

          <h2
            id="pricing-heading"
            className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl xl:text-5xl"
          >
            The sky speaks to you
          </h2>

          <p className="mt-4 text-base leading-relaxed text-gray-300 sm:text-lg">
            Anyone can be a millionaire, but to become a billionaire you need an astrologer.
          </p>
        </div>

        {/* 3-Column Pricing Cards Grid */}
        <div className="mt-14 grid grid-cols-1 items-stretch gap-8 lg:mt-16 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.id}
              className={`group relative flex flex-col justify-between rounded-2xl border p-8 text-center backdrop-blur-xs transition-all duration-300 hover:-translate-y-1.5 ${
                plan.featured
                  ? "border-amber-300/45 bg-[#19152e] shadow-2xl shadow-amber-500/12"
                  : "border-white/10 bg-[#141124]/85 hover:border-amber-300/35 hover:bg-[#19152e] hover:shadow-2xl hover:shadow-amber-500/10"
              }`}
            >
              <div>
                {/* Tier Star Illustration */}
                <div className="mx-auto mb-5 flex size-24 items-center justify-center rounded-2xl bg-amber-400/10 p-3 transition-transform duration-300 group-hover:scale-105">
                  <img
                    src={plan.iconSrc}
                    alt={plan.iconAlt}
                    width={237}
                    height={237}
                    loading="lazy"
                    className="size-full object-contain"
                  />
                </div>

                {/* Tier Name */}
                <span className="inline-block rounded-full border border-white/10 bg-white/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">
                  {plan.tier}
                </span>

                {/* Price & Billing Frequency */}
                <div className="mt-4">
                  <div className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                    {plan.price}
                  </div>
                  <h3 className="mt-1.5 text-sm font-medium text-gray-400">{plan.billing}</h3>
                </div>

                {/* Divider */}
                <hr className="my-6 border-white/10" />

                {/* Feature List */}
                <ul className="space-y-3.5 text-left text-sm text-gray-300 sm:text-base">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-3"
                    >
                      <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-amber-400/15 text-amber-300">
                        <svg
                          className="size-3.5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2.5}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="m4.5 12.75 6 6 9-13.5"
                          />
                        </svg>
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card CTA */}
              <div className="mt-8 pt-2">
                <Link
                  href="/contact-us"
                  className={`inline-flex w-full items-center justify-center rounded-full px-7 py-3.5 text-sm font-semibold transition-all duration-200 active:scale-97 sm:text-base ${
                    plan.featured
                      ? "bg-linear-to-r from-amber-400 to-orange-500 text-gray-950 shadow-lg shadow-amber-500/20 hover:brightness-110"
                      : "border border-amber-300/40 bg-amber-400/10 text-amber-200 hover:border-transparent hover:bg-linear-to-r hover:from-amber-400 hover:to-orange-500 hover:text-gray-950"
                  }`}
                >
                  Get started
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Contact Prompt */}
        <p className="mt-12 text-center text-sm text-gray-300 sm:mt-14 sm:text-base">
          Do you have any questions?{" "}
          <Link
            href="/contact-us"
            className="font-medium text-[#d5846e] underline underline-offset-4 transition-colors hover:text-amber-300"
          >
            Contact us now
          </Link>
        </p>
      </div>
    </section>
  );
}
