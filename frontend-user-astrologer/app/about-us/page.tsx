import Link from "next/link";

export default function AboutUsPage() {
  return (
    <main className="info-page">
      <section className="info-hero">
        <span className="eyebrow">About AstroGati</span>
        <h1>Ancient wisdom for your modern journey.</h1>
        <p>
          AstroGati brings together personal Kundali tools, experienced astrologers, and
          thoughtfully selected gemstones to help you explore life with greater clarity.
        </p>
        <Link
          className="button-primary"
          href="/public/freekundli"
        >
          Explore your free Kundali <span aria-hidden="true">→</span>
        </Link>
      </section>
      <section className="info-cards">
        <article>
          <span>01</span>
          <h2>Personal guidance</h2>
          <p>
            Explore your birth details and connect with astrologers when you want a deeper
            conversation.
          </p>
        </article>
        <article>
          <span>02</span>
          <h2>Rooted in tradition</h2>
          <p>
            We present familiar Vedic astrology concepts in a clear, approachable digital
            experience.
          </p>
        </article>
        <article>
          <span>03</span>
          <h2>Made for your journey</h2>
          <p>
            Save your Kundali, browse spiritual essentials, and return to your insights in one
            place.
          </p>
        </article>
      </section>
    </main>
  );
}
