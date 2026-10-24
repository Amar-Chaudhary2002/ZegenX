// import { useEffect, useRef, useState } from "react";
// import { Link } from "react-router-dom";

// import heroImage from "../../assets/hero-image.webp";

// export default function Hero() {
//   const sectionRef = useRef(null);
//   const [p, setP] = useState(0);

//   // ============================================================
//   // SCROLL ANIMATION
//   // ============================================================

//   useEffect(() => {
//     const reduceMotion = window.matchMedia(
//       "(prefers-reduced-motion: reduce)",
//     ).matches;

//     if (reduceMotion) {
//       return undefined;
//     }

//     let raf = 0;

//     const onScroll = () => {
//       if (raf) {
//         return;
//       }

//       raf = requestAnimationFrame(() => {
//         raf = 0;

//         const element = sectionRef.current;

//         if (!element) {
//           return;
//         }

//         const rect = element.getBoundingClientRect();
//         const total = rect.height + window.innerHeight;
//         const seen = window.innerHeight - rect.top;

//         setP(Math.min(1, Math.max(0, seen / total)));
//       });
//     };

//     onScroll();

//     window.addEventListener("scroll", onScroll, {
//       passive: true,
//     });

//     return () => {
//       window.removeEventListener("scroll", onScroll);

//       if (raf) {
//         cancelAnimationFrame(raf);
//       }
//     };
//   }, []);

//   // ============================================================
//   // ANIMATION VALUES
//   // ============================================================

//   const glowX = 18 + p * 12;
//   const glowY = 82 - p * 16;
//   const glowA = 0.5 + p * 0.22;
//   const sheen = -20 + p * 140;

//   // ============================================================
//   // RENDER
//   // ============================================================

//   return (
//     <section
//       ref={sectionRef}
//       className="zx-hero"
//       aria-labelledby="hero-title"
//       style={{
//         "--gx": `${glowX}%`,
//         "--gy": `${glowY}%`,
//         "--ga": glowA,
//         "--sheen": `${sheen}%`,
//       }}
//     >
//       {/* ========================================================
//           BACKGROUND LAYERS
//           ======================================================== */}

//       <div className="zx-field" aria-hidden="true" />

//       <div className="zx-glow" aria-hidden="true" />

//       <div className="zx-sheen" aria-hidden="true" />

//       <div className="zx-grain" aria-hidden="true" />

//       <span className="zx-ghost" aria-hidden="true">
//         Z
//       </span>

//       {/* ========================================================
//           HERO CONTENT
//           ======================================================== */}

//       <div className="zx-content">
//         {/* ======================================================
//             LEFT COLUMN
//             ====================================================== */}

//         <div className="zx-copy">
//           <h1 id="hero-title" className="zx-title">
//             Technology &amp; Digital Solutions for Growing Businesses
//           </h1>

//           <p className="zx-sub">
//             ZeGenX helps businesses build, optimize, and scale with web
//             development, custom software, AI solutions, mobile applications, and
//             digital marketing.
//           </p>

//           {/* ====================================================
//               CALL TO ACTIONS
//               ==================================================== */}

//           <div className="zx-cta">
//             <Link to="/contact" className="zx-btn zx-btn--gold">
//               Get started
//             </Link>

//             <Link to="/work" className="zx-btn zx-btn--ghost">
//               View our work
//             </Link>
//           </div>
//         </div>

//         {/* ======================================================
//             HERO IMAGE
//             ====================================================== */}

//         <div className="zx-visual">
//           <img
//             src={heroImage}
//             alt="ZeGenX technology and digital solutions dashboard"
//             className="zx-img"
//             width="860"
//             height="573"
//             fetchPriority="high"
//             decoding="async"
//           />
//         </div>
//       </div>

//       {/* ========================================================
//           HERO STYLES
//           ======================================================== */}

//       <style>{`
//         .zx-hero {
//           --paper: #FBFDFF;
//           --sky: #D2E4F6;
//           --steel: #BAD4F0;
//           --gold: #E7B24C;
//           --gold-lt: #F4D79A;
//           --ink: #12224A;

//           position: relative;
//           width: 100%;
//           min-height: 100svh;
//           overflow: hidden;
//           display: flex;
//           flex-direction: column;
//           background: var(--paper);
//           color: var(--ink);
//           font-family:
//             ui-sans-serif,
//             system-ui,
//             -apple-system,
//             "Segoe UI",
//             sans-serif;
//           isolation: isolate;
//         }

//         /* ======================================================
//            BACKGROUND
//            ====================================================== */

//         .zx-field {
//           position: absolute;
//           inset: 0;
//           z-index: 0;

//           background:
//             radial-gradient(
//               72% 62% at 0% 0%,
//               rgba(210, 228, 246, 0.98) 0%,
//               rgba(210, 228, 246, 0) 60%
//             ),
//             radial-gradient(
//               58% 58% at 100% 10%,
//               rgba(186, 212, 240, 0.82) 0%,
//               rgba(186, 212, 240, 0) 60%
//             ),
//             radial-gradient(
//               60% 55% at 0% 100%,
//               rgba(244, 215, 154, 0.55) 0%,
//               rgba(244, 215, 154, 0) 62%
//             ),
//             radial-gradient(
//               55% 55% at 100% 100%,
//               rgba(231, 178, 76, 0.32) 0%,
//               rgba(231, 178, 76, 0) 60%
//             ),
//             linear-gradient(
//               180deg,
//               #FDFEFF 0%,
//               var(--paper) 55%,
//               #F4F8FD 100%
//             );
//         }

//         .zx-glow {
//           position: absolute;
//           inset: -10%;
//           z-index: 1;
//           pointer-events: none;

//           background:
//             radial-gradient(
//               40% 40% at var(--gx) var(--gy),
//               rgba(
//                 244,
//                 215,
//                 154,
//                 calc(var(--ga) * 0.85)
//               ) 0%,
//               rgba(
//                 231,
//                 178,
//                 76,
//                 calc(var(--ga) * 0.38)
//               ) 32%,
//               rgba(231, 178, 76, 0) 70%
//             );

//           mix-blend-mode: soft-light;
//           transition: background 120ms linear;
//           filter: saturate(1.05);
//         }

//         .zx-sheen {
//           position: absolute;
//           inset: -30% -30%;
//           z-index: 1;
//           pointer-events: none;

//           background:
//             linear-gradient(
//               115deg,
//               transparent 0%,
//               transparent calc(var(--sheen) - 18%),
//               rgba(255, 249, 232, 0.45) var(--sheen),
//               rgba(244, 215, 154, 0.24)
//                 calc(var(--sheen) + 6%),
//               transparent calc(var(--sheen) + 22%),
//               transparent 100%
//             );

//           mix-blend-mode: screen;
//           transition: background 120ms linear;
//         }

//         .zx-grain {
//           position: absolute;
//           inset: 0;
//           z-index: 2;
//           pointer-events: none;
//           opacity: 0.04;
//           mix-blend-mode: multiply;

//           background-image:
//             url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
//         }

//         .zx-ghost {
//           position: absolute;
//           right: -3%;
//           bottom: -14%;
//           z-index: 1;
//           pointer-events: none;
//           user-select: none;

//           font-family:
//             "Cormorant Garamond",
//             Georgia,
//             serif;

//           font-size: 60vh;
//           line-height: 1;
//           font-weight: 500;
//           color: var(--gold);
//           opacity: 0.08;
//         }

//         @media (max-width: 1024px) {
//           .zx-ghost {
//             display: none;
//           }
//         }

//         /* ======================================================
//            TOP ACCENT
//            ====================================================== */

//         .zx-hero::before {
//           content: "";
//           position: absolute;
//           top: 0;
//           left: 0;
//           width: 100%;
//           height: 3px;
//           z-index: 10;

//           background:
//             linear-gradient(
//               90deg,
//               var(--gold) 0%,
//               var(--gold-lt) 42%,
//               transparent 100%
//             );
//         }

//         /* ======================================================
//            CONTENT
//            ====================================================== */

//         .zx-content {
//           position: relative;
//           z-index: 10;

//           flex: 1;
//           width: 100%;
//           max-width: 1320px;

//           margin: 0 auto;

//           padding:
//             clamp(104px, 14vh, 140px)
//             clamp(20px, 5vw, 72px)
//             clamp(40px, 6vh, 72px);

//           display: grid;
//           grid-template-columns: 1fr 1.15fr;
//           align-items: center;
//           gap: clamp(24px, 4vw, 64px);
//         }

//         .zx-copy {
//           padding-left: 0;
//           min-width: 0;
//         }

//         /* ======================================================
//            H1
//            ====================================================== */

//         .zx-title {
//           font-family:
//             "Cormorant Garamond",
//             Georgia,
//             serif;

//           font-weight: 500;
//           line-height: 1.1;
//           letter-spacing: -0.01em;

//           margin: 0 0 18px;

//           max-width: 19ch;

//           font-size: clamp(38px, 4.8vw, 68px);

//           color: var(--ink);
//         }

//         /* ======================================================
//            DESCRIPTION
//            ====================================================== */

//         .zx-sub {
//           font-size: clamp(14px, 1.1vw, 16px);
//           line-height: 1.7;

//           color: rgba(18, 34, 74, 0.70);

//           max-width: 48ch;

//           margin: 0 0 30px;
//         }

//         /* ======================================================
//            CTA
//            ====================================================== */

//         .zx-cta {
//           display: flex;
//           flex-wrap: wrap;
//           gap: 12px;
//         }

//         .zx-btn {
//           display: inline-flex;
//           align-items: center;
//           justify-content: center;

//           font-size: 14px;
//           font-weight: 500;

//           text-decoration: none;

//           padding: 12px 26px;
//           border-radius: 999px;

//           transition:
//             transform 160ms ease,
//             box-shadow 160ms ease,
//             background 160ms ease,
//             border-color 160ms ease;
//         }

//         .zx-btn--gold {
//           color: #2A1E05;
//           border: none;

//           background:
//             linear-gradient(
//               135deg,
//               var(--gold-lt),
//               var(--gold)
//             );

//           box-shadow:
//             0 8px 26px rgba(231, 178, 76, 0.40);
//         }

//         .zx-btn--gold:hover {
//           transform: translateY(-2px);

//           box-shadow:
//             0 12px 32px rgba(231, 178, 76, 0.52);
//         }

//         .zx-btn--ghost {
//           color: var(--ink);

//           background: rgba(255, 255, 255, 0.5);

//           border: 1px solid rgba(18, 34, 74, 0.22);

//           backdrop-filter: blur(4px);
//         }

//         .zx-btn--ghost:hover {
//           transform: translateY(-2px);

//           background: rgba(255, 255, 255, 0.85);

//           border-color: rgba(18, 34, 74, 0.4);
//         }

//         /* ======================================================
//            HERO IMAGE
//            ====================================================== */

//         .zx-visual {
//           display: flex;
//           align-items: center;
//           justify-content: center;

//           min-width: 0;

//           animation:
//             zxFloat 6s ease-in-out infinite;
//         }

//         .zx-img {
//           width: 100%;
//           height: auto;

//           max-width: min(100%, 860px);

//           object-fit: contain;

//           border-radius: 20px;

//           filter:
//             drop-shadow(
//               0 18px 40px rgba(18, 34, 74, 0.12)
//             );

//           -webkit-mask-image:
//             radial-gradient(
//               120% 120% at 50% 50%,
//               #000 62%,
//               transparent 100%
//             ),
//             linear-gradient(
//               to right,
//               transparent 0,
//               #000 7%,
//               #000 93%,
//               transparent 100%
//             ),
//             linear-gradient(
//               to bottom,
//               transparent 0,
//               #000 7%,
//               #000 93%,
//               transparent 100%
//             );

//           -webkit-mask-composite: source-in;

//           mask-image:
//             radial-gradient(
//               120% 120% at 50% 50%,
//               #000 62%,
//               transparent 100%
//             ),
//             linear-gradient(
//               to right,
//               transparent 0,
//               #000 7%,
//               #000 93%,
//               transparent 100%
//             ),
//             linear-gradient(
//               to bottom,
//               transparent 0,
//               #000 7%,
//               #000 93%,
//               transparent 100%
//             );

//           mask-composite: intersect;
//         }

//         @keyframes zxFloat {
//           0%,
//           100% {
//             transform: translateY(0);
//           }

//           50% {
//             transform: translateY(-8px);
//           }
//         }

//         /* ======================================================
//            LARGE DESKTOP
//            ====================================================== */

//         @media (min-width: 1441px) {
//           .zx-img {
//             max-width: min(100%, 960px);
//           }
//         }

//         /* ======================================================
//            TABLET LANDSCAPE
//            ====================================================== */

//         @media (max-width: 1100px) and (min-width: 901px) {
//           .zx-content {
//             grid-template-columns: 1fr 1.05fr;
//             gap: clamp(20px, 3vw, 40px);
//           }

//           .zx-title {
//             font-size: clamp(36px, 4vw, 52px);
//           }
//         }

//         /* ======================================================
//            TABLET + MOBILE
//            ====================================================== */

//         @media (max-width: 900px) {
//           .zx-content {
//             grid-template-columns: 1fr;

//             gap: clamp(28px, 5vw, 44px);

//             padding-top:
//               clamp(96px, 15vh, 140px);

//             text-align: left;
//           }

//           .zx-copy {
//             padding-left: 0;
//           }

//           .zx-title {
//             max-width: 24ch;
//             font-size: clamp(34px, 7vw, 56px);
//           }

//           .zx-sub {
//             font-size: 17px;
//             line-height: 1.65;
//             max-width: 46ch;
//           }

//           .zx-btn {
//             font-size: 15px;
//             padding: 13px 28px;
//           }

//           .zx-visual {
//             order: 2;
//           }

//           .zx-img {
//             width: 100%;
//             max-width: 680px;
//             margin: 0 auto;
//           }
//         }

//         /* ======================================================
//            SMALL PHONES
//            ====================================================== */

//         @media (max-width: 520px) {
//           .zx-title {
//             font-size: clamp(30px, 9vw, 42px);
//             max-width: none;
//           }

//           .zx-sub {
//             font-size: 16px;
//             line-height: 1.6;
//           }

//           .zx-cta {
//             gap: 10px;
//           }

//           .zx-btn {
//             flex: 1 1 auto;
//             text-align: center;
//             font-size: 15px;
//             padding: 13px 24px;
//           }

//           .zx-img {
//             max-width: 100%;
//             border-radius: 16px;
//           }
//         }

//         /* ======================================================
//            ACCESSIBILITY
//            ====================================================== */

//         :focus-visible {
//           outline: 2px solid var(--gold);
//           outline-offset: 3px;
//           border-radius: 6px;
//         }

//         /* ======================================================
//            REDUCED MOTION
//            ====================================================== */

//         @media (prefers-reduced-motion: reduce) {
//           .zx-glow,
//           .zx-sheen {
//             transition: none;
//           }

//           .zx-visual {
//             animation: none;
//           }
//         }
//       `}</style>
//     </section>
//   );
// }

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const TITLE = "Technology & Digital Solutions for Growing Businesses";
const TITLE_WORDS = TITLE.split(" ");

// Deterministic "gold dust" particles (no Math.random, so it is SSR/hydration safe)
const DUST = [
  { l: "4%", s: 6, d: 14, t: 0 },
  { l: "11%", s: 4, d: 18, t: 3 },
  { l: "18%", s: 8, d: 16, t: 6 },
  { l: "26%", s: 5, d: 20, t: 1 },
  { l: "33%", s: 3, d: 15, t: 8 },
  { l: "39%", s: 7, d: 19, t: 4 },
  { l: "45%", s: 4, d: 17, t: 10 },
  { l: "8%", s: 3, d: 21, t: 12 },
  { l: "22%", s: 5, d: 13, t: 9 },
  { l: "36%", s: 6, d: 22, t: 2 },
];

// Code lines typed inside the editor card: [token class, text]
const CODE_LINES = [
  [
    ["k", "const "],
    ["v", "site"],
    ["p", " = "],
    ["f", "build"],
    ["p", "({"],
  ],
  [
    ["p", "  "],
    ["v", "speed"],
    ["p", ": "],
    ["s", "'fast'"],
    ["p", ","],
  ],
  [
    ["p", "  "],
    ["v", "seo"],
    ["p", ": "],
    ["k", "true"],
    ["p", ","],
  ],
  [
    ["p", "  "],
    ["v", "ai"],
    ["p", ": "],
    ["s", "'on'"],
    ["p", ","],
  ],
  [["p", "});"]],
  [
    ["f", "deploy"],
    ["p", "("],
    ["v", "site"],
    ["p", ");"],
  ],
];

const BARS = [40, 55, 38, 70, 62, 85, 100];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const CHART_LINE =
  "M4,92 C24,88 34,70 56,72 C80,74 90,92 112,78 C134,64 142,44 164,50 C186,56 196,36 218,30 C240,24 254,34 272,18 C282,10 288,14 296,10";

// ==============================================================
// RIGHT SIDE: fully coded animated scene (replaces the old image)
// ==============================================================

function HeroScene() {
  const stageRef = useRef(null);
  const [traffic, setTraffic] = useState(0);
  const [growth, setGrowth] = useState(0);

  // Count-up numbers
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) {
      setTraffic(12480);
      setGrowth(72);
      return undefined;
    }

    const delay = 1100;
    const duration = 2200;
    let start = null;
    let raf = 0;

    const tick = (now) => {
      if (start === null) {
        start = now;
      }

      const t = Math.min(1, Math.max(0, (now - start - delay) / duration));
      const eased = 1 - Math.pow(1 - t, 3);

      setTraffic(Math.round(12480 * eased));
      setGrowth(Math.round(72 * eased));

      if (t < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
    };
  }, []);

  // Pointer parallax (desktop only)
  useEffect(() => {
    const stage = stageRef.current;

    if (!stage) {
      return undefined;
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;

    if (reduceMotion || !finePointer) {
      return undefined;
    }

    const root = stage.closest("section") || window;
    let raf = 0;

    const onMove = (event) => {
      if (raf) {
        return;
      }

      const { clientX, clientY } = event;

      raf = requestAnimationFrame(() => {
        raf = 0;

        const rect = stage.getBoundingClientRect();
        const nx = (clientX - (rect.left + rect.width / 2)) / rect.width;
        const ny = (clientY - (rect.top + rect.height / 2)) / rect.height;

        stage.style.setProperty(
          "--tx",
          Math.max(-1, Math.min(1, nx)).toFixed(3),
        );
        stage.style.setProperty(
          "--ty",
          Math.max(-1, Math.min(1, ny)).toFixed(3),
        );
      });
    };

    const onLeave = () => {
      stage.style.setProperty("--tx", "0");
      stage.style.setProperty("--ty", "0");
    };

    root.addEventListener("pointermove", onMove, { passive: true });
    root.addEventListener("pointerleave", onLeave);

    return () => {
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);

      if (raf) {
        cancelAnimationFrame(raf);
      }
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className="zs-stage"
      role="img"
      aria-label="Animated preview of a ZeGenX analytics dashboard, mobile app, and code editor"
    >
      <div className="zs-scene" aria-hidden="true">
        {/* ---------- Atmosphere ---------- */}
        <div className="zs-dots" />
        <div className="zs-blob zs-blob--gold" />
        <div className="zs-blob zs-blob--sky" />

        {/* ---------- Main analytics card ---------- */}
        <div
          className="zs-layer zs-l-main"
          style={{ "--d": 12, "--f": "7.5s", "--fd": "0s" }}
        >
          <div className="zs-card zs-card--main" style={{ "--in": "0.5s" }}>
            <div className="zs-head">
              <span className="zs-win">
                <i />
                <i />
                <i />
              </span>
              <span className="zs-title">Website Traffic</span>
              <span className="zs-live">
                <b />
                Live
              </span>
            </div>

            <div className="zs-stat">
              <span className="zs-num">{traffic.toLocaleString("en-US")}</span>
              <span className="zs-trend">
                <svg
                  viewBox="0 0 24 24"
                  width="100%"
                  height="100%"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 17L17 7" />
                  <path d="M8 7h9v9" />
                </svg>
                18.4%
              </span>
            </div>

            <svg className="zs-chart" viewBox="0 0 300 110" fill="none">
              <defs>
                <linearGradient
                  id="zsLine"
                  x1="0"
                  y1="0"
                  x2="300"
                  y2="0"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0" stopColor="#6C9BE6" />
                  <stop offset="0.62" stopColor="#3B6FD0" />
                  <stop offset="1" stopColor="#E7B24C" />
                </linearGradient>
                <linearGradient
                  id="zsArea"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="110"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0" stopColor="#7FA9E8" stopOpacity="0.38" />
                  <stop offset="1" stopColor="#7FA9E8" stopOpacity="0" />
                </linearGradient>
              </defs>

              <g className="zs-grid">
                <line x1="0" y1="25" x2="300" y2="25" />
                <line x1="0" y1="55" x2="300" y2="55" />
                <line x1="0" y1="85" x2="300" y2="85" />
              </g>

              <path
                className="zs-area"
                d={`${CHART_LINE} L296,110 L4,110 Z`}
                fill="url(#zsArea)"
              />

              <path
                className="zs-line"
                d={CHART_LINE}
                pathLength="1"
                stroke="url(#zsLine)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <circle className="zs-halo" cx="296" cy="10" r="9" />
              <circle className="zs-end" cx="296" cy="10" r="4.5" />

              <circle
                className="zs-travel"
                r="4.5"
                fill="#fff"
                stroke="#3B6FD0"
                strokeWidth="2.5"
              >
                <animateMotion
                  dur="2.2s"
                  begin="1.1s"
                  fill="freeze"
                  path={CHART_LINE}
                  calcMode="linear"
                />
              </circle>
            </svg>

            <div className="zs-days">
              {DAYS.map((day) => (
                <span key={day}>{day}</span>
              ))}
            </div>
          </div>
        </div>

        {/* ---------- Phone ---------- */}
        <div
          className="zs-layer zs-l-phone"
          style={{ "--d": 22, "--f": "8.5s", "--fd": "-2s" }}
        >
          <div className="zs-card zs-phone" style={{ "--in": "0.7s" }}>
            <span className="zs-notch" />

            <div className="zs-phone-top">
              <span className="zs-sk zs-sk--w60" />
              <span className="zs-avatar" />
            </div>

            <div className="zs-ringbox">
              <svg viewBox="0 0 100 100" className="zs-ring">
                <defs>
                  <linearGradient id="zsRing" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#F4D79A" />
                    <stop offset="1" stopColor="#E7B24C" />
                  </linearGradient>
                </defs>
                <circle cx="50" cy="50" r="36" className="zs-ring-track" />
                <circle cx="50" cy="50" r="36" className="zs-ring-bar" />
              </svg>
              <div className="zs-ring-text">
                <b>{growth}%</b>
                <span>Growth</span>
              </div>
            </div>

            <div className="zs-rows">
              <div className="zs-row">
                <span className="zs-ico zs-ico--sky" />
                <span className="zs-sk zs-sk--w70" />
              </div>
              <div className="zs-row">
                <span className="zs-ico zs-ico--gold" />
                <span className="zs-sk zs-sk--w55" />
              </div>
              <div className="zs-row">
                <span className="zs-ico zs-ico--ink" />
                <span className="zs-sk zs-sk--w62" />
              </div>
            </div>

            <span className="zs-pill" />
          </div>
        </div>

        {/* ---------- Conversions bars ---------- */}
        <div
          className="zs-layer zs-l-bars"
          style={{ "--d": -8, "--f": "6.5s", "--fd": "-1s" }}
        >
          <div className="zs-card zs-card--bars" style={{ "--in": "0.9s" }}>
            <div className="zs-bars-head">
              <span className="zs-title">Conversions</span>
              <b className="zs-bars-num">4.8%</b>
            </div>
            <div className="zs-bars">
              {BARS.map((h, i) => (
                <span
                  key={i}
                  className={i === BARS.length - 1 ? "is-gold" : undefined}
                  style={{ height: `${h}%`, "--i": i }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ---------- Code editor ---------- */}
        <div
          className="zs-layer zs-l-code"
          style={{ "--d": -14, "--f": "9s", "--fd": "-3s" }}
        >
          <div className="zs-card zs-card--code" style={{ "--in": "1s" }}>
            <div className="zs-code-head">
              <i />
              <i />
              <i />
            </div>
            <pre className="zs-code">
              {CODE_LINES.map((line, index) => {
                const ch = line.reduce(
                  (sum, token) => sum + token[1].length,
                  0,
                );

                return (
                  <span
                    key={index}
                    className="zs-ln"
                    style={{ "--ch": ch, "--li": index }}
                  >
                    {line.map((token, tokenIndex) => (
                      <span key={tokenIndex} className={`t-${token[0]}`}>
                        {token[1]}
                      </span>
                    ))}
                  </span>
                );
              })}
              <span className="zs-caret" />
            </pre>
          </div>
        </div>

        {/* ---------- AI chip ---------- */}
        <div
          className="zs-layer zs-l-ai"
          style={{ "--d": -18, "--f": "7s", "--fd": "-1.5s" }}
        >
          <div className="zs-card zs-chip" style={{ "--in": "1.2s" }}>
            <svg className="zs-spark" viewBox="0 0 24 24">
              <path
                d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2z"
                fill="#E7B24C"
              />
            </svg>
            <span>AI assistant</span>
            <span className="zs-typing">
              <i />
              <i />
              <i />
            </span>
          </div>
        </div>

        {/* ---------- SEO chip ---------- */}
        <div
          className="zs-layer zs-l-seo"
          style={{ "--d": -10, "--f": "8s", "--fd": "-4s" }}
        >
          <div className="zs-card zs-chip" style={{ "--in": "1.35s" }}>
            <b className="zs-seo">SEO</b>
            <span className="zs-rank">
              <svg
                viewBox="0 0 24 24"
                width="100%"
                height="100%"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 19V5" />
                <path d="M5 12l7-7 7 7" />
              </svg>
              #1
            </span>
          </div>
        </div>

        {/* ---------- Lead toast ---------- */}
        <div className="zs-layer zs-l-toast" style={{ "--d": 16 }}>
          <div className="zs-card zs-chip zs-toast">
            <span className="zs-toast-dot" />
            <span className="zs-toast-text">
              <b>+248 new leads</b>
              <em>just now</em>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==============================================================
// HERO
// ==============================================================

export default function Hero() {
  const sectionRef = useRef(null);
  const [p, setP] = useState(0);

  // ============================================================
  // SCROLL ANIMATION
  // ============================================================

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) {
      return undefined;
    }

    let raf = 0;

    const onScroll = () => {
      if (raf) {
        return;
      }

      raf = requestAnimationFrame(() => {
        raf = 0;

        const element = sectionRef.current;

        if (!element) {
          return;
        }

        const rect = element.getBoundingClientRect();
        const total = rect.height + window.innerHeight;
        const seen = window.innerHeight - rect.top;

        setP(Math.min(1, Math.max(0, seen / total)));
      });
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);

      if (raf) {
        cancelAnimationFrame(raf);
      }
    };
  }, []);

  // ============================================================
  // POINTER SPOTLIGHT (desktop only, no re-render)
  // ============================================================

  useEffect(() => {
    const element = sectionRef.current;

    if (!element) {
      return undefined;
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;

    if (reduceMotion || !finePointer) {
      return undefined;
    }

    let raf = 0;

    const onMove = (event) => {
      if (raf) {
        return;
      }

      const { clientX, clientY } = event;

      raf = requestAnimationFrame(() => {
        raf = 0;

        const rect = element.getBoundingClientRect();

        element.style.setProperty("--mx", `${clientX - rect.left}px`);
        element.style.setProperty("--my", `${clientY - rect.top}px`);
        element.style.setProperty("--so", "1");
      });
    };

    const onLeave = () => {
      element.style.setProperty("--so", "0");
    };

    element.addEventListener("pointermove", onMove, { passive: true });
    element.addEventListener("pointerleave", onLeave);

    return () => {
      element.removeEventListener("pointermove", onMove);
      element.removeEventListener("pointerleave", onLeave);

      if (raf) {
        cancelAnimationFrame(raf);
      }
    };
  }, []);

  // ============================================================
  // ANIMATION VALUES
  // ============================================================

  const glowX = 18 + p * 12;
  const glowY = 82 - p * 16;
  const glowA = 0.5 + p * 0.22;
  const sheen = -20 + p * 140;

  // ============================================================
  // RENDER
  // ============================================================

  return (
    <section
      ref={sectionRef}
      className="zx-hero"
      aria-labelledby="hero-title"
      style={{
        "--gx": `${glowX}%`,
        "--gy": `${glowY}%`,
        "--ga": glowA,
        "--sheen": `${sheen}%`,
        "--p": p,
      }}
    >
      {/* ========================================================
          BACKGROUND LAYERS
          ======================================================== */}

      <div className="zx-field" aria-hidden="true" />

      <div className="zx-glow" aria-hidden="true" />

      <div className="zx-sheen" aria-hidden="true" />

      <div className="zx-spot" aria-hidden="true" />

      <div className="zx-grain" aria-hidden="true" />

      <span className="zx-ghost" aria-hidden="true">
        Z
      </span>

      {/* Floating gold dust (left half) */}
      <div className="zx-dust" aria-hidden="true">
        {DUST.map((dot, index) => (
          <span
            key={index}
            style={{
              left: dot.l,
              width: dot.s,
              height: dot.s,
              animationDuration: `${dot.d}s`,
              animationDelay: `${dot.t}s`,
            }}
          />
        ))}
      </div>

      {/* ========================================================
          HERO CONTENT
          ======================================================== */}

      <div className="zx-content">
        {/* ======================================================
            LEFT COLUMN
            ====================================================== */}

        <div className="zx-copy">
          {/* Orbit rings behind the headline */}
          <div className="zx-orbit" aria-hidden="true">
            <span className="zx-ring zx-ring--a" />
            <span className="zx-ring zx-ring--b" />
            <span className="zx-core" />
          </div>

          <h1 id="hero-title" className="zx-title">
            {/* Full text stays in the DOM for screen readers and SEO */}
            <span className="zx-sr">{TITLE}</span>

            <span className="zx-words" aria-hidden="true">
              {TITLE_WORDS.map((word, index) => (
                <span key={`${word}-${index}`}>
                  <span className="zx-w">
                    <span className="zx-wi" style={{ "--i": index }}>
                      {word}
                    </span>
                  </span>
                  {index < TITLE_WORDS.length - 1 ? " " : null}
                </span>
              ))}
            </span>
          </h1>

          <div className="zx-rule" aria-hidden="true">
            <span className="zx-rule-dot" />
          </div>

          <p className="zx-sub">
            ZeGenX helps businesses build, optimize, and scale with web
            development, custom software, AI solutions, mobile applications, and
            digital marketing.
          </p>

          {/* ====================================================
              CALL TO ACTIONS
              ==================================================== */}

          <div className="zx-cta">
            <Link to="/contact" className="zx-btn zx-btn--gold zx-cta-1">
              <span className="zx-btn-label">Get started</span>
              <svg
                className="zx-btn-arrow"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="M13 6l6 6-6 6" />
              </svg>
            </Link>

            <Link to="/work" className="zx-btn zx-btn--ghost zx-cta-2">
              View our work
            </Link>
          </div>
        </div>

        {/* ======================================================
            RIGHT COLUMN: animated scene (replaces the old image)
            ====================================================== */}

        <div className="zx-visual">
          <HeroScene />
        </div>
      </div>

      {/* ========================================================
          HERO STYLES
          ======================================================== */}

      <style>{`
        @property --zx-a {
          syntax: "<angle>";
          inherits: false;
          initial-value: 0deg;
        }

        .zx-hero {
          --paper: #FBFDFF;
          --sky: #D2E4F6;
          --steel: #BAD4F0;
          --gold: #E7B24C;
          --gold-lt: #F4D79A;
          --gold-dk: #B9801A;
          --ink: #12224A;
          --blue: #3B6FD0;
          --ease-out: cubic-bezier(0.2, 0.8, 0.2, 1);
          --spring: cubic-bezier(0.34, 1.56, 0.64, 1);

          position: relative;
          width: 100%;
          min-height: 100svh;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          background: var(--paper);
          color: var(--ink);
          font-family:
            ui-sans-serif,
            system-ui,
            -apple-system,
            "Segoe UI",
            sans-serif;
          isolation: isolate;
        }

        /* ======================================================
           BACKGROUND
           ====================================================== */

        .zx-field {
          position: absolute;
          inset: 0;
          z-index: 0;

          background:
            radial-gradient(
              72% 62% at 0% 0%,
              rgba(210, 228, 246, 0.98) 0%,
              rgba(210, 228, 246, 0) 60%
            ),
            radial-gradient(
              58% 58% at 100% 10%,
              rgba(186, 212, 240, 0.82) 0%,
              rgba(186, 212, 240, 0) 60%
            ),
            radial-gradient(
              60% 55% at 0% 100%,
              rgba(244, 215, 154, 0.55) 0%,
              rgba(244, 215, 154, 0) 62%
            ),
            radial-gradient(
              55% 55% at 100% 100%,
              rgba(231, 178, 76, 0.32) 0%,
              rgba(231, 178, 76, 0) 60%
            ),
            linear-gradient(
              180deg,
              #FDFEFF 0%,
              var(--paper) 55%,
              #F4F8FD 100%
            );
        }

        .zx-glow {
          position: absolute;
          inset: -10%;
          z-index: 1;
          pointer-events: none;

          background:
            radial-gradient(
              40% 40% at var(--gx) var(--gy),
              rgba(
                244,
                215,
                154,
                calc(var(--ga) * 0.85)
              ) 0%,
              rgba(
                231,
                178,
                76,
                calc(var(--ga) * 0.38)
              ) 32%,
              rgba(231, 178, 76, 0) 70%
            );

          mix-blend-mode: soft-light;
          filter: saturate(1.05);
        }

        .zx-sheen {
          position: absolute;
          inset: -30% -30%;
          z-index: 1;
          pointer-events: none;

          background:
            linear-gradient(
              115deg,
              transparent 0%,
              transparent calc(var(--sheen) - 18%),
              rgba(255, 249, 232, 0.45) var(--sheen),
              rgba(244, 215, 154, 0.24)
                calc(var(--sheen) + 6%),
              transparent calc(var(--sheen) + 22%),
              transparent 100%
            );

          mix-blend-mode: screen;
        }

        /* Soft gold light that follows the pointer */
        .zx-spot {
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          opacity: var(--so, 0);
          transition: opacity 500ms ease;

          background:
            radial-gradient(
              340px circle at var(--mx, 30%) var(--my, 40%),
              rgba(244, 215, 154, 0.42) 0%,
              rgba(244, 215, 154, 0.12) 45%,
              rgba(244, 215, 154, 0) 70%
            );
        }

        .zx-grain {
          position: absolute;
          inset: 0;
          z-index: 2;
          pointer-events: none;
          opacity: 0.04;
          mix-blend-mode: multiply;

          background-image:
            url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        }

        .zx-ghost {
          position: absolute;
          right: -3%;
          bottom: -14%;
          z-index: 1;
          pointer-events: none;
          user-select: none;

          font-family:
            "Cormorant Garamond",
            Georgia,
            serif;

          font-size: 60vh;
          line-height: 1;
          font-weight: 500;
          color: var(--gold);
          opacity: 0.08;
        }

        @media (max-width: 1024px) {
          .zx-ghost {
            display: none;
          }
        }

        /* ======================================================
           GOLD DUST
           ====================================================== */

        .zx-dust {
          position: absolute;
          inset: 0;
          z-index: 3;
          pointer-events: none;
          overflow: hidden;
        }

        .zx-dust span {
          position: absolute;
          bottom: -12px;
          border-radius: 50%;
          opacity: 0;

          background:
            radial-gradient(
              circle,
              #fff6d8 0%,
              var(--gold-lt) 45%,
              rgba(231, 178, 76, 0) 72%
            );

          box-shadow: 0 0 12px rgba(231, 178, 76, 0.55);

          animation-name: zxRise;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        }

        @keyframes zxRise {
          0% {
            transform: translate3d(0, 0, 0) scale(0.6);
            opacity: 0;
          }
          15% {
            opacity: 0.9;
          }
          50% {
            transform: translate3d(14px, -45vh, 0) scale(1);
          }
          85% {
            opacity: 0.5;
          }
          100% {
            transform: translate3d(-10px, -95vh, 0) scale(0.7);
            opacity: 0;
          }
        }

        /* ======================================================
           TOP ACCENT
           ====================================================== */

        .zx-hero::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 3px;
          z-index: 10;

          background:
            linear-gradient(
              90deg,
              var(--gold) 0%,
              var(--gold-lt) 42%,
              transparent 100%
            );
        }

        /* ======================================================
           CONTENT
           ====================================================== */

        .zx-content {
          position: relative;
          z-index: 10;

          flex: 1;
          width: 100%;
          max-width: 1320px;

          margin: 0 auto;

          padding:
            clamp(104px, 14vh, 140px)
            clamp(20px, 5vw, 72px)
            clamp(40px, 6vh, 72px);

          display: grid;
          grid-template-columns: 1fr 1.15fr;
          align-items: center;
          gap: clamp(24px, 4vw, 64px);
        }

        .zx-copy {
          position: relative;
          padding-left: 0;
          min-width: 0;

          /* gentle scroll parallax */
          transform: translate3d(
            0,
            calc((var(--p, 0.5) - 0.5) * -40px),
            0
          );
          will-change: transform;
        }

        /* ======================================================
           ORBIT RINGS
           ====================================================== */

        .zx-orbit {
          position: absolute;
          z-index: -1;
          left: -14%;
          top: 46%;
          width: clamp(360px, 40vw, 600px);
          aspect-ratio: 1;
          transform: translateY(-50%);
          pointer-events: none;
          opacity: 0;
          animation: zxFadeIn 1.6s ease 0.3s forwards;
        }

        .zx-ring {
          position: absolute;
          border-radius: 50%;
        }

        .zx-ring--a {
          inset: 0;
          border: 1px dashed rgba(185, 128, 26, 0.38);
          animation: zxSpin 60s linear infinite;
        }

        .zx-ring--b {
          inset: 12%;
          border: 1px solid rgba(18, 34, 74, 0.09);
          animation: zxSpin 90s linear infinite reverse;
        }

        .zx-ring--a::before,
        .zx-ring--b::before {
          content: "";
          position: absolute;
          top: -5px;
          left: 50%;
          width: 10px;
          height: 10px;
          margin-left: -5px;
          border-radius: 50%;
          background: var(--gold);
          box-shadow:
            0 0 0 4px rgba(231, 178, 76, 0.18),
            0 0 18px rgba(231, 178, 76, 0.75);
        }

        .zx-ring--b::before {
          width: 7px;
          height: 7px;
          margin-left: -3.5px;
          top: -3.5px;
          background: var(--steel);
          box-shadow:
            0 0 0 3px rgba(186, 212, 240, 0.3),
            0 0 14px rgba(120, 165, 220, 0.7);
        }

        .zx-core {
          position: absolute;
          inset: 38%;
          border-radius: 50%;

          background:
            radial-gradient(
              circle,
              rgba(244, 215, 154, 0.5) 0%,
              rgba(244, 215, 154, 0) 70%
            );

          animation: zxBreathe 6s ease-in-out infinite;
        }

        @keyframes zxSpin {
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes zxBreathe {
          0%,
          100% {
            transform: scale(0.85);
            opacity: 0.6;
          }
          50% {
            transform: scale(1.25);
            opacity: 1;
          }
        }

        @keyframes zxFadeIn {
          to {
            opacity: 1;
          }
        }

        /* ======================================================
           H1: WORD-BY-WORD REVEAL + GOLD LIGHT WAVE
           ====================================================== */

        .zx-title {
          font-family:
            "Cormorant Garamond",
            Georgia,
            serif;

          font-weight: 500;
          line-height: 1.1;
          letter-spacing: -0.01em;

          margin: 0 0 22px;

          max-width: 19ch;

          font-size: clamp(38px, 4.8vw, 68px);

          color: var(--ink);
        }

        .zx-sr {
          position: absolute;
          width: 1px;
          height: 1px;
          margin: -1px;
          padding: 0;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border: 0;
        }

        .zx-w {
          display: inline-block;
          vertical-align: top;
          overflow: hidden;
          padding: 0.06em 0.04em 0.16em;
          margin: -0.06em -0.04em -0.16em;
        }

        .zx-wi {
          display: inline-block;
          color: var(--ink);
          will-change: transform;

          animation:
            zxWordUp 1s var(--ease-out)
              calc(0.15s + var(--i) * 0.09s) both;
        }

        @keyframes zxWordUp {
          from {
            transform: translate3d(0, 108%, 0) rotate(5deg);
            filter: blur(6px);
            opacity: 0;
          }
          to {
            transform: translate3d(0, 0, 0) rotate(0);
            filter: blur(0);
            opacity: 1;
          }
        }

        /* ======================================================
           GOLD RULE
           ====================================================== */

        .zx-rule {
          position: relative;
          width: clamp(120px, 14vw, 200px);
          height: 2px;
          margin: 0 0 24px;
          border-radius: 2px;
          transform-origin: left center;

          background:
            linear-gradient(
              90deg,
              var(--gold) 0%,
              var(--gold-lt) 60%,
              rgba(244, 215, 154, 0) 100%
            );

          animation: zxRule 1.1s var(--ease-out) 0.95s both;
        }

        .zx-rule-dot {
          position: absolute;
          top: 50%;
          left: 0;
          width: 8px;
          height: 8px;
          margin-top: -4px;
          border-radius: 50%;
          background: var(--gold);

          box-shadow:
            0 0 0 4px rgba(231, 178, 76, 0.18),
            0 0 14px rgba(231, 178, 76, 0.8);

          animation: zxDot 3.4s ease-in-out 2.1s infinite alternate;
        }

        @keyframes zxRule {
          from {
            transform: scaleX(0);
            opacity: 0;
          }
          to {
            transform: scaleX(1);
            opacity: 1;
          }
        }

        @keyframes zxDot {
          from {
            left: 0;
          }
          to {
            left: calc(100% - 8px);
          }
        }

        /* ======================================================
           DESCRIPTION
           ====================================================== */

        .zx-sub {
          font-size: clamp(14px, 1.1vw, 16px);
          line-height: 1.7;

          color: rgba(18, 34, 74, 0.70);

          max-width: 48ch;

          margin: 0 0 30px;

          animation: zxFadeUp 1s var(--ease-out) 1.1s both;
        }

        @keyframes zxFadeUp {
          from {
            opacity: 0;
            transform: translate3d(0, 16px, 0);
            filter: blur(4px);
          }
          to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
            filter: blur(0);
          }
        }

        /* ======================================================
           CTA
           ====================================================== */

        .zx-cta {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        .zx-cta-1 {
          animation: zxPop 0.9s var(--spring) 1.35s both;
        }

        .zx-cta-2 {
          animation: zxPop 0.9s var(--spring) 1.5s both;
        }

        @keyframes zxPop {
          from {
            opacity: 0;
            transform: translate3d(0, 20px, 0) scale(0.92);
          }
          to {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }

        .zx-btn {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;

          font-size: 14px;
          font-weight: 500;

          text-decoration: none;

          padding: 12px 26px;
          border-radius: 999px;

          transition:
            transform 200ms ease,
            box-shadow 200ms ease,
            background 200ms ease,
            border-color 200ms ease;
        }

        .zx-btn-label {
          position: relative;
          z-index: 1;
        }

        .zx-btn-arrow {
          position: relative;
          z-index: 1;
          transition: transform 260ms var(--ease-out);
        }

        .zx-btn--gold:hover .zx-btn-arrow {
          transform: translateX(4px);
        }

        .zx-btn--gold {
          overflow: hidden;
          color: #2A1E05;
          border: none;

          background:
            linear-gradient(
              135deg,
              var(--gold-lt),
              var(--gold)
            );

          box-shadow:
            0 8px 26px rgba(231, 178, 76, 0.40);
        }

        /* light streak that glides across the gold button */
        .zx-btn--gold::after {
          content: "";
          position: absolute;
          top: 0;
          left: -70%;
          width: 40%;
          height: 100%;
          pointer-events: none;
          transform: skewX(-22deg);

          background:
            linear-gradient(
              90deg,
              rgba(255, 255, 255, 0) 0%,
              rgba(255, 255, 255, 0.6) 50%,
              rgba(255, 255, 255, 0) 100%
            );

          animation: zxBtnShine 5s ease-in-out 2.6s infinite;
        }

        @keyframes zxBtnShine {
          0% {
            left: -70%;
          }
          35%,
          100% {
            left: 140%;
          }
        }

        .zx-btn--gold:hover {
          transform: translateY(-2px);

          box-shadow:
            0 12px 32px rgba(231, 178, 76, 0.52);
        }

        .zx-btn--ghost {
          color: var(--ink);

          background: rgba(255, 255, 255, 0.5);

          border: 1px solid rgba(18, 34, 74, 0.22);

          backdrop-filter: blur(4px);
        }

        /* rotating gold border on hover */
        .zx-btn--ghost::before {
          content: "";
          position: absolute;
          inset: -1px;
          border-radius: inherit;
          padding: 1px;
          pointer-events: none;
          opacity: 0;
          transition: opacity 250ms ease;

          background:
            conic-gradient(
              from var(--zx-a),
              rgba(231, 178, 76, 0) 0%,
              rgba(231, 178, 76, 0) 62%,
              var(--gold) 84%,
              var(--gold-lt) 92%,
              rgba(231, 178, 76, 0) 100%
            );

          -webkit-mask:
            linear-gradient(#000 0 0) content-box,
            linear-gradient(#000 0 0);
          -webkit-mask-composite: xor;
          mask:
            linear-gradient(#000 0 0) content-box exclude,
            linear-gradient(#000 0 0);

          animation: zxAngle 2.4s linear infinite;
        }

        .zx-btn--ghost:hover::before {
          opacity: 1;
        }

        @keyframes zxAngle {
          to {
            --zx-a: 360deg;
          }
        }

        .zx-btn--ghost:hover {
          transform: translateY(-2px);

          background: rgba(255, 255, 255, 0.85);

          border-color: rgba(18, 34, 74, 0.12);
        }

        /* ======================================================
           RIGHT SIDE: ANIMATED SCENE
           ====================================================== */

        .zx-visual {
          display: flex;
          align-items: center;
          justify-content: center;
          min-width: 0;
        }

        .zs-stage {
          --tx: 0;
          --ty: 0;

          position: relative;
          width: 100%;
          max-width: 660px;
          aspect-ratio: 640 / 560;
          container-type: inline-size;
        }

        .zs-scene {
          --u: 1cqw;
          position: absolute;
          inset: 0;
        }

        /* ---------- atmosphere ---------- */

        .zs-dots {
          position: absolute;
          inset: -4% -4%;
          background-image:
            radial-gradient(
              rgba(18, 34, 74, 0.16) 1px,
              transparent 1.4px
            );
          background-size: 22px 22px;

          -webkit-mask-image:
            radial-gradient(
              closest-side,
              #000 30%,
              transparent 100%
            );
          mask-image:
            radial-gradient(
              closest-side,
              #000 30%,
              transparent 100%
            );

          opacity: 0;
          animation: zxFadeIn 1.4s ease 0.2s forwards;
        }

        .zs-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(46px);
          pointer-events: none;
        }

        .zs-blob--gold {
          width: 46%;
          height: 46%;
          right: 2%;
          top: 14%;
          background: rgba(244, 215, 154, 0.85);
          animation: zsDrift 11s ease-in-out infinite alternate;
        }

        .zs-blob--sky {
          width: 52%;
          height: 52%;
          left: 0;
          bottom: 4%;
          background: rgba(150, 190, 240, 0.6);
          animation: zsDrift 13s ease-in-out -4s infinite alternate-reverse;
        }

        @keyframes zsDrift {
          from {
            transform: translate3d(0, 0, 0) scale(1);
          }
          to {
            transform: translate3d(5%, -6%, 0) scale(1.12);
          }
        }

        /* ---------- layers: pointer parallax + idle float ---------- */

        .zs-layer {
          position: absolute;

          translate:
            calc(var(--tx, 0) * var(--d, 0) * 1px)
            calc(var(--ty, 0) * var(--d, 0) * 1px);
          transition: translate 450ms var(--ease-out);

          animation: zsFloat var(--f, 8s) ease-in-out var(--fd, 0s) infinite;
        }

        @keyframes zsFloat {
          0%,
          100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(0, -7px, 0);
          }
        }

        .zs-l-main  { left: 2%;  top: 16%; width: 62%; height: 54%; }
        .zs-l-phone { left: 63%; top: 3%;  width: 33%; height: 71%; }
        .zs-l-bars  { left: 2%;  top: 75%; width: 32%; height: 23%; }
        .zs-l-code  { left: 36%; top: 73%; width: 29%; height: 25%; }
        .zs-l-ai    { left: 2%;  top: 3%; }
        .zs-l-seo   { left: 33%; top: 5%; }
        .zs-l-toast { left: 67%; top: 81%; width: 31%; }

        /* ---------- glass card base ---------- */

        .zs-card {
          position: relative;
          width: 100%;
          height: 100%;
          box-sizing: border-box;
          border-radius: calc(var(--u) * 2.6);
          background: rgba(255, 255, 255, 0.8);
          border: 1px solid rgba(255, 255, 255, 0.95);
          -webkit-backdrop-filter: blur(14px);
          backdrop-filter: blur(14px);

          box-shadow:
            0 calc(var(--u) * 3.6) calc(var(--u) * 9) rgba(18, 34, 74, 0.14),
            0 2px 6px rgba(18, 34, 74, 0.06),
            inset 0 1px 0 rgba(255, 255, 255, 0.9);

          color: var(--ink);

          animation: zsIn 1s var(--spring) var(--in, 0.5s) both;
        }

        @keyframes zsIn {
          from {
            opacity: 0;
            transform: translate3d(0, 34px, 0) scale(0.92);
            filter: blur(8px);
          }
          to {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
            filter: blur(0);
          }
        }

        .zs-title {
          font-size: calc(var(--u) * 1.9);
          font-weight: 600;
          letter-spacing: 0.005em;
          color: rgba(18, 34, 74, 0.82);
          white-space: nowrap;
        }

        /* ---------- main analytics card ---------- */

        .zs-card--main {
          padding: calc(var(--u) * 2.3) calc(var(--u) * 2.6);
          display: flex;
          flex-direction: column;
          gap: calc(var(--u) * 1.2);
        }

        .zs-head {
          display: flex;
          align-items: center;
          gap: calc(var(--u) * 1.5);
        }

        .zs-win {
          display: inline-flex;
          gap: calc(var(--u) * 0.6);
        }

        .zs-win i {
          width: calc(var(--u) * 1);
          height: calc(var(--u) * 1);
          border-radius: 50%;
          background: rgba(18, 34, 74, 0.16);
        }

        .zs-win i:first-child {
          background: var(--gold);
        }

        .zs-live {
          margin-left: auto;
          display: inline-flex;
          align-items: center;
          gap: calc(var(--u) * 0.7);
          font-size: calc(var(--u) * 1.5);
          font-weight: 600;
          color: var(--gold-dk);
          background: rgba(231, 178, 76, 0.16);
          padding: calc(var(--u) * 0.5) calc(var(--u) * 1.3);
          border-radius: 999px;
        }

        .zs-live b {
          width: calc(var(--u) * 0.9);
          height: calc(var(--u) * 0.9);
          border-radius: 50%;
          background: var(--gold);
          animation: zsPulse 1.8s ease-in-out infinite;
        }

        @keyframes zsPulse {
          0%,
          100% {
            box-shadow: 0 0 0 0 rgba(231, 178, 76, 0.6);
          }
          50% {
            box-shadow: 0 0 0 calc(var(--u) * 0.9) rgba(231, 178, 76, 0);
          }
        }

        .zs-stat {
          display: flex;
          align-items: baseline;
          gap: calc(var(--u) * 1.4);
        }

        .zs-num {
          font-family:
            "Cormorant Garamond",
            Georgia,
            serif;
          font-size: calc(var(--u) * 6);
          font-weight: 600;
          line-height: 1;
          letter-spacing: -0.01em;
          font-variant-numeric: tabular-nums;
          min-width: calc(var(--u) * 17);
        }

        .zs-trend {
          display: inline-flex;
          align-items: center;
          gap: calc(var(--u) * 0.3);
          font-size: calc(var(--u) * 1.6);
          font-weight: 600;
          color: #1E8E5A;
          background: rgba(30, 142, 90, 0.12);
          padding: calc(var(--u) * 0.5) calc(var(--u) * 1.1);
          border-radius: 999px;
        }

        .zs-trend svg {
          width: calc(var(--u) * 1.6);
          height: calc(var(--u) * 1.6);
        }

        .zs-chart {
          width: 100%;
          height: auto;
          overflow: visible;
          flex: 1;
          min-height: 0;
        }

        .zs-grid line {
          stroke: rgba(18, 34, 74, 0.09);
          stroke-width: 1;
          stroke-dasharray: 3 5;
        }

        .zs-line {
          stroke-dasharray: 1 1;
          stroke-dashoffset: 1;
          animation: zsDraw 2.2s linear 1.1s forwards;
          filter: drop-shadow(0 4px 6px rgba(59, 111, 208, 0.28));
        }

        .zs-area {
          opacity: 0;
          animation: zxFadeIn 2.2s ease 1.1s forwards;
        }

        @keyframes zsDraw {
          to {
            stroke-dashoffset: 0;
          }
        }

        .zs-end {
          fill: var(--gold);
          stroke: #fff;
          stroke-width: 2.5;
          opacity: 0;
          animation: zxFadeIn 0.4s ease 3.2s forwards;
        }

        .zs-halo {
          fill: rgba(231, 178, 76, 0.35);
          opacity: 0;
          transform-box: fill-box;
          transform-origin: center;
          animation:
            zxFadeIn 0.4s ease 3.2s forwards,
            zsHalo 2.2s ease-out 3.2s infinite;
        }

        @keyframes zsHalo {
          0% {
            transform: scale(0.6);
          }
          100% {
            transform: scale(2.2);
            opacity: 0;
          }
        }

        .zs-days {
          display: flex;
          justify-content: space-between;
          font-size: calc(var(--u) * 1.35);
          color: rgba(18, 34, 74, 0.45);
        }

        /* ---------- phone ---------- */

        .zs-phone {
          padding: calc(var(--u) * 3) calc(var(--u) * 2.2) calc(var(--u) * 2.2);
          border-radius: calc(var(--u) * 4.4);
          border: calc(var(--u) * 0.7) solid var(--ink);
          background: linear-gradient(180deg, #FFFFFF 0%, #F3F7FD 100%);
          display: flex;
          flex-direction: column;
          gap: calc(var(--u) * 1.8);
          overflow: hidden;
        }

        .zs-notch {
          position: absolute;
          top: calc(var(--u) * 0.9);
          left: 50%;
          width: 28%;
          height: calc(var(--u) * 1.5);
          margin-left: -14%;
          border-radius: 999px;
          background: var(--ink);
        }

        .zs-phone-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: calc(var(--u) * 1.2);
        }

        .zs-avatar {
          width: calc(var(--u) * 3.4);
          height: calc(var(--u) * 3.4);
          border-radius: 50%;
          background: linear-gradient(135deg, var(--gold-lt), var(--gold));
        }

        .zs-sk {
          display: block;
          height: calc(var(--u) * 1.2);
          border-radius: 999px;
          background:
            linear-gradient(
              90deg,
              #E6EEF8 0%,
              #F7FAFE 50%,
              #E6EEF8 100%
            );
          background-size: 220% 100%;
          animation: zsShimmer 2.4s linear infinite;
        }

        .zs-sk--w55 { width: 55%; }
        .zs-sk--w60 { width: 60%; }
        .zs-sk--w62 { width: 62%; }
        .zs-sk--w70 { width: 70%; }

        @keyframes zsShimmer {
          from {
            background-position: 120% 0;
          }
          to {
            background-position: -120% 0;
          }
        }

        .zs-ringbox {
          position: relative;
          align-self: center;
          width: 66%;
          aspect-ratio: 1;
          margin: calc(var(--u) * 0.4) 0;
        }

        .zs-ring {
          width: 100%;
          height: 100%;
          overflow: visible;
          filter: drop-shadow(0 6px 10px rgba(231, 178, 76, 0.35));
        }

        .zs-ring-track {
          fill: none;
          stroke: #E6EEF8;
          stroke-width: 9;
        }

        .zs-ring-bar {
          fill: none;
          stroke: url(#zsRing);
          stroke-width: 9;
          stroke-linecap: round;
          stroke-dasharray: 226.2;
          stroke-dashoffset: 226.2;
          transform: rotate(-90deg);
          transform-box: fill-box;
          transform-origin: center;
          animation: zsRing 2.2s var(--ease-out) 1.1s forwards;
        }

        @keyframes zsRing {
          to {
            stroke-dashoffset: 63.3;
          }
        }

        .zs-ring-text {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          line-height: 1.1;
        }

        .zs-ring-text b {
          font-size: calc(var(--u) * 3.6);
          font-weight: 700;
          font-variant-numeric: tabular-nums;
        }

        .zs-ring-text span {
          font-size: calc(var(--u) * 1.4);
          color: rgba(18, 34, 74, 0.5);
        }

        .zs-rows {
          display: flex;
          flex-direction: column;
          gap: calc(var(--u) * 1.4);
        }

        .zs-row {
          display: flex;
          align-items: center;
          gap: calc(var(--u) * 1.3);
        }

        .zs-ico {
          flex: none;
          width: calc(var(--u) * 3);
          height: calc(var(--u) * 3);
          border-radius: calc(var(--u) * 1);
        }

        .zs-ico--sky  { background: linear-gradient(135deg, #BAD4F0, #7FA9E8); }
        .zs-ico--gold { background: linear-gradient(135deg, var(--gold-lt), var(--gold)); }
        .zs-ico--ink  { background: linear-gradient(135deg, #3C5088, var(--ink)); }

        .zs-pill {
          margin-top: auto;
          height: calc(var(--u) * 3.4);
          border-radius: 999px;
          background: linear-gradient(135deg, var(--gold-lt), var(--gold));
          box-shadow: 0 calc(var(--u) * 1) calc(var(--u) * 2.4) rgba(231, 178, 76, 0.45);
          animation: zsBreath 3.2s ease-in-out infinite;
        }

        @keyframes zsBreath {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.04);
          }
        }

        /* ---------- conversions bars ---------- */

        .zs-card--bars {
          padding: calc(var(--u) * 2) calc(var(--u) * 2.2);
          display: flex;
          flex-direction: column;
          gap: calc(var(--u) * 1.2);
        }

        .zs-bars-head {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
        }

        .zs-bars-num {
          font-size: calc(var(--u) * 2.2);
          font-weight: 700;
          font-variant-numeric: tabular-nums;
        }

        .zs-bars {
          flex: 1;
          min-height: 0;
          display: flex;
          align-items: flex-end;
          gap: calc(var(--u) * 0.9);
        }

        .zs-bars span {
          flex: 1;
          border-radius: calc(var(--u) * 0.6) calc(var(--u) * 0.6) calc(var(--u) * 0.3) calc(var(--u) * 0.3);
          background: linear-gradient(180deg, #8FB4EC, #5C8FE0);
          transform-origin: bottom;
          animation: zsGrow 0.9s var(--spring) calc(1.4s + var(--i) * 0.09s) both;
        }

        .zs-bars span.is-gold {
          background: linear-gradient(180deg, var(--gold-lt), var(--gold));
          box-shadow: 0 0 calc(var(--u) * 2) rgba(231, 178, 76, 0.55);
        }

        @keyframes zsGrow {
          from {
            transform: scaleY(0);
          }
          to {
            transform: scaleY(1);
          }
        }

        /* ---------- code editor ---------- */

        .zs-card--code {
          padding: calc(var(--u) * 1.8) calc(var(--u) * 2);
          background:
            linear-gradient(
              160deg,
              #1A2D63 0%,
              #0F1D44 100%
            );
          border-color: rgba(255, 255, 255, 0.12);
          color: #DCE7FA;
          overflow: hidden;
        }

        .zs-code-head {
          display: flex;
          gap: calc(var(--u) * 0.7);
          margin-bottom: calc(var(--u) * 1.4);
        }

        .zs-code-head i {
          width: calc(var(--u) * 1);
          height: calc(var(--u) * 1);
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.22);
        }

        .zs-code-head i:first-child {
          background: var(--gold);
        }

        .zs-code {
          margin: 0;
          font-family:
            ui-monospace,
            SFMono-Regular,
            Menlo,
            Consolas,
            monospace;
          font-size: calc(var(--u) * 1.75);
          line-height: 1.55;
        }

        .zs-ln {
          display: block;
          width: 0;
          overflow: hidden;
          white-space: pre;

          animation:
            zsType 10s steps(var(--ch), end)
            calc(1.4s + var(--li) * 0.8s) infinite;
        }

        @keyframes zsType {
          0% {
            width: 0;
          }
          20%,
          88% {
            width: calc(var(--ch) * 1ch);
          }
          100% {
            width: 0;
          }
        }

        .t-k { color: #F4D79A; }
        .t-v { color: #BAD4F0; }
        .t-f { color: #8FB4EC; }
        .t-s { color: #E7B24C; }
        .t-p { color: rgba(220, 231, 250, 0.7); }

        .zs-caret {
          display: inline-block;
          width: 0.55ch;
          height: 1.15em;
          vertical-align: -0.2em;
          background: var(--gold);
          animation: zsBlink 1s steps(1) infinite;
        }

        @keyframes zsBlink {
          50% {
            opacity: 0;
          }
        }

        /* ---------- chips ---------- */

        .zs-chip {
          width: auto;
          height: auto;
          display: inline-flex;
          align-items: center;
          gap: calc(var(--u) * 1.3);
          padding: calc(var(--u) * 1.4) calc(var(--u) * 2.2);
          border-radius: 999px;
          font-size: calc(var(--u) * 1.9);
          font-weight: 600;
          white-space: nowrap;
        }

        .zs-spark {
          width: calc(var(--u) * 2.6);
          height: calc(var(--u) * 2.6);
          animation: zsTwinkle 3.2s ease-in-out infinite;
        }

        @keyframes zsTwinkle {
          0%,
          100% {
            transform: rotate(0) scale(1);
          }
          50% {
            transform: rotate(90deg) scale(1.2);
          }
        }

        .zs-typing {
          display: inline-flex;
          gap: calc(var(--u) * 0.5);
          margin-left: calc(var(--u) * 0.2);
        }

        .zs-typing i {
          width: calc(var(--u) * 0.8);
          height: calc(var(--u) * 0.8);
          border-radius: 50%;
          background: var(--blue);
          animation: zsBounce 1.2s ease-in-out infinite;
        }

        .zs-typing i:nth-child(2) { animation-delay: 0.15s; }
        .zs-typing i:nth-child(3) { animation-delay: 0.3s; }

        @keyframes zsBounce {
          0%,
          60%,
          100% {
            transform: translateY(0);
            opacity: 0.4;
          }
          30% {
            transform: translateY(calc(var(--u) * -0.8));
            opacity: 1;
          }
        }

        .zs-seo {
          font-size: calc(var(--u) * 2.4);
          font-weight: 800;
          letter-spacing: -0.01em;
          color: var(--blue);
        }

        .zs-rank {
          display: inline-flex;
          align-items: center;
          gap: calc(var(--u) * 0.3);
          font-size: calc(var(--u) * 1.7);
          font-weight: 700;
          color: #2A1E05;
          background: linear-gradient(135deg, var(--gold-lt), var(--gold));
          padding: calc(var(--u) * 0.5) calc(var(--u) * 1.3);
          border-radius: 999px;
          animation: zsNudge 3.6s ease-in-out infinite;
        }

        .zs-rank svg {
          width: calc(var(--u) * 1.6);
          height: calc(var(--u) * 1.6);
        }

        @keyframes zsNudge {
          0%,
          70%,
          100% {
            transform: translateY(0);
          }
          80% {
            transform: translateY(calc(var(--u) * -0.7));
          }
          90% {
            transform: translateY(0);
          }
        }

        /* ---------- toast (slides in and out on a loop) ---------- */

        .zs-toast {
          width: 100%;
          box-sizing: border-box;
          border-radius: calc(var(--u) * 2.4);
          animation: zsToast 9s var(--ease-out) 3.4s infinite;
          opacity: 0;
        }

        .zs-toast-dot {
          flex: none;
          width: calc(var(--u) * 3.6);
          height: calc(var(--u) * 3.6);
          border-radius: 50%;
          background: linear-gradient(135deg, #8FB4EC, var(--blue));
          box-shadow: 0 0 0 calc(var(--u) * 0.6) rgba(59, 111, 208, 0.15);
        }

        .zs-toast-text {
          display: flex;
          flex-direction: column;
          line-height: 1.25;
        }

        .zs-toast-text b {
          font-size: calc(var(--u) * 1.8);
        }

        .zs-toast-text em {
          font-style: normal;
          font-weight: 500;
          font-size: calc(var(--u) * 1.35);
          color: rgba(18, 34, 74, 0.5);
        }

        @keyframes zsToast {
          0% {
            opacity: 0;
            transform: translate3d(40px, 0, 0) scale(0.94);
          }
          8%,
          70% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
          80%,
          100% {
            opacity: 0;
            transform: translate3d(-30px, 0, 0) scale(0.96);
          }
        }

        /* ======================================================
           LARGE DESKTOP
           ====================================================== */

        @media (min-width: 1441px) {
          .zs-stage {
            max-width: 720px;
          }
        }

        /* ======================================================
           TABLET LANDSCAPE
           ====================================================== */

        @media (max-width: 1100px) and (min-width: 901px) {
          .zx-content {
            grid-template-columns: 1fr 1.05fr;
            gap: clamp(20px, 3vw, 40px);
          }

          .zx-title {
            font-size: clamp(36px, 4vw, 52px);
          }
        }

        /* ======================================================
           TABLET + MOBILE
           ====================================================== */

        @media (max-width: 900px) {
          .zx-content {
            grid-template-columns: 1fr;

            gap: clamp(28px, 5vw, 44px);

            padding-top:
              clamp(96px, 15vh, 140px);

            text-align: left;
          }

          .zx-copy {
            padding-left: 0;
            transform: none;
          }

          .zx-orbit {
            left: -30%;
            width: clamp(300px, 80vw, 480px);
            opacity: 0.7;
          }

          .zx-title {
            max-width: 24ch;
            font-size: clamp(34px, 7vw, 56px);
          }

          .zx-sub {
            font-size: 17px;
            line-height: 1.65;
            max-width: 46ch;
          }

          .zx-btn {
            font-size: 15px;
            padding: 13px 28px;
          }

          .zx-visual {
            order: 2;
          }

          .zs-stage {
            max-width: 600px;
            margin: 0 auto;
          }
        }

        /* ======================================================
           SMALL PHONES
           ====================================================== */

        @media (max-width: 520px) {
          .zx-title {
            font-size: clamp(30px, 9vw, 42px);
            max-width: none;
          }

          .zx-sub {
            font-size: 16px;
            line-height: 1.6;
          }

          .zx-cta {
            gap: 10px;
          }

          .zx-btn {
            flex: 1 1 auto;
            text-align: center;
            font-size: 15px;
            padding: 13px 24px;
          }

          .zs-blob {
            filter: blur(30px);
          }
        }

        /* ======================================================
           ACCESSIBILITY
           ====================================================== */

        .zx-hero :focus-visible {
          outline: 2px solid var(--gold);
          outline-offset: 3px;
          border-radius: 6px;
        }

        /* ======================================================
           REDUCED MOTION
           ====================================================== */

        @media (prefers-reduced-motion: reduce) {
          .zx-copy {
            transform: none;
          }

          .zx-wi,
          .zx-rule,
          .zx-rule-dot,
          .zx-sub,
          .zx-cta-1,
          .zx-cta-2,
          .zx-btn--gold::after,
          .zx-btn--ghost::before,
          .zx-ring,
          .zx-core,
          .zx-orbit,
          .zs-dots,
          .zs-blob,
          .zs-layer,
          .zs-card,
          .zs-live b,
          .zs-line,
          .zs-area,
          .zs-end,
          .zs-halo,
          .zs-ring-bar,
          .zs-sk,
          .zs-pill,
          .zs-bars span,
          .zs-ln,
          .zs-caret,
          .zs-spark,
          .zs-typing i,
          .zs-rank {
            animation: none;
          }

          .zs-line {
            stroke-dashoffset: 0;
          }

          .zs-ring-bar {
            stroke-dashoffset: 63.3;
          }

          .zs-ln {
            width: calc(var(--ch) * 1ch);
          }

          .zs-toast {
            animation: none;
            opacity: 1;
          }

          .zs-travel {
            display: none;
          }

          .zx-orbit {
            opacity: 1;
          }

          .zx-dust,
          .zx-spot {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
