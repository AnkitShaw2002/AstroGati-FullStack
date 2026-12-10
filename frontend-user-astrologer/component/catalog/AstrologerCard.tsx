"use client";

import Link from "next/link";
import { useDispatch } from "react-redux";
import { openAuthModal } from "@/features/redux-toolkit/slice/authSlice";
import type { Astrologer } from "@/features/typescript/catalog.type";

export default function AstrologerCard({ astrologer }: { astrologer: Astrologer }) {
  const dispatch = useDispatch();
  const bio = astrologer.bio?.trim() ?? "";
  const canExpandBio = bio.length > 150;
  const initials =
    astrologer.name
      .trim()
      .split(/\s+/)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "A";
  return (
    <article className="astro-card astro-card-modern">
      <div className="astro-card-topline">
        <span className="astro-online">
          <i /> Available for consultation
        </span>
        {astrologer.badge && <span className="badge">{astrologer.badge}</span>}
      </div>
      <div className="astro-profile-heading">
        <div
          className="astro-avatar"
          aria-label={`${astrologer.name} profile photo`}
        >
          {astrologer.image?.trim() ? (
            <img
              src={astrologer.image.trim()}
              alt={`${astrologer.name} profile`}
              className="size-full rounded-full object-cover"
            />
          ) : (
            <span aria-hidden="true">{initials}</span>
          )}
        </div>
        <div className="min-w-0">
          <h2 className="astro-name-row">
            <Link
              className="astro-profile-link"
              href={`/astrologers/${encodeURIComponent(astrologer.id)}`}
            >
              {astrologer.name}
            </Link>
            {astrologer.verified && (
              <span
                className="verified"
                aria-label="Verified astrologer"
              >
                &#10003;
              </span>
            )}
          </h2>
          <p className="astro-card-category">{astrologer.category || "Vedic Astrology"}</p>
        </div>
      </div>
      {astrologer.specialties.length > 0 && (
        <div className="badge-row">
          {astrologer.specialties.map((item) => (
            <span
              className="badge"
              key={item}
            >
              {item}
            </span>
          ))}
        </div>
      )}
      <div className="astro-card-bio-wrap">
        {bio && <p className="astro-card-bio">{bio}</p>}
        {canExpandBio && (
          <Link
            className="astro-bio-toggle"
            href={`/astrologers/${encodeURIComponent(astrologer.id)}`}
          >
            Read more
          </Link>
        )}
      </div>
      <div className="astro-card-facts">
        <span>
          <strong>{astrologer.experience || "—"}</strong>
          <small>Years exp.</small>
        </span>
        <span>
          <strong>{astrologer.rating > 0 ? `${astrologer.rating.toFixed(1)} ★` : "New"}</strong>
          <small>{astrologer.reviews ? `${astrologer.reviews} reviews` : "Astrologer"}</small>
        </span>
        <span>
          <strong>{astrologer.price > 0 ? `₹${astrologer.price}` : "Ask"}</strong>
          <small>per minute</small>
        </span>
      </div>
      {astrologer.languages.length > 0 && (
        <p className="astro-languages">Languages: {astrologer.languages.join(" · ")}</p>
      )}
      <div className="astro-card-footer">
        <Link
          className="astro-detail-link"
          href={`/astrologers/${encodeURIComponent(astrologer.id)}`}
        >
          View profile <span aria-hidden="true">&rarr;</span>
        </Link>
        <button
          type="button"
          className="astro-consult-button"
          onClick={() => dispatch(openAuthModal("signin"))}
        >
          Chat / Call
        </button>
      </div>
    </article>
  );
}
