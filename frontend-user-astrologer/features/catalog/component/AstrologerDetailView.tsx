"use client";

import Link from "next/link";
import { useDispatch } from "react-redux";
import { openAuthModal } from "@/features/redux-toolkit/slice/authSlice";
import type { Astrologer } from "@/features/typescript/catalog.type";

export default function AstrologerDetailView({ astrologer }: { astrologer: Astrologer }) {
  const dispatch = useDispatch();
  const initials =
    astrologer.name
      .trim()
      .split(/\s+/)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "A";
  return (
    <main className="listing-page astrologer-detail-page">
      <div className="section-inner">
        <Link
          className="back-link"
          href="/astrologers"
        >
          &larr; All astrologers
        </Link>
        <section className="astrologer-detail-hero">
          <div className="astrologer-detail-avatar">
            {astrologer.image?.trim() ? (
              <img
                src={astrologer.image.trim()}
                alt={`${astrologer.name} profile`}
              />
            ) : (
              <span>{initials}</span>
            )}
          </div>
          <div className="astrologer-detail-main">
            <div className="astro-detail-kicker">
              {astrologer.category || "AstroGati astrologer"}
              {astrologer.verified && <span className="verified">&#10003; Verified profile</span>}
            </div>
            <h1>{astrologer.name}</h1>
            {astrologer.specialties.length > 0 && (
              <div className="badge-row">
                {astrologer.specialties.map((specialty) => (
                  <span
                    className="badge"
                    key={specialty}
                  >
                    {specialty}
                  </span>
                ))}
              </div>
            )}
          </div>
          <aside className="astrologer-detail-rate">
            <span>Consultation rate</span>
            <strong>{astrologer.price > 0 ? `₹${astrologer.price}` : "Ask for rate"}</strong>
            {astrologer.price > 0 && <small>per minute</small>}
            <button
              type="button"
              onClick={() => dispatch(openAuthModal("signin"))}
            >
              Talk to astrologer
            </button>
          </aside>
        </section>
        <section className="astrologer-info-grid">
          <article>
            <span>Experience</span>
            <strong>
              {astrologer.experience > 0 ? `${astrologer.experience} years` : "Profile information"}
            </strong>
            <p>Professional astrology guidance</p>
          </article>
          <article>
            <span>Languages</span>
            <strong>
              {astrologer.languages.length
                ? astrologer.languages.join(", ")
                : "Contact for details"}
            </strong>
            <p>Choose a language you are comfortable with</p>
          </article>
          <article>
            <span>Rating</span>
            <strong>
              {astrologer.rating > 0 ? `${astrologer.rating.toFixed(1)} / 5` : "New profile"}
            </strong>
            <p>
              {astrologer.reviews
                ? `${astrologer.reviews} reviews`
                : "Be among the first to connect"}
            </p>
          </article>
        </section>
        <section className="astrologer-about">
          <span className="eyebrow">About the astrologer</span>
          <h2>Guidance shaped around your questions</h2>
          <p>
            {astrologer.bio ||
              `${astrologer.name} offers guidance in ${astrologer.specialties.join(", ") || "astrology"}. Explore their profile and connect with AstroGati to begin your consultation.`}
          </p>
          <button
            type="button"
            onClick={() => dispatch(openAuthModal("signin"))}
          >
            Sign in to start a consultation <span aria-hidden="true">&rarr;</span>
          </button>
        </section>
      </div>
    </main>
  );
}
