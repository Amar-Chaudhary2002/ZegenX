import { useEffect, useRef, useState } from "react";

/**
 * StatsSection
 *
 * Same hover features as the StatItem in ServicesSection:
 * - Number counts up from 0 on every hover (and once when scrolled into view)
 * - 3D tilt toward the mouse
 * - Spotlight that follows the cursor
 * - Number grows and changes colour, card lifts with a glow
 *
 * Layout: bottom-aligned row with stepped heights on desktop,
 * 2 columns on tablet, 1 column on phones.
 */

const STATS = [
  {
    id: "roi",
    value: "9x",
    text: "ROI on Research, maximizing outcomes for every client.",
    size: "tall",
    tone: "light",
    visual: "chart",
  },
  {
    id: "success",
    value: "96%",
    text: "Client success rate's reliability through data-driven solutions.",
    size: "mid",
    tone: "light",
    visual: "note",
  },
  {
    id: "retention",
    value: "87%",
    text: "Client retention rate built on accuracy, trust & insights.",
    size: "short",
    tone: "tint",
  },
  {
    id: "saved",
    value: "$52Cr",
    text: "Saved annually through data-driven strategies.",
    size: "mid",
    tone: "light",
  },
  {
    id: "specialists",
    value: "400+",
    text: "Data specialists support available in-house for you.",
    size: "tall",
    tone: "gray",
  },
];

/* -------------------------------------------------------
   Helpers
------------------------------------------------------- */

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// "$52Cr" -> { prefix: "$", target: 52, suffix: "Cr" }
// "96%"   -> { prefix: "",  target: 96, suffix: "%"  }
function parseValue(value) {
  const match = String(value).match(/^(\D*)(\d+)(.*)$/);

  if (!match) {
    return { prefix: "", target: null, suffix: "" };
  }

  return {
    prefix: match[1],
    target: parseInt(match[2], 10),
    suffix: match[3],
  };
}

/* -------------------------------------------------------
   Hooks
------------------------------------------------------- */

// Writes the mouse position and tilt angles into CSS variables.
// All the visuals (tilt + spotlight) are done in CSS from those variables.
function useTilt(strength = 10) {
  const ref = useRef(null);

  const onPointerMove = (e) => {
    // Tilt is a mouse effect only; touch and pen are ignored
    if (e.pointerType && e.pointerType !== "mouse") return;

    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    el.style.setProperty("--ry", `${(x / rect.width - 0.5) * strength}deg`);
    el.style.setProperty("--rx", `${(y / rect.height - 0.5) * -strength}deg`);
  };

  const resetTilt = () => {
    const el = ref.current;
    if (!el) return;

    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return { ref, onPointerMove, resetTilt };
}

// Count-up animation. `play()` restarts it from 0.
function useCountUp(value, duration = 1000) {
  const { prefix, target, suffix } = parseValue(value);
  const frameRef = useRef(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => () => cancelAnimationFrame(frameRef.current), []);

  const play = () => {
    if (target === null || prefersReducedMotion()) return;

    cancelAnimationFrame(frameRef.current);

    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic

      setDisplay(`${prefix}${Math.round(target * eased)}${suffix}`);

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(tick);
      }
    };

    frameRef.current = requestAnimationFrame(tick);
  };

  const reset = () => {
    cancelAnimationFrame(frameRef.current);
    setDisplay(value);
  };

  return { display, play, reset };
}

/* -------------------------------------------------------
   Card visuals
------------------------------------------------------- */

function ChartVisual() {
  return (
    <svg
      viewBox="0 0 200 90"
      className="statChart"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="statChartFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9D2867" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#9D2867" stopOpacity="0" />
        </linearGradient>
      </defs>

      <path
        className="statChart-area"
        d="M0,80 L40,60 70,68 110,32 150,45 200,10 L200,90 0,90 Z"
        fill="url(#statChartFill)"
      />

      <polyline
        className="statChart-line"
        pathLength="1"
        points="0,80 40,60 70,68 110,32 150,45 200,10"
        stroke="#9D2867"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <circle
        className="statChart-dot"
        cx="200"
        cy="10"
        r="4.5"
        fill="#9D2867"
      />
    </svg>
  );
}

function NoteVisual() {
  return (
    <div className="statNote" aria-hidden="true">
      <span className="statNote-top">
        <svg
          className="statNote-arrow"
          width="10"
          height="10"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#9D2867"
          strokeWidth="3"
        >
          <path
            d="M12 19V5M5 12l7-7 7 7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        8k
      </span>
      <span className="statNote-rule" />
      <span className="statNote-label">Client Success Rate</span>
    </div>
  );
}

/* -------------------------------------------------------
   Stat card
------------------------------------------------------- */

function StatCard({ stat, index }) {
  const tilt = useTilt(10);
  const count = useCountUp(stat.value, 1000);
  const [inView, setInView] = useState(false);

  // Reveal + first count-up when the card scrolls into view
  useEffect(() => {
    const el = tilt.ref.current;
    if (!el) return undefined;

    if (prefersReducedMotion() || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          count.play();
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(el);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLeave = () => {
    tilt.resetTilt();
    // Snap back to the final value so the card never rests on a half-counted number
    count.reset();
  };

  return (
    <div
      ref={tilt.ref}
      onPointerMove={tilt.onPointerMove}
      onPointerEnter={count.play}
      onPointerLeave={handleLeave}
      className={`statCard statCard--${stat.size} statCard--${stat.tone} ${
        inView ? "is-in" : ""
      }`}
      style={{ "--delay": `${index * 90}ms` }}
    >
      <div className="statTop">
        {/* Hidden copy reserves the final width so the layout never jumps while counting */}
        <p className="statValue" aria-label={stat.value}>
          <span className="statValue-ghost" aria-hidden="true">
            {stat.value}
          </span>
          <span className="statValue-live" aria-hidden="true">
            {count.display}
          </span>
        </p>

        <p className="statText">{stat.text}</p>
      </div>

      {stat.visual === "chart" && <ChartVisual />}
      {stat.visual === "note" && <NoteVisual />}
    </div>
  );
}

/* -------------------------------------------------------
   Section
------------------------------------------------------- */

export default function StatsSection() {
  return (
    <div className="statsRow">
      <style>{`
        /* =================================================
           LAYOUT (mobile first)
        ================================================== */

        .statsRow {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          width: 100%;
        }

        .statCard {
          /* Variables written by the tilt hook */
          --mx: 50%;
          --my: 50%;
          --rx: 0deg;
          --ry: 0deg;

          position: relative;
          overflow: hidden;
          isolation: isolate;
          box-sizing: border-box;
          min-width: 0;

          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 1.25rem;

          min-height: 168px;
          padding: clamp(1.1rem, 3vw, 1.5rem);
          border-radius: 1rem;
          border: 1px solid transparent;

          opacity: 0;
          transform: perspective(900px) rotateX(var(--rx)) rotateY(var(--ry));
          transition:
            transform 0.25s ease-out,
            box-shadow 0.4s ease,
            border-color 0.4s ease;
          will-change: transform;
        }

        /* Entrance. "backwards" fill (not "both") so the animation
           does not lock the transform and block the hover tilt. */
        .statCard.is-in {
          opacity: 1;
          animation: statIn 0.7s cubic-bezier(0.22, 1, 0.36, 1) backwards;
          animation-delay: var(--delay, 0ms);
        }

        @keyframes statIn {
          from {
            opacity: 0;
            transform: translateY(26px) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        /* Tablet: 2 columns. Cards wrap and share each row equally;
           the odd last card grows to fill the full row. */
        @media (min-width: 561px) {
          .statsRow {
            flex-direction: row;
            flex-wrap: wrap;
            gap: 1.1rem;
          }

          .statCard {
            flex: 1 1 calc(50% - 0.55rem);
            min-height: 190px;
          }
        }

        /* Desktop: one bottom-aligned row with stepped heights */
        @media (min-width: 1025px) {
          .statsRow {
            flex-wrap: nowrap;
            align-items: flex-end;
            gap: 1.25rem;
          }

          .statCard {
            flex: 1 1 0;
            min-height: 0;
          }

          .statCard--tall  { height: 280px; }
          .statCard--mid   { height: 208px; }
          .statCard--short { height: 146px; }
        }

        /* =================================================
           SURFACES
        ================================================== */

        .statCard--light {
          background: linear-gradient(155deg, #FCF5FF 0%, #F1DEFB 55%, #E9D2F8 100%);
        }

        .statCard--gray {
          background: linear-gradient(155deg, #F8F8FA 0%, #EFEFF3 55%, #E7E7ED 100%);
        }

        .statCard--tint {
          background: linear-gradient(155deg, #F6E8FF 0%, #E8C9FA 100%);
        }

        /* Spotlight that follows the cursor */
        .statCard::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;
          opacity: 0;
          background: radial-gradient(
            340px circle at var(--mx) var(--my),
            rgba(157, 40, 103, 0.2),
            rgba(157, 40, 103, 0.06) 45%,
            transparent 70%
          );
          transition: opacity 0.4s ease;
        }

        /* Soft sheen sweep on hover */
        .statCard::after {
          content: "";
          position: absolute;
          top: 0;
          left: -60%;
          width: 40%;
          height: 100%;
          z-index: -1;
          pointer-events: none;
          background: linear-gradient(
            100deg,
            transparent,
            rgba(255, 255, 255, 0.55),
            transparent
          );
          transform: skewX(-18deg);
          opacity: 0;
        }

        /* =================================================
           TEXT
        ================================================== */

        .statValue {
          position: relative;
          display: inline-block;
          margin: 0 0 0.5rem;
          font-family: var(--font-sans);
          font-weight: 600;
          font-size: clamp(1.75rem, 4.2vw, 2rem);
          line-height: 1.1;
          font-variant-numeric: tabular-nums;
          color: #16121C;
          transform-origin: left center;
          transition:
            color 0.3s ease,
            transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1),
            text-shadow 0.3s ease;
        }

        .statValue-ghost {
          visibility: hidden;
        }

        .statValue-live {
          position: absolute;
          inset: 0;
          white-space: nowrap;
        }

        .statText {
          margin: 0;
          font-family: var(--font-sans);
          font-size: 16px;
          line-height: 1.5;
          color: #6B6470;
        }

        /* =================================================
           VISUALS
        ================================================== */

        .statChart {
          display: block;
          width: 100%;
          height: auto;
          max-height: 80px;
          overflow: visible;
        }

        .statChart-dot {
          transform-box: fill-box;
          transform-origin: center;
          transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .statNote {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 0.4rem;
        }

        .statNote-top {
          display: flex;
          align-items: center;
          gap: 0.2rem;
          font-family: var(--font-sans);
          font-size: 0.85rem;
          font-weight: 700;
          color: #9D2867;
        }

        .statNote-arrow {
          transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .statNote-rule {
          width: 2.5rem;
          height: 2px;
          background: #9D2867;
          border-radius: 2px;
          transform-origin: right center;
          transition: transform 0.4s ease;
        }

        .statNote-label {
          font-family: var(--font-sans);
          font-size: 0.72rem;
          color: #9C96A2;
        }

        /* =================================================
           HOVER (mouse devices only, so touch never gets stuck states)
        ================================================== */

        @media (hover: hover) and (pointer: fine) {
          .statCard:hover {
            transform:
              perspective(900px)
              rotateX(var(--rx))
              rotateY(var(--ry))
              translateY(-10px)
              scale(1.03);
            border-color: rgba(157, 40, 103, 0.35);
            box-shadow:
              0 30px 50px -22px rgba(157, 40, 103, 0.4),
              0 14px 26px -18px rgba(22, 18, 28, 0.25);
            z-index: 5;
          }

          .statCard:hover::before {
            opacity: 1;
          }

          .statCard:hover::after {
            animation: statSheen 0.9s ease-out;
          }

          .statCard:hover .statValue {
            color: #9D2867;
            transform: scale(1.12);
            text-shadow: 0 6px 22px rgba(157, 40, 103, 0.3);
          }

          /* Chart line redraws on every hover */
          .statCard:hover .statChart-line {
            stroke-dasharray: 1;
            animation: statDraw 1.1s ease-out;
          }

          .statCard:hover .statChart-area {
            animation: statFade 1.1s ease-out;
          }

          .statCard:hover .statChart-dot {
            transform: scale(1.5);
          }

          .statCard:hover .statNote-arrow {
            transform: translateY(-3px);
          }

          .statCard:hover .statNote-rule {
            transform: scaleX(1.5);
          }
        }

        @keyframes statSheen {
          from {
            left: -60%;
            opacity: 1;
          }
          to {
            left: 130%;
            opacity: 1;
          }
        }

        @keyframes statDraw {
          from { stroke-dashoffset: 1; }
          to   { stroke-dashoffset: 0; }
        }

        @keyframes statFade {
          from { opacity: 0; }
          to   { opacity: 1; }
        }

        /* Touch devices: light press feedback instead of hover */
        @media (hover: none) {
          .statCard:active {
            transform: scale(0.985);
          }
        }

        /* =================================================
           REDUCED MOTION
        ================================================== */

        @media (prefers-reduced-motion: reduce) {
          .statCard,
          .statCard.is-in {
            opacity: 1 !important;
            animation: none !important;
            transition: none !important;
            transform: none !important;
          }

          .statCard:hover,
          .statCard:active {
            transform: none !important;
          }

          .statCard:hover .statValue,
          .statCard:hover .statChart-line,
          .statCard:hover .statChart-area,
          .statCard:hover .statChart-dot,
          .statCard:hover .statNote-arrow,
          .statCard:hover .statNote-rule,
          .statCard:hover::after {
            animation: none !important;
            transform: none !important;
          }
        }
      `}</style>

      {STATS.map((stat, index) => (
        <StatCard key={stat.id} stat={stat} index={index} />
      ))}
    </div>
  );
}
