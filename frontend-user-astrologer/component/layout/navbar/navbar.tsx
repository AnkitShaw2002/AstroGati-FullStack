"use client";

import React, { useState, useRef, useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import type { ThunkDispatch, UnknownAction } from "@reduxjs/toolkit";
import { openAuthModal, logoutLocal } from "@/features/redux-toolkit/slice/authSlice";
import type { RootState } from "@/features/redux-toolkit/store/store";
import { useCart } from "@/features/catalog/hooks/useCart";
import ThemeToggle from "@/component/layout/navbar/ThemeToggle";

interface NavChild {
  label: string;
  href: string;
}

interface NavItem {
  label: string;
  href: string;
  megaGrid?: boolean;
  children?: NavChild[];
}

const navLinks: NavItem[] = [
  { label: "Free Kundali", href: "/public/freekundli" },
  { label: "About Us", href: "/about-us" },
  { label: "Shop", href: "/shop", children: [{ label: "Gemstones", href: "/shop" }] },
  { label: "Contact Us", href: "/contact-us" },
];

export default function Navbar() {
  const dispatch = useDispatch<ThunkDispatch<RootState, unknown, UnknownAction>>();

  const { user, token } = useSelector((state: RootState) => state.auth);
  const { entries: cartEntries } = useCart();
  const cartCount = cartEntries.reduce((count, entry) => count + entry.quantity, 0);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const isAuthenticated = mounted && Boolean(token || user);
  const userName =
    (user && typeof user === "object" && "name" in user && user.name ? String(user.name) : null) ||
    (user && typeof user === "object" && "email" in user && user.email
      ? String(user.email)
      : null) ||
    "Account";

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMobileDropdown, setOpenMobileDropdown] = useState<string | null>(null);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const userMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setUserMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleMobileDropdown = (label: string) => {
    setOpenMobileDropdown((prev) => (prev === label ? null : label));
  };

  const handleOpenSignIn = () => {
    setMobileMenuOpen(false);
    dispatch(openAuthModal("signin"));
  };

  const handleLogout = () => {
    setUserMenuOpen(false);
    setMobileMenuOpen(false);
    dispatch(logoutLocal());
  };

  return (
    <header className="site-navbar sticky top-0 z-50 w-full border-b backdrop-blur-xl">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        {/* Left: Logo + Desktop Menus */}
        <div className="flex items-center">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 focus:outline-none"
            aria-label="AstroGati Home"
            aria-current="page"
          >
            {/* Brand Logo */}
            <img
              src="/astro/website%20logo.png"
              alt=""
              width={42}
              height={42}
              className="h-9 w-9 shrink-0 object-contain sm:h-10 sm:w-10"
            />

            {/* Brand Name */}
            <img
              src="/astro/website%20name%20with%20slogan.png"
              alt="AstroGati"
              width={135}
              height={45}
              className="h-8 w-auto object-contain sm:h-9"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <div className="ml-4 hidden items-center gap-0.5 xl:flex 2xl:ml-8 2xl:gap-1">
            {navLinks.map((item) => (
              <div
                key={item.label}
                className="group relative"
              >
                <Link
                  href={item.href}
                  className="nav-link flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-medium transition-colors duration-200"
                >
                  <span>{item.label}</span>
                  {item.children && (
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                      className="ml-0.5 opacity-55 transition-all duration-200 group-hover:translate-y-[1px] group-hover:rotate-180 group-hover:text-amber-300 group-hover:opacity-90"
                    >
                      <path
                        d="M3 4.5L6 7.5L9 4.5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </Link>

                {/* Desktop Dropdown Panel */}
                {item.children && (
                  <div className="invisible absolute top-full left-0 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 translate-y-1.5">
                    <div
                      className={`nav-dropdown rounded-2xl border py-2 shadow-2xl backdrop-blur-xl ${
                        item.megaGrid
                          ? "grid max-h-[400px] min-w-[540px] grid-cols-2 gap-x-1 overflow-y-auto px-1.5"
                          : "min-w-[230px]"
                      }`}
                    >
                      {item.children.map((subItem) => (
                        <Link
                          key={subItem.label}
                          href={subItem.href}
                          className={`nav-dropdown-link group/item flex items-center justify-between rounded-xl px-4 py-2.5 font-normal transition-colors ${
                            item.megaGrid ? "text-[12px]" : "text-[13px]"
                          }`}
                        >
                          <span className="pr-2">{subItem.label}</span>
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 16 16"
                            fill="none"
                            className="shrink-0 -translate-x-1 text-amber-300 opacity-0 transition-all duration-200 group-hover/item:translate-x-0 group-hover/item:opacity-100"
                          >
                            <path
                              d="M3 8h10M10 4.5l3.5 3.5-3.5 3.5"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right Utility Actions (Search, Cart, User Menu / Signin CTA, Mobile Toggle) */}
        <div className="flex items-center gap-2.5 sm:gap-4">
          <ThemeToggle />
          {/* Cart Icon */}
          <Link
            href="/cart"
            title="My Basket"
            className="relative rounded-full p-2 text-gray-200 transition-colors hover:bg-white/10 hover:text-amber-300"
          >
            <svg
              className="size-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <circle
                cx="8"
                cy="21"
                r="1"
              />
              <circle
                cx="19"
                cy="21"
                r="1"
              />
              <path
                d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 grid min-w-4 place-items-center rounded-full bg-amber-400 px-1 text-[10px] font-bold text-gray-950">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Authenticated User Icon + Dropdown OR Signin CTA */}
          {isAuthenticated ? (
            <div
              ref={userMenuRef}
              className="relative"
            >
              <button
                type="button"
                onClick={() => setUserMenuOpen((prev) => !prev)}
                aria-expanded={userMenuOpen}
                aria-haspopup="menu"
                aria-label="User account menu"
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-amber-300/40 bg-white/[0.08] px-3 py-1.5 text-sm font-medium text-white transition-colors hover:border-amber-300 hover:bg-white/[0.14]"
              >
                <span className="flex size-7 items-center justify-center rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-gray-950">
                  <svg
                    className="size-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle
                      cx="12"
                      cy="7"
                      r="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="hidden max-w-[110px] truncate text-xs font-semibold text-amber-200 sm:inline">
                  {userName}
                </span>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  className={`opacity-70 transition-transform duration-200 ${
                    userMenuOpen ? "rotate-180 text-amber-300" : ""
                  }`}
                >
                  <path
                    d="M3 4.5L6 7.5L9 4.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {userMenuOpen && (
                <div
                  role="menu"
                  className="nav-dropdown absolute right-0 mt-2 w-48 rounded-2xl border py-1.5 shadow-2xl backdrop-blur-xl"
                >
                  <div className="border-b border-white/10 px-4 py-2">
                    <p className="truncate text-xs font-semibold text-white">{userName}</p>
                  </div>

                  <Link
                    role="menuitem"
                    href="/kundali"
                    onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2.5 text-xs font-medium text-gray-200 transition-colors hover:bg-white/[0.06] hover:text-amber-300"
                  >
                    <svg
                      className="size-4 text-amber-300"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                    >
                      <rect
                        width="7"
                        height="9"
                        x="3"
                        y="3"
                        rx="1"
                      />
                      <rect
                        width="7"
                        height="5"
                        x="14"
                        y="3"
                        rx="1"
                      />
                      <rect
                        width="7"
                        height="9"
                        x="14"
                        y="12"
                        rx="1"
                      />
                      <rect
                        width="7"
                        height="5"
                        x="3"
                        y="16"
                        rx="1"
                      />
                    </svg>
                    <span>My Kundali</span>
                  </Link>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleLogout}
                    className="flex w-full cursor-pointer items-center gap-2.5 px-4 py-2.5 text-left text-xs font-medium text-rose-300 transition-colors hover:bg-white/[0.06] hover:text-rose-200"
                  >
                    <svg
                      className="size-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                    >
                      <path
                        d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <polyline
                        points="16 17 21 12 16 7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <line
                        x1="21"
                        x2="9"
                        y1="12"
                        y2="12"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={handleOpenSignIn}
              className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-amber-400/50 bg-amber-400/10 text-amber-500 transition-all hover:bg-amber-400/20"
              aria-label="Sign in"
              title="Sign in"
            >
              <svg
                className="size-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path
                  d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"
                  strokeLinecap="round"
                />
                <circle
                  cx="12"
                  cy="7"
                  r="4"
                />
              </svg>
              <span className="sr-only">Sign in</span>
            </button>
          )}

          <Link
            href="/astrologers"
            className="talk-astrologer hidden rounded-full px-4 py-2 text-xs font-extrabold sm:inline-flex lg:px-5 lg:py-2.5 lg:text-sm"
          >
            Talk to Astrologer <span aria-hidden="true">&rarr;</span>
          </Link>

          {/* Mobile/Tablet Hamburger Toggle (matches xl:flex breakpoint) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation"
            className="inline-flex cursor-pointer items-center justify-center rounded-lg p-2 text-gray-200 hover:bg-white/10 hover:text-white xl:hidden"
          >
            {mobileMenuOpen ? (
              <svg
                className="size-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="size-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="site-mobile-nav max-h-[calc(100dvh-73px)] overflow-y-auto border-t px-4 pt-3 pb-6 xl:hidden">
          <ul className="space-y-1">
            {navLinks.map((item) => (
              <li key={item.label}>
                {item.children ? (
                  <div>
                    <button
                      type="button"
                      onClick={() => toggleMobileDropdown(item.label)}
                      className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-medium text-gray-100 hover:bg-white/5 hover:text-amber-300"
                    >
                      <span>{item.label}</span>
                      <svg
                        className={`size-4 transition-transform duration-200 ${
                          openMobileDropdown === item.label
                            ? "rotate-180 text-amber-300"
                            : "opacity-60"
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>

                    {openMobileDropdown === item.label && (
                      <ul
                        className={`mt-1 ml-3 border-l border-white/15 pl-3 ${
                          item.megaGrid ? "grid grid-cols-1 gap-1 sm:grid-cols-2" : "space-y-1"
                        }`}
                      >
                        {item.children.map((subItem) => (
                          <li key={subItem.label}>
                            <Link
                              href={subItem.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="block rounded-lg px-3 py-2 text-xs text-gray-300 transition-colors hover:bg-white/5 hover:text-amber-300"
                            >
                              {subItem.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block rounded-xl px-3 py-2.5 text-sm font-medium text-gray-100 hover:bg-white/5 hover:text-amber-300"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <div className="mt-5 border-t border-white/10 pt-4">
            <Link
              href="/astrologers"
              onClick={() => setMobileMenuOpen(false)}
              className="talk-astrologer mb-3 flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-extrabold"
            >
              Talk to Astrologer <span aria-hidden="true">&rarr;</span>
            </Link>
            {isAuthenticated ? (
              <div className="space-y-2">
                <Link
                  href="/kundali"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex w-full items-center justify-center rounded-xl border border-amber-300/40 bg-white/[0.06] px-5 py-2.5 text-sm font-semibold text-amber-200 transition-colors hover:bg-white/[0.12]"
                >
                  My Kundali
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full cursor-pointer items-center justify-center rounded-xl border border-rose-400/30 bg-rose-500/10 px-5 py-2.5 text-sm font-semibold text-rose-300 transition-colors hover:bg-rose-500/20"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleOpenSignIn}
                className="flex w-full cursor-pointer items-center justify-center rounded-full bg-linear-to-r from-amber-400 to-orange-500 px-5 py-2.5 text-sm font-semibold text-gray-950 shadow-md shadow-amber-500/20"
              >
                Signin
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
