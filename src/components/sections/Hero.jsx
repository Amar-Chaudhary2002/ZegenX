import { useEffect, useRef, useState } from "react";

/**
 * ZeGenX — Hero
 *
 * Direction: a light, airy field of pale blue with a warm golden light that
 * doesn't "switch on" — it drifts. As the visitor scrolls, the shimmer's
 * position and warmth shift by a few percent, so the section always feels
 * like the same room in slightly different light. No hard color breaks.
 *
 * Palette
 *   --paper   #F4F8FD  near-white cool base
 *   --sky     #DCEAF8  pale blue wash
 *   --steel   #C3DAF0  deeper pale blue for depth
 *   --gold    #E7B24C  warm accent
 *   --gold-lt #F4D79A  soft gold highlight
 *   --ink     #12224A  deep navy for type
 */
export default function Hero() {
  const sectionRef = useRef(null);
  const [p, setP] = useState(0); // 0..1 scroll progress through the hero

  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) return;

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const el = sectionRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const total = rect.height + window.innerHeight;
        const seen = window.innerHeight - rect.top;
        setP(Math.min(1, Math.max(0, seen / total)));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Small, continuous shifts — never more than a few percent of travel.
  const glowX = 62 + p * 14; // % — the gold pool eases rightward
  const glowY = 30 + p * 22; // %
  const glowA = 0.55 + p * 0.28; // gold gets a touch warmer, not louder
  const sheen = -20 + p * 140; // diagonal sheen sweeps slowly across

  return (
    <section
      ref={sectionRef}
      className="zx-hero"
      style={{
        "--gx": `${glowX}%`,
        "--gy": `${glowY}%`,
        "--ga": glowA,
        "--sheen": `${sheen}%`,
      }}
    >
      {/* Layer 1 — the pale-blue field. Base gradient is fixed so the palette
          never lurches; only the gold pool on top moves. */}
      <div className="zx-field" aria-hidden="true" />

      {/* Layer 2 — the drifting golden pool, positioned from scroll vars */}
      <div className="zx-glow" aria-hidden="true" />

      {/* Layer 3 — a slow diagonal sheen, the literal "shimmer" */}
      <div className="zx-sheen" aria-hidden="true" />

      {/* Fine grain to keep the light from banding */}
      <div className="zx-grain" aria-hidden="true" />

      {/* Ghost letterform, barely there, tinted gold at the edge */}
      <span className="zx-ghost" aria-hidden="true">
        Z
      </span>

      <div className="zx-content">
        <p className="zx-eyebrow">Technology &amp; digital marketing</p>
        <h1 className="zx-title">
          Growth, built with <span className="zx-accent">intention.</span>
        </h1>
        <p className="zx-sub">
          Technology and digital marketing, built around your business goals.
        </p>
        <div className="zx-cta">
          <button className="zx-btn zx-btn--gold">Get started</button>
          <button className="zx-btn zx-btn--ghost">View our work</button>
        </div>
      </div>

      <style>{`
        .zx-hero {
          --paper: #F4F8FD;
          --sky:   #DCEAF8;
          --steel: #C3DAF0;
          --gold:  #E7B24C;
          --gold-lt:#F4D79A;
          --ink:   #12224A;

          position: relative;
          width: 100%;
          min-height: 100svh;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          background: var(--paper);
          font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
          color: var(--ink);
          isolation: isolate;
        }

        /* Fixed pale-blue field — the palette anchor that never jumps */
        .zx-field {
          position: absolute; inset: 0; z-index: 0;
          background:
            radial-gradient(120% 90% at 18% 8%, #FFFFFF 0%, transparent 55%),
            linear-gradient(165deg, var(--paper) 0%, var(--sky) 46%, var(--steel) 100%);
        }

        /* Drifting warm pool — moved via CSS vars, blended so edges dissolve */
        .zx-glow {
          position: absolute; inset: -10%; z-index: 1;
          pointer-events: none;
          background: radial-gradient(
            42% 42% at var(--gx) var(--gy),
            rgba(244, 215, 154, calc(var(--ga) * 0.9)) 0%,
            rgba(231, 178, 76, calc(var(--ga) * 0.42)) 30%,
            rgba(231, 178, 76, 0) 70%
          );
          mix-blend-mode: soft-light;
          transition: background 120ms linear;
          filter: saturate(1.05);
        }

        /* The shimmer: a soft diagonal band that eases across on scroll */
        .zx-sheen {
          position: absolute; inset: -30% -30%; z-index: 1;
          pointer-events: none;
          background: linear-gradient(
            115deg,
            transparent 0%,
            transparent calc(var(--sheen) - 18%),
            rgba(255, 249, 232, 0.5) var(--sheen),
            rgba(244, 215, 154, 0.28) calc(var(--sheen) + 6%),
            transparent calc(var(--sheen) + 22%),
            transparent 100%
          );
          mix-blend-mode: screen;
          transition: background 120ms linear;
        }

        .zx-grain {
          position: absolute; inset: 0; z-index: 2;
          pointer-events: none; opacity: 0.05;
          mix-blend-mode: multiply;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        }

        .zx-ghost {
          position: absolute; right: -3%; bottom: -14%;
          z-index: 1; pointer-events: none; user-select: none;
          font-family: "Cormorant Garamond", Georgia, serif;
          font-size: 60vh; line-height: 1; font-weight: 500;
          color: var(--gold);
          opacity: 0.09;
        }
        @media (max-width: 1024px) { .zx-ghost { display: none; } }

        /* Thin warm accent at the very top */
        .zx-hero::before {
          content: ""; position: absolute; top: 0; left: 0;
          width: 100%; height: 3px; z-index: 10;
          background: linear-gradient(90deg, var(--gold) 0%, var(--gold-lt) 42%, transparent 100%);
        }

        .zx-content {
          position: relative; z-index: 10;
          flex: 1; display: flex; flex-direction: column; justify-content: center;
          max-width: 1200px; width: 100%; margin: 0 auto;
          padding: 0 clamp(20px, 5vw, 80px);
          padding-bottom: clamp(60px, 10vh, 120px);
        }
        .zx-eyebrow {
          font-size: 13px; letter-spacing: 0.16em; text-transform: uppercase;
          color: rgba(18,34,74,0.55); margin: 0 0 18px;
          font-weight: 600;
        }
        .zx-title {
          font-family: "Cormorant Garamond", Georgia, serif;
          font-weight: 500; line-height: 1.02; letter-spacing: -0.01em;
          margin: 0 0 20px; max-width: 15ch;
          font-size: clamp(46px, 8.5vw, 104px);
          color: var(--ink);
        }
        .zx-accent {
          color: var(--gold);
          background: linear-gradient(92deg, var(--gold), var(--gold-lt), var(--gold));
          -webkit-background-clip: text; background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .zx-sub {
          font-size: clamp(15px, 1.4vw, 18px); line-height: 1.6;
          color: rgba(18,34,74,0.70); max-width: 44ch; margin: 0 0 36px;
        }
        .zx-cta { display: flex; flex-wrap: wrap; gap: 14px; }
        .zx-btn {
          font-size: 15px; font-weight: 500; cursor: pointer;
          padding: 14px 30px; border-radius: 999px;
          transition: transform 160ms ease, box-shadow 160ms ease, background 160ms ease;
        }
        .zx-btn--gold {
          color: #2A1E05; border: none;
          background: linear-gradient(135deg, var(--gold-lt), var(--gold));
          box-shadow: 0 8px 26px rgba(231,178,76,0.40);
        }
        .zx-btn--gold:hover { transform: translateY(-2px); box-shadow: 0 12px 32px rgba(231,178,76,0.52); }
        .zx-btn--ghost {
          color: var(--ink); background: rgba(255,255,255,0.5);
          border: 1px solid rgba(18,34,74,0.22);
          backdrop-filter: blur(4px);
        }
        .zx-btn--ghost:hover { transform: translateY(-2px); background: rgba(255,255,255,0.85); border-color: rgba(18,34,74,0.4); }

        :focus-visible { outline: 2px solid var(--gold); outline-offset: 3px; border-radius: 6px; }

        @media (prefers-reduced-motion: reduce) {
          .zx-glow, .zx-sheen { transition: none; }
        }
      `}</style>
    </section>
  );
}
