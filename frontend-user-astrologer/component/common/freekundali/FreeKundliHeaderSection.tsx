"use client";

import React, { useState } from "react";
import Link from "next/link";
/* -------------------------------------------------------------------------- */
/* 1. Header of Free Kundali Section                                          */
/* -------------------------------------------------------------------------- */
export function FreeKundliHeaderSection() {
  const [expanded, setExpanded] = React.useState(false);

  return (
    <section
      id="free-kundli-header"
      aria-label="Free Kundli Header"
      className="free-kundli-header relative overflow-hidden pt-[92px] pb-7 text-white max-[820px]:pt-[84px] max-[820px]:pb-5 min-[901px]:min-h-[380px]"
      style={{
        backgroundImage: "url('/astro/bgAstro.png')",
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      {/* Scoped Patrika Scroll & Zodiac Wheel Animations */}
      <style>{`
        @keyframes fkSlowSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes fkFloatBreath {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes fkUnroll {
          from { width: 0px; }
          to { width: 540px; }
        }
        @keyframes fkRollLeft {
          from { transform: translateX(255px); }
          to { transform: translateX(0px); }
        }
        @keyframes fkRollRight {
          from { transform: translateX(-255px); }
          to { transform: translateX(0px); }
        }
        @keyframes fkDrawLine {
          from { stroke-dashoffset: 1; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes fkPopIn {
          0% { opacity: 0; transform: scale(0.75); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes fkHousePulse {
          0%, 100% { opacity: 0.28; }
          50% { opacity: 0.56; }
        }
        @keyframes fkMoteDrift {
          0%, 100% { transform: translateY(0px); opacity: 0.35; }
          50% { transform: translateY(-10px); opacity: 0.95; }
        }
        .fk-wheel-spin {
          animation: fkSlowSpin 120s linear infinite;
        }
        .fk-breath {
          animation: fkFloatBreath 6s ease-in-out infinite;
        }
        .fk-reveal-rect {
          animation: fkUnroll 1.4s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .fk-roller-left {
          animation: fkRollLeft 1.4s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .fk-roller-right {
          animation: fkRollRight 1.4s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .fk-cline {
          fill: none;
          stroke: #8c5818;
          stroke-width: 2.2;
          stroke-linecap: round;
          stroke-linejoin: round;
          stroke-dasharray: 1;
          stroke-dashoffset: 1;
          animation: fkDrawLine 1.5s ease-out 1.1s forwards;
        }
        .fk-num {
          font-size: 13px;
          font-weight: 700;
          fill: #7a4912;
          text-anchor: middle;
          dominant-baseline: central;
          opacity: 0;
          animation: fkPopIn 0.45s ease-out forwards;
        }
        .fk-graha {
          font-size: 16px;
          font-weight: 700;
          fill: #a83218;
          text-anchor: middle;
          dominant-baseline: central;
          opacity: 0;
          animation: fkPopIn 0.5s ease-out forwards;
        }
        .fk-house-glow {
          animation: fkHousePulse 4s ease-in-out infinite;
        }
        .fk-mote {
          animation: fkMoteDrift 4.5s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .fk-wheel-spin,
          .fk-breath,
          .fk-house-glow,
          .fk-mote {
            animation: none !important;
          }
          .fk-reveal-rect {
            animation: none !important;
            width: 540px;
          }
          .fk-roller-left,
          .fk-roller-right {
            animation: none !important;
            transform: none !important;
          }
          .fk-cline {
            animation: none !important;
            stroke-dashoffset: 0;
          }
          .fk-num,
          .fk-graha {
            animation: none !important;
            opacity: 1;
          }
        }
      `}</style>

      {/* Background Rotating Zodiac Wheel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[45%] left-[76.5%] z-0 -translate-x-1/2 -translate-y-1/2 max-[900px]:hidden"
      >
        <img
          alt=""
          src="/astro/astrology-circle-orance-dots-1536x1536.png"
          className="fk-wheel-spin block h-auto w-[clamp(330px,32vw,560px)] max-w-none origin-center opacity-[0.14]"
        />
      </div>

      {/* Dark Cosmic Gradient Overlay */}
      <div
        aria-hidden="true"
        className="free-kundli-overlay pointer-events-none absolute inset-0 z-0"
      />

      <img
        aria-hidden="true"
        src="/astro/star-moon.png"
        alt=""
        className="pointer-events-none absolute top-10 right-[8%] z-[1] w-16 opacity-70 fk-mote sm:w-24"
      />
      <img
        aria-hidden="true"
        src="/astro/comet.png"
        alt=""
        className="pointer-events-none absolute bottom-8 left-[4%] z-[1] w-14 opacity-70 fk-mote sm:w-20"
      />

      {/* Main Hero Container */}
      <div className="relative z-[2] mx-auto flex max-w-[1400px] flex-col items-start px-4 text-left xl:px-8">
        {/* Animated Patrika Parchment Scroll (Right Side on Desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none mt-4 mb-2 w-[260px] self-center min-[901px]:absolute min-[901px]:top-1/2 min-[901px]:right-4 min-[901px]:my-0 min-[901px]:w-[clamp(280px,28vw,390px)] min-[901px]:-translate-y-1/2 xl:right-8"
        >
          <svg
            viewBox="0 0 760 600"
            className="h-auto w-full drop-shadow-[0_18px_36px_rgba(242,194,78,0.14)]"
          >
            <defs>
              <filter
                id="fkRough"
                x="-6%"
                y="-6%"
                width="112%"
                height="112%"
              >
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.014"
                  numOctaves="3"
                  seed="21"
                  result="t"
                />
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="t"
                  scale="7"
                  xChannelSelector="R"
                  yChannelSelector="G"
                />
              </filter>
              <filter
                id="fkSoft"
                x="-40%"
                y="-40%"
                width="180%"
                height="180%"
              >
                <feGaussianBlur stdDeviation="5" />
              </filter>
              <filter
                id="fkSpark"
                x="-120%"
                y="-120%"
                width="340%"
                height="340%"
              >
                <feGaussianBlur stdDeviation="4.5" />
              </filter>
              <linearGradient
                id="fkParch"
                x1="0"
                y1="0"
                x2="0.35"
                y2="1"
              >
                <stop
                  offset="0"
                  stopColor="#fffce4"
                />
                <stop
                  offset="0.5"
                  stopColor="#fef7c8"
                />
                <stop
                  offset="1"
                  stopColor="#fcefa0"
                />
              </linearGradient>
              <radialGradient
                id="fkAge"
                cx="0.5"
                cy="0.46"
                r="0.75"
              >
                <stop
                  offset="0"
                  stopColor="#fffce4"
                  stopOpacity="0.4"
                />
                <stop
                  offset="0.65"
                  stopColor="#fdf3a0"
                  stopOpacity="0"
                />
                <stop
                  offset="1"
                  stopColor="#f2df4a"
                  stopOpacity="0.22"
                />
              </radialGradient>
              <linearGradient
                id="fkRoll"
                x1="0"
                y1="0"
                x2="1"
                y2="0"
              >
                <stop
                  offset="0"
                  stopColor="#4e2f14"
                />
                <stop
                  offset="0.18"
                  stopColor="#7a4420"
                />
                <stop
                  offset="0.5"
                  stopColor="#b06e34"
                />
                <stop
                  offset="0.82"
                  stopColor="#7a4420"
                />
                <stop
                  offset="1"
                  stopColor="#42280f"
                />
              </linearGradient>
              <linearGradient
                id="fkRollCap"
                x1="0"
                y1="0"
                x2="1"
                y2="0"
              >
                <stop
                  offset="0"
                  stopColor="#5c3315"
                />
                <stop
                  offset="0.5"
                  stopColor="#b87a3e"
                />
                <stop
                  offset="1"
                  stopColor="#4e2f14"
                />
              </linearGradient>
              <radialGradient
                id="fkGold"
                cx="0.5"
                cy="0.5"
                r="0.5"
              >
                <stop
                  offset="0"
                  stopColor="#fff2a8"
                />
                <stop
                  offset="0.4"
                  stopColor="#e8c21f"
                />
                <stop
                  offset="1"
                  stopColor="#e8c21f"
                  stopOpacity="0"
                />
              </radialGradient>
              <clipPath id="fkReveal">
                <rect
                  className="fk-reveal-rect"
                  x="110"
                  y="60"
                  width="540"
                  height="480"
                  rx="6"
                />
              </clipPath>
            </defs>

            <g className="fk-breath">
              <g clipPath="url(#fkReveal)">
                <g className="fk-sheet">
                  <rect
                    x="116"
                    y="66"
                    width="528"
                    height="468"
                    rx="8"
                    fill="url(#fkParch)"
                    filter="url(#fkRough)"
                  />
                  <rect
                    x="116"
                    y="66"
                    width="528"
                    height="468"
                    rx="8"
                    fill="url(#fkAge)"
                  />
                  <rect
                    x="119"
                    y="69"
                    width="522"
                    height="462"
                    rx="6"
                    fill="none"
                    stroke="#c8952a"
                    strokeWidth="2"
                    filter="url(#fkRough)"
                  />
                  <polygon
                    className="fk-house-glow"
                    points="380,124 466,210 380,296 294,210"
                    fill="#f4df6a"
                    stroke="#d9b53a"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <polygon
                    className="fk-house-spark"
                    points="380,150 428,210 380,270 332,210"
                    fill="url(#fkGold)"
                    filter="url(#fkSoft)"
                  />
                  <path
                    className="fk-cline fk-l1"
                    pathLength="1"
                    d="M200,120 H560 V480 H200 Z"
                  />
                  <path
                    className="fk-cline fk-l2"
                    pathLength="1"
                    d="M380,120 L560,300 L380,480 L200,300 Z"
                  />
                  <path
                    className="fk-cline fk-l3"
                    pathLength="1"
                    d="M200,120 L560,480"
                  />
                  <path
                    className="fk-cline fk-l4"
                    pathLength="1"
                    d="M560,120 L200,480"
                  />

                  {/* 12 House Numbers */}
                  <text
                    className="fk-mark fk-num"
                    x="380"
                    y="267.6"
                    style={{ animationDelay: "1.8s" }}
                  >
                    1
                  </text>
                  <text
                    className="fk-mark fk-num"
                    x="290"
                    y="184.8"
                    style={{ animationDelay: "1.91s" }}
                  >
                    2
                  </text>
                  <text
                    className="fk-mark fk-num"
                    x="264.8"
                    y="210"
                    style={{ animationDelay: "2.02s" }}
                  >
                    3
                  </text>
                  <text
                    className="fk-mark fk-num"
                    x="347.6"
                    y="300"
                    style={{ animationDelay: "2.13s" }}
                  >
                    4
                  </text>
                  <text
                    className="fk-mark fk-num"
                    x="264.8"
                    y="390"
                    style={{ animationDelay: "2.24s" }}
                  >
                    5
                  </text>
                  <text
                    className="fk-mark fk-num"
                    x="290"
                    y="415.2"
                    style={{ animationDelay: "2.35s" }}
                  >
                    6
                  </text>
                  <text
                    className="fk-mark fk-num"
                    x="380"
                    y="332.4"
                    style={{ animationDelay: "2.46s" }}
                  >
                    7
                  </text>
                  <text
                    className="fk-mark fk-num"
                    x="470"
                    y="415.2"
                    style={{ animationDelay: "2.57s" }}
                  >
                    8
                  </text>
                  <text
                    className="fk-mark fk-num"
                    x="495.2"
                    y="390"
                    style={{ animationDelay: "2.68s" }}
                  >
                    9
                  </text>
                  <text
                    className="fk-mark fk-num"
                    x="412.4"
                    y="300"
                    style={{ animationDelay: "2.79s" }}
                  >
                    10
                  </text>
                  <text
                    className="fk-mark fk-num"
                    x="495.2"
                    y="210"
                    style={{ animationDelay: "2.9s" }}
                  >
                    11
                  </text>
                  <text
                    className="fk-mark fk-num"
                    x="470"
                    y="184.8"
                    style={{ animationDelay: "3.01s" }}
                  >
                    12
                  </text>

                  {/* Navagraha Glyphs */}
                  <text
                    className="fk-mark fk-graha"
                    x="380"
                    y="206.4"
                    style={{ animationDelay: "2.3s" }}
                  >
                    सू
                  </text>
                  <text
                    className="fk-mark fk-graha"
                    x="228.8"
                    y="210"
                    style={{ animationDelay: "2.41s" }}
                  >
                    के
                  </text>
                  <text
                    className="fk-mark fk-graha"
                    x="290"
                    y="300"
                    style={{ animationDelay: "2.52s" }}
                  >
                    चं
                  </text>
                  <text
                    className="fk-mark fk-graha"
                    x="228.8"
                    y="390"
                    style={{ animationDelay: "2.63s" }}
                  >
                    श
                  </text>
                  <text
                    className="fk-mark fk-graha"
                    x="380"
                    y="393.6"
                    style={{ animationDelay: "2.74s" }}
                  >
                    मं
                  </text>
                  <text
                    className="fk-mark fk-graha"
                    x="531.2"
                    y="390"
                    style={{ animationDelay: "2.85s" }}
                  >
                    रा
                  </text>
                  <text
                    className="fk-mark fk-graha"
                    x="470"
                    y="300"
                    style={{ animationDelay: "2.96s" }}
                  >
                    गु
                  </text>
                  <text
                    className="fk-mark fk-graha"
                    x="531.2"
                    y="210"
                    style={{ animationDelay: "3.07s" }}
                  >
                    शु
                  </text>

                  <circle
                    className="fk-spark"
                    cx="380"
                    cy="210"
                    r="9"
                    fill="url(#fkGold)"
                    filter="url(#fkSpark)"
                  />
                </g>
              </g>

              {/* Left Scroll Roller */}
              <g
                className="fk-roller-left"
                opacity="0.72"
              >
                <rect
                  x="106"
                  y="70"
                  width="22"
                  height="460"
                  rx="11"
                  fill="url(#fkRoll)"
                />
                <rect
                  x="100"
                  y="86"
                  width="34"
                  height="14"
                  rx="7"
                  fill="url(#fkRollCap)"
                />
                <rect
                  x="100"
                  y="500"
                  width="34"
                  height="14"
                  rx="7"
                  fill="url(#fkRollCap)"
                />
                <ellipse
                  cx="117"
                  cy="60"
                  rx="15"
                  ry="11"
                  fill="url(#fkRollCap)"
                />
                <ellipse
                  cx="117"
                  cy="540"
                  rx="15"
                  ry="11"
                  fill="url(#fkRollCap)"
                />
                <circle
                  cx="117"
                  cy="48"
                  r="7"
                  fill="url(#fkRollCap)"
                />
                <circle
                  cx="117"
                  cy="552"
                  r="7"
                  fill="url(#fkRollCap)"
                />
              </g>

              {/* Right Scroll Roller */}
              <g
                className="fk-roller-right"
                opacity="0.72"
              >
                <rect
                  x="632"
                  y="70"
                  width="22"
                  height="460"
                  rx="11"
                  fill="url(#fkRoll)"
                />
                <rect
                  x="626"
                  y="86"
                  width="34"
                  height="14"
                  rx="7"
                  fill="url(#fkRollCap)"
                />
                <rect
                  x="626"
                  y="500"
                  width="34"
                  height="14"
                  rx="7"
                  fill="url(#fkRollCap)"
                />
                <ellipse
                  cx="643"
                  cy="60"
                  rx="15"
                  ry="11"
                  fill="url(#fkRollCap)"
                />
                <ellipse
                  cx="643"
                  cy="540"
                  rx="15"
                  ry="11"
                  fill="url(#fkRollCap)"
                />
                <circle
                  cx="643"
                  cy="48"
                  r="7"
                  fill="url(#fkRollCap)"
                />
                <circle
                  cx="643"
                  cy="552"
                  r="7"
                  fill="url(#fkRollCap)"
                />
              </g>

              {/* Ambient Gold Dust Motes */}
              <g fill="#e9cf8a">
                <circle
                  className="fk-mote"
                  cx="260"
                  cy="440"
                  r="2.4"
                  style={{ animationDelay: "0.4s" }}
                />
                <circle
                  className="fk-mote"
                  cx="500"
                  cy="200"
                  r="2"
                  style={{ animationDelay: "2.1s" }}
                />
                <circle
                  className="fk-mote"
                  cx="400"
                  cy="360"
                  r="1.7"
                  style={{ animationDelay: "3.6s" }}
                />
                <circle
                  className="fk-mote"
                  cx="300"
                  cy="180"
                  r="2.1"
                  style={{ animationDelay: "5s" }}
                />
              </g>
            </g>
          </svg>
        </div>

        {/* Breadcrumb Navigation */}
        <div className="mb-[18px] max-[820px]:mb-2">
          <nav
            aria-label="Breadcrumb"
            className="relative mb-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] leading-snug font-semibold tracking-[0.08em] text-white/50 uppercase"
          >
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "BreadcrumbList",
                  itemListElement: [
                    {
                      "@type": "ListItem",
                      position: 1,
                      name: "Home",
                      item: "/",
                    },
                    {
                      "@type": "ListItem",
                      position: 2,
                      name: "Free Kundli",
                      item: "/freekundli",
                    },
                  ],
                }),
              }}
            />
            <Link
              href="/"
              className="text-inherit transition-colors hover:text-amber-300 hover:underline"
            >
              Home
            </Link>
            <span className="flex min-w-0 items-center gap-2">
              <span className="opacity-50">›</span>
              <span className="break-words text-[#E8C470]">Free Kundli</span>
            </span>
          </nav>
        </div>

        {/* Hero Heading */}
        <h1 className="m-0 max-w-[clamp(320px,46vw,780px)] text-[clamp(32px,3.4vw,54px)] leading-[1.18] font-semibold tracking-[-0.02em] text-white max-[900px]:max-w-full [&>span]:bg-[linear-gradient(110deg,#FFE5A0_0%,#F2C24E_55%,#FFC24D_100%)] [&>span]:box-decoration-clone [&>span]:bg-clip-text [&>span]:py-[0.12em] [&>span]:text-transparent">
          Free Kundli Online <span>By Date of Birth</span>
        </h1>

        {/* Expandable Subheading / SEO Copy */}
        <div className="mt-3 max-w-[min(640px,calc(100%-clamp(270px,30vw,380px)))] max-[900px]:max-w-full">
          <div
            className={`text-[15px] leading-[1.65] text-white/72 max-[620px]:text-[14px] ${
              expanded ? "" : "line-clamp-3"
            }`}
          >
            <p className="mb-3 text-justify leading-[1.65]">
              AstroGati&apos;s free online Kundli tool will help you generate a detailed Janam
              Kundli instantly. Based on the principles of Vedic Astrology, this tool provides
              accurate details of the planetary positions, houses, doshas, dashas, nakshatras, etc.,
              in your birth chart. If you are curious about your future or want to work through past
              traumas, this free kundali online tool is the right choice for you.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="mt-1 cursor-pointer border-none bg-transparent p-0 text-[13px] font-semibold text-[#E8C470] transition-colors hover:text-amber-300"
          >
            {expanded ? "Show less" : "...Read more"}
          </button>
        </div>
      </div>
    </section>
  );
}
