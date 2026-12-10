"use client";

import React, { useState } from "react";
import Link from "next/link";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Our Team", href: "/our-team" },
  { label: "Shop", href: "/shop" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact-us" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitted">("idle");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("submitted");
    setEmail("");
  };

  return (
    <footer
      id="site-footer"
      role="contentinfo"
      className="site-footer relative overflow-hidden border-t"
    >
      {/* Subtle Cosmic Top Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-radial from-amber-500/10 via-purple-950/15 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8 lg:pt-20">
        {/* Top 3-Column Footer Grid */}
        <div className="grid grid-cols-1 gap-10 pb-14 lg:grid-cols-12 lg:gap-8 lg:pb-16">
          {/* Column 1: Brand Summary */}
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-bold tracking-wide">AstroGati</h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-gray-300 sm:text-base">
              Explore your Kundali, find thoughtful guidance, and discover spiritual essentials for
              your journey.
            </p>
          </div>

          {/* Column 2: Contact Us */}
          <div className="lg:col-span-4">
            <h3 className="text-lg font-semibold text-white">Contact Us</h3>
            <div className="mt-4 space-y-2.5 text-sm text-gray-300 sm:text-base">
              <p className="leading-relaxed">202 Helga Springs Rd, Crawford, TN 38554</p>
              <p>
                Call Us:{" "}
                <a
                  href="tel:800.275.8777"
                  className="font-semibold text-amber-300 transition-colors hover:text-amber-200"
                >
                  800.275.8777
                </a>
              </p>
              <p>
                <a
                  href="mailto:alex@company.com"
                  className="text-gray-200 underline decoration-amber-300/40 underline-offset-4 transition-colors hover:text-amber-300 hover:decoration-amber-300"
                >
                  alex@company.com
                </a>
              </p>
            </div>
          </div>

          {/* Column 3: Newsletter Signup */}
          <div className="lg:col-span-4">
            <h3 className="text-lg font-semibold text-white">Sign Up for Email Updates</h3>

            <form
              onSubmit={handleSubmit}
              className="mt-4"
            >
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-stretch">
                <label
                  htmlFor="footer-email"
                  className="sr-only"
                >
                  Your e-mail address
                </label>
                <input
                  id="footer-email"
                  type="email"
                  name="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === "submitted") setStatus("idle");
                  }}
                  placeholder="Your e-mail adress"
                  className="min-w-0 flex-1 rounded-full border border-white/15 bg-[#141124] px-4 py-3 text-sm text-white placeholder:text-gray-400 backdrop-blur-xs transition-colors focus:border-amber-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 cursor-pointer rounded-full bg-linear-to-r from-amber-400 to-orange-500 px-6 py-3 text-sm font-semibold text-gray-950 shadow-lg shadow-amber-500/20 transition-all duration-200 hover:brightness-110 active:scale-97"
                >
                  Subscribe
                </button>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-gray-400 sm:text-sm">
                Sign up with your email address to receive news and updates
              </p>

              {status === "submitted" && (
                <p
                  role="status"
                  className="mt-2.5 text-xs font-medium text-emerald-400 sm:text-sm"
                >
                  Thanks for subscribing to cosmic updates!
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Copyright & Navigation Bar */}
        <div className="flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-8 text-center md:flex-row md:text-left">
          <p className="text-xs text-gray-400 sm:text-sm">
            Copyright &copy;2026 Mysta. All rights reserved.
          </p>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-gray-300 sm:text-sm md:justify-end">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors duration-200 hover:text-amber-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
