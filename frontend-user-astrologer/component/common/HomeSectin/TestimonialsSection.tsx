import React from "react";

interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatarSrc: string;
  avatarAlt: string;
}

const testimonials: TestimonialItem[] = [
  {
    id: "lisa-jons",
    name: "Lisa Jons",
    role: "Waitress",
    quote:
      "Great! Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ornare in felis vel commodo.",
    rating: 4,
    avatarSrc: "https://mysta.peerduck.com/wp-content/uploads/2022/01/t-n-3.png",
    avatarAlt: "Lisa Jons portrait",
  },
  {
    id: "andrew-goldman",
    name: "Andrew Goldman",
    role: "Manager",
    quote:
      "Great! Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ornare in felis vel commodo.",
    rating: 5,
    avatarSrc: "https://mysta.peerduck.com/wp-content/uploads/2022/01/t-n-2.png",
    avatarAlt: "Andrew Goldman portrait",
  },
  {
    id: "dora-parker",
    name: "Dora Parker",
    role: "Project manager",
    quote:
      "Great! Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ornare in felis vel commodo.",
    rating: 4,
    avatarSrc: "https://mysta.peerduck.com/wp-content/uploads/2022/01/t-n-1.png",
    avatarAlt: "Dora Parker portrait",
  },
];

function ClientStarRating({ rating }: { rating: number }) {
  return (
    <div
      className="mt-5 flex items-center justify-center gap-1"
      role="img"
      aria-label={`Rated ${rating} out of 5`}
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const isFilled = star <= rating;
        return (
          <svg
            key={star}
            className={`size-4 ${
              isFilled ? "fill-amber-400 text-amber-400" : "fill-transparent text-gray-600"
            }`}
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.8}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"
            />
          </svg>
        );
      })}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section
      aria-labelledby="testimonials-heading"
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
            src="https://mysta.peerduck.com/wp-content/uploads/2022/01/comet.png"
            alt="Celestial comet emblem"
            width={80}
            height={80}
            loading="lazy"
            className="mb-4 size-14 object-contain sm:size-16"
          />

          <span className="mb-2.5 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-amber-300 sm:text-sm">
            Testimonials
          </span>

          <h2
            id="testimonials-heading"
            className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl xl:text-5xl"
          >
            Hear from our clients
          </h2>

          <p className="mt-4 text-base leading-relaxed text-gray-300 sm:text-lg">
            Anyone can be a millionaire, but to become a billionaire you need an astrologer.
          </p>
        </div>

        {/* 3-Column Testimonials Grid */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3 lg:mt-16">
          {testimonials.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col items-center justify-between rounded-2xl border border-white/10 bg-[#141124]/85 p-8 text-center backdrop-blur-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-300/35 hover:bg-[#19152e] hover:shadow-2xl hover:shadow-amber-500/10"
            >
              <div className="flex flex-col items-center">
                {/* Client Avatar */}
                <div className="relative size-24 overflow-hidden rounded-full border-2 border-amber-300/35 bg-white/5 p-1 transition-transform duration-300 group-hover:scale-105 group-hover:border-amber-300/70 sm:size-28">
                  <img
                    src={item.avatarSrc}
                    alt={item.avatarAlt}
                    width={300}
                    height={300}
                    loading="lazy"
                    className="size-full rounded-full object-cover"
                  />
                </div>

                {/* Star Rating */}
                <ClientStarRating rating={item.rating} />

                {/* Quote */}
                <blockquote className="mt-5 text-sm leading-relaxed text-gray-300 sm:text-base">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              {/* Client Name & Role */}
              <div className="mt-6 border-t border-white/10 pt-5 w-full">
                <h3 className="text-base font-semibold text-white transition-colors duration-200 group-hover:text-amber-300 sm:text-lg">
                  {item.name}
                </h3>
                <p className="mt-0.5 text-xs font-medium uppercase tracking-[0.14em] text-amber-300/80">
                  {item.role}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
