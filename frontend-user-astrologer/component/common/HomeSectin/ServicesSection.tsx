import React from "react";

interface ServiceItem {
  title: string;
  description: string;
  iconSrc: string;
  alt: string;
}

const services: ServiceItem[] = [
  {
    title: "General consultation",
    description:
      "Astrology is one of the earliest attempts made by man to find the order hidden behind or within the confusing and apparent chaos that exists in the world.",
    iconSrc: "https://mysta.peerduck.com/wp-content/uploads/2022/01/services@2x.png",
    alt: "General consultation icon",
  },
  {
    title: "Personal life advice",
    description:
      "Astrology is one of the earliest attempts made by man to find the order hidden behind or within the confusing and apparent chaos that exists in the world.",
    iconSrc: "https://mysta.peerduck.com/wp-content/uploads/2022/01/services-3@2x.png",
    alt: "Personal life advice icon",
  },
  {
    title: "Annual forecast",
    description:
      "Astrology is one of the earliest attempts made by man to find the order hidden behind or within the confusing and apparent chaos that exists in the world.",
    iconSrc: "https://mysta.peerduck.com/wp-content/uploads/2022/01/services-4@2x.png",
    alt: "Annual forecast icon",
  },
  {
    title: "Work, career, finance",
    description:
      "Astrology is one of the earliest attempts made by man to find the order hidden behind or within the confusing and apparent chaos that exists in the world.",
    iconSrc: "https://mysta.peerduck.com/wp-content/uploads/2022/01/services-2@2x.png",
    alt: "Work, career, finance icon",
  },
  {
    title: "Forecast of future events",
    description:
      "Astrology is one of the earliest attempts made by man to find the order hidden behind or within the confusing and apparent chaos that exists in the world.",
    iconSrc: "https://mysta.peerduck.com/wp-content/uploads/2022/01/services-1@2x.png",
    alt: "Forecast of future events icon",
  },
  {
    title: "Current life situation",
    description:
      "Astrology is one of the earliest attempts made by man to find the order hidden behind or within the confusing and apparent chaos that exists in the world.",
    iconSrc: "https://mysta.peerduck.com/wp-content/uploads/2022/01/services-5@2x.png",
    alt: "Current life situation icon",
  },
];

export default function ServicesSection() {
  return (
    <section
      aria-labelledby="services-heading"
      className="relative overflow-hidden bg-[#0b0914] py-16 text-white sm:py-20 lg:py-24"
    >
      {/* Subtle Radial Cosmic Background Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-radial from-amber-500/8 via-purple-950/15 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Section Header */}
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <img
            src="https://mysta.peerduck.com/wp-content/uploads/2022/01/star-about-us.png"
            alt="Decorative star emblem"
            width={81}
            height={80}
            loading="lazy"
            className="mb-4 size-14 object-contain sm:size-16"
          />

          <span className="mb-2.5 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-amber-300 sm:text-sm">
            Our services
          </span>

          <h2
            id="services-heading"
            className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl xl:text-5xl"
          >
            Astrology is just a finger pointing at reality
          </h2>
        </div>

        {/* 6-Card Services Grid (2 Rows x 3 Columns on Desktop) */}
        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-8">
          {services.map((service) => (
            <article
              key={service.title}
              className="group relative flex flex-col items-center rounded-2xl border border-white/10 bg-[#141124]/80 p-8 text-center backdrop-blur-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-300/35 hover:bg-[#19152e] hover:shadow-2xl hover:shadow-amber-500/10"
            >
              {/* Service Icon */}
              <div className="mb-6 flex size-20 items-center justify-center rounded-2xl bg-amber-400/10 p-3.5 transition-transform duration-300 group-hover:scale-105 group-hover:bg-amber-400/15">
                <img
                  src={service.iconSrc}
                  alt={service.alt}
                  width={132}
                  height={132}
                  loading="lazy"
                  className="size-full object-contain"
                />
              </div>

              {/* Card Title */}
              <h3 className="text-xl font-semibold text-white transition-colors duration-200 group-hover:text-amber-300">
                {service.title}
              </h3>

              {/* Card Description */}
              <p className="mt-3.5 text-sm leading-relaxed text-gray-400 sm:text-base">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
