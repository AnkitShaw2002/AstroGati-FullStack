import Link from "next/link";

export default function ContactUsPage() {
  return (
    <main className="info-page contact-page">
      <section className="info-hero">
        <span className="eyebrow">We’re here to help</span>
        <h1>Let’s talk about what’s on your mind.</h1>
        <p>
          Need help with your Kundali, an order, or finding the right astrologer? Our support team
          is ready to point you in the right direction.
        </p>
        <div className="contact-options">
          <a href="mailto:support@astrogati.com">
            <span>✉</span>
            <div>
              <small>Email support</small>
              <strong>support@astrogati.com</strong>
            </div>
          </a>
          <Link href="/astrologers">
            <span>☼</span>
            <div>
              <small>Personal guidance</small>
              <strong>Talk to an astrologer</strong>
            </div>
          </Link>
        </div>
      </section>
      <section className="contact-note">
        <span className="eyebrow">AstroGati support</span>
        <h2>How can we guide you?</h2>
        <p>
          Share your question with us by email and include your account email or order number when
          it helps us find the right details. We’ll get back to you as soon as we can.
        </p>
        <Link
          className="button-primary"
          href="mailto:support@astrogati.com"
        >
          Write to our team <span aria-hidden="true">→</span>
        </Link>
      </section>
    </main>
  );
}
