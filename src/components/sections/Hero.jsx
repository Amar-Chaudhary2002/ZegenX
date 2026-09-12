import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import heroImage from "../../assets/hero-image.webp";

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
      }}
    >
      {/* ========================================================
          BACKGROUND LAYERS
          ======================================================== */}

      <div className="zx-field" aria-hidden="true" />

      <div className="zx-glow" aria-hidden="true" />

      <div className="zx-sheen" aria-hidden="true" />

      <div className="zx-grain" aria-hidden="true" />

      <span className="zx-ghost" aria-hidden="true">
        Z
      </span>

      {/* ========================================================
          HERO CONTENT
          ======================================================== */}

      <div className="zx-content">
        {/* ======================================================
            LEFT COLUMN
            ====================================================== */}

        <div className="zx-copy">
          <p className="zx-eyebrow">
            Growth, built with <span className="zx-accent">intention.</span>
          </p>

          <h1 id="hero-title" className="zx-title">
            Technology &amp; Digital Solutions for Growing Businesses
          </h1>

          <p className="zx-sub">
            ZeGenX helps businesses build, optimize, and scale with web
            development, custom software, AI solutions, mobile applications, and
            digital marketing.
          </p>

          {/* ====================================================
              CALL TO ACTIONS
              ==================================================== */}

          <div className="zx-cta">
            <Link to="/contact" className="zx-btn zx-btn--gold">
              Get started
            </Link>

            <Link to="/work" className="zx-btn zx-btn--ghost">
              View our work
            </Link>
          </div>
        </div>

        {/* ======================================================
            HERO IMAGE
            ====================================================== */}

        <div className="zx-visual">
          <img
            src={heroImage}
            alt="ZeGenX technology and digital solutions dashboard"
            className="zx-img"
            width="860"
            height="573"
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </div>

      {/* ========================================================
          HERO STYLES
          ======================================================== */}

      <style>{`
        .zx-hero {
          --paper: #FBFDFF;
          --sky: #D2E4F6;
          --steel: #BAD4F0;
          --gold: #E7B24C;
          --gold-lt: #F4D79A;
          --ink: #12224A;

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
          transition: background 120ms linear;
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
          transition: background 120ms linear;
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
            clamp(80px, 12vh, 120px)
            clamp(20px, 5vw, 72px)
            clamp(40px, 6vh, 72px);

          display: grid;
          grid-template-columns: 1fr 1.15fr;
          align-items: center;
          gap: clamp(24px, 4vw, 64px);
        }

        .zx-copy {
          padding-left: 0;
          min-width: 0;
        }

        /* ======================================================
           EYEBROW
           ====================================================== */

        .zx-eyebrow {
          font-family:
            "Cormorant Garamond",
            Georgia,
            serif;

          font-weight: 500;
          font-size: clamp(18px, 1.7vw, 23px);
          line-height: 1.3;

          color: rgba(18, 34, 74, 0.72);

          margin: 0 0 12px;
        }

        /* ======================================================
           H1
           ====================================================== */

        .zx-title {
          font-family:
            "Cormorant Garamond",
            Georgia,
            serif;

          font-weight: 500;
          line-height: 1.1;
          letter-spacing: -0.01em;

          margin: 0 0 18px;

          max-width: 19ch;

          font-size: clamp(38px, 4.8vw, 68px);

          color: var(--ink);
        }

        .zx-accent {
          color: var(--gold);

          background:
            linear-gradient(
              92deg,
              var(--gold),
              var(--gold-lt),
              var(--gold)
            );

          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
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
        }

        /* ======================================================
           CTA
           ====================================================== */

        .zx-cta {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        .zx-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;

          font-size: 14px;
          font-weight: 500;

          text-decoration: none;

          padding: 12px 26px;
          border-radius: 999px;

          transition:
            transform 160ms ease,
            box-shadow 160ms ease,
            background 160ms ease,
            border-color 160ms ease;
        }

        .zx-btn--gold {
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

        .zx-btn--ghost:hover {
          transform: translateY(-2px);

          background: rgba(255, 255, 255, 0.85);

          border-color: rgba(18, 34, 74, 0.4);
        }

        /* ======================================================
           HERO IMAGE
           ====================================================== */

        .zx-visual {
          display: flex;
          align-items: center;
          justify-content: center;

          min-width: 0;

          animation:
            zxFloat 6s ease-in-out infinite;
        }

        .zx-img {
          width: 100%;
          height: auto;

          max-width: min(100%, 860px);

          object-fit: contain;

          border-radius: 20px;

          filter:
            drop-shadow(
              0 18px 40px rgba(18, 34, 74, 0.12)
            );

          -webkit-mask-image:
            radial-gradient(
              120% 120% at 50% 50%,
              #000 62%,
              transparent 100%
            ),
            linear-gradient(
              to right,
              transparent 0,
              #000 7%,
              #000 93%,
              transparent 100%
            ),
            linear-gradient(
              to bottom,
              transparent 0,
              #000 7%,
              #000 93%,
              transparent 100%
            );

          -webkit-mask-composite: source-in;

          mask-image:
            radial-gradient(
              120% 120% at 50% 50%,
              #000 62%,
              transparent 100%
            ),
            linear-gradient(
              to right,
              transparent 0,
              #000 7%,
              #000 93%,
              transparent 100%
            ),
            linear-gradient(
              to bottom,
              transparent 0,
              #000 7%,
              #000 93%,
              transparent 100%
            );

          mask-composite: intersect;
        }

        @keyframes zxFloat {
          0%,
          100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-8px);
          }
        }

        /* ======================================================
           LARGE DESKTOP
           ====================================================== */

        @media (min-width: 1441px) {
          .zx-img {
            max-width: min(100%, 960px);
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
          }

          .zx-eyebrow {
            font-size: 18px;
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

          .zx-img {
            width: 100%;
            max-width: 680px;
            margin: 0 auto;
          }
        }

        /* ======================================================
           SMALL PHONES
           ====================================================== */

        @media (max-width: 520px) {
          .zx-eyebrow {
            font-size: 16px;
          }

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

          .zx-img {
            max-width: 100%;
            border-radius: 16px;
          }
        }

        /* ======================================================
           ACCESSIBILITY
           ====================================================== */

        :focus-visible {
          outline: 2px solid var(--gold);
          outline-offset: 3px;
          border-radius: 6px;
        }

        /* ======================================================
           REDUCED MOTION
           ====================================================== */

        @media (prefers-reduced-motion: reduce) {
          .zx-glow,
          .zx-sheen {
            transition: none;
          }

          .zx-visual {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
