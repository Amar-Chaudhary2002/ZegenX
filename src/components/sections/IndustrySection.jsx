// src/components/sections/IndustrySection.jsx

import { useEffect, useRef, useState } from "react";

/**
 * IndustrySection — LIGHT THEME
 *
 * Typography stays locked to the shared ZeGenX system:
 * - Heading: var(--font-sans), weight 400, clamp(24px, 6vw, 40px)
 * - Subtitle: 16px, #676767, var(--font-sans)
 * - Card title: var(--font-sans), weight 700, 20px
 * - Card description: 16px, #676767
 *
 * Card upgrade:
 * - Real card surface (border, radius, soft accent-tinted shadow)
 * - Hover: lift, image zoom, accent glow, accent line grows
 *   (only on devices that can hover; touch gets a light press state)
 * - Reveal animation lives on the outer <article>, hover lives on the
 *   inner surface, so the two transitions never fight each other
 * - Responsive: 1 column (mobile) -> 2 columns with a wide third card
 *   (tablet) -> 3 columns (desktop)
 */

const ICONS = {
  innovation: (
    <>
      <path d="M9 18h6" />
      <path d="M10 22h4" />
      <path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z" />
    </>
  ),
  data: (
    <>
      <path d="M3 3v18h18" />
      <path d="M7 15l4-4 3 3 5-6" />
    </>
  ),
  customer: (
    <path d="M12 21s-7-4.6-9.3-9.2C1.2 8.6 3 5 6.5 5c2 0 3.5 1 5.5 3 2-2 3.5-3 5.5-3 3.5 0 5.3 3.6 3.8 6.8C19 16.4 12 21 12 21z" />
  ),
};

const PILLARS = [
  {
    id: "innovation",
    title: "Continuous innovation",
    text: "New tools are only the start. We use innovation to solve meaningful problems and deliver measurable value.",
    accent: "#0ea5b7",
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=70",
    alt: "Technology hardware and digital innovation",
  },
  {
    id: "data",
    title: "Data-driven decisions",
    text: "Emerging technologies, automation and connectivity turn raw data into decisions that move businesses forward.",
    accent: "#7c5cff",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=70",
    alt: "Data analytics dashboard representing data-driven decisions",
  },
  {
    id: "customer",
    title: "Customer-first design",
    text: "Creativity, technology and strategic thinking combine into solutions that are accessible, scalable and built to last.",
    accent: "#e08a1e",
    img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=70",
    alt: "Team collaborating on customer-focused digital solutions",
  },
];

const STATS = [
  {
    value: "24/7",
    label: "Always evolving",
  },
  {
    value: "∞",
    label: "Possibilities explored",
  },
  {
    value: "1:1",
    label: "Customer-first focus",
  },
];

function useReveal() {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element || shown) {
      return undefined;
    }

    // Respect reduced-motion preferences by revealing
    // the content immediately without observing.
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setShown(true);
      return undefined;
    }

    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShown(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.18,
      },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [shown]);

  return [ref, shown];
}

function SmartImage({ src, alt, accent }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        aria-hidden="true"
        className="zx-card-img"
        style={{
          background: `radial-gradient(120% 120% at 20% 10%, ${accent}33, transparent 60%), linear-gradient(135deg, #eef4fb, #dbe7f5)`,
        }}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width="800"
      height="500"
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="zx-card-img"
    />
  );
}

function PillarCard({ item, index }) {
  const [ref, shown] = useReveal();

  return (
    <article
      ref={ref}
      className={`zx-card ${shown ? "zx-in" : ""}`}
      style={{
        "--accent": item.accent,
        transitionDelay: `${index * 120}ms`,
      }}
      aria-labelledby={`industry-pillar-${item.id}`}
    >
      <div className="zx-card-inner">
        <div className="zx-card-media">
          <SmartImage src={item.img} alt={item.alt} accent={item.accent} />

          <span className="zx-card-icon" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {ICONS[item.id]}
            </svg>
          </span>
        </div>

        <div className="zx-card-body">
          <span className="zx-card-line" aria-hidden="true" />

          <h2 id={`industry-pillar-${item.id}`} className="zx-card-title">
            {item.title}
          </h2>

          <p className="zx-card-text">{item.text}</p>
        </div>
      </div>
    </article>
  );
}

export default function IndustrySection() {
  const [headRef, headShown] = useReveal();

  const [statRef, statShown] = useReveal();

  return (
    <section className="zx-section" aria-labelledby="zx-heading">
      <div className="zx-wrap">
        {/* =================================================
            HEADER
        ================================================== */}

        <div ref={headRef} className={`zx-head ${headShown ? "zx-in" : ""}`}>
          <h1 id="zx-heading" className="zx-title">
            Operating at the
            <span className="zx-title-accent"> frontier of digital change</span>
          </h1>

          <p className="zx-lede">
            ZeGenX works inside the rapidly evolving technology and digital
            solutions industry — a sector transforming how businesses,
            organizations and people work, communicate and grow. We build
            innovative, reliable and practical solutions for the changing
            demands of the modern digital world.
          </p>
        </div>

        {/* =================================================
            INDUSTRY PILLARS
        ================================================== */}

        <div className="zx-grid-cards" aria-label="ZeGenX industry principles">
          {PILLARS.map((item, index) => (
            <PillarCard key={item.id} item={item} index={index} />
          ))}
        </div>

        {/* =================================================
            CLOSING STATEMENT + STATS
        ================================================== */}

        <div ref={statRef} className={`zx-foot ${statShown ? "zx-in" : ""}`}>
          <p className="zx-foot-text">
            As the technology landscape evolves, we stay committed to learning,
            adapting and exploring new possibilities — helping businesses grow,
            stay competitive and prepare for a smarter, more connected future.
          </p>

          <div className="zx-stats" aria-label="ZeGenX industry statistics">
            {STATS.map((stat) => (
              <div key={stat.label} className="zx-stat">
                <span className="zx-stat-value">{stat.value}</span>

                <span className="zx-stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .zx-section {
          position: relative;
          isolation: isolate;
          background: transparent;
          color: #16233a;

          padding:
            clamp(7rem, 9vw, 8rem)
            clamp(1.25rem, 5vw, 5rem)
            clamp(4rem, 9vw, 8rem);

          font-family: var(--font-sans);
        }

        .zx-wrap {
          max-width: 1180px;
          margin: 0 auto;
        }

        .zx-head {
          max-width: 780px;
          opacity: 0;
          transform: translateY(28px);
          transition:
            opacity 0.7s ease,
            transform 0.7s ease;
        }

        .zx-head.zx-in {
          opacity: 1;
          transform: none;
        }

        .zx-title {
          margin: 0;
          font-family: var(--font-sans);
          font-weight: 400;
          font-style: normal;
          font-size: clamp(24px, 6vw, 40px);
          line-height: 1.1;
          letter-spacing: 0;
          color: #000000;
        }

        .zx-title-accent {
          background: linear-gradient(100deg, #0ea5b7, #7c5cff 55%, #e08a1e);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .zx-lede {
          margin: 0.75rem 0 0;
          max-width: 640px;
          font-family: var(--font-sans);
          font-size: 16px;
          line-height: 1.7;
          color: #676767;
        }

        /* =================================================
           CARDS
        ================================================== */

        /* Mobile first: single column */
        .zx-grid-cards {
          margin-top: clamp(2.5rem, 5vw, 4.5rem);
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: clamp(1.25rem, 3vw, 2rem);
        }

        /* Tablet: two columns, third card spans the full row */
        @media (min-width: 640px) {
          .zx-grid-cards {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .zx-card:last-child {
            grid-column: 1 / -1;
          }

          .zx-card:last-child .zx-card-inner {
            flex-direction: row;
          }

          .zx-card:last-child .zx-card-media {
            flex: 0 0 44%;
            aspect-ratio: auto;
            min-height: 220px;
          }

          .zx-card:last-child .zx-card-body {
            display: flex;
            flex-direction: column;
            justify-content: center;
          }
        }

        /* Desktop: three equal columns, third card back to normal */
        @media (min-width: 960px) {
          .zx-grid-cards {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }

          .zx-card:last-child {
            grid-column: auto;
          }

          .zx-card:last-child .zx-card-inner {
            flex-direction: column;
          }

          .zx-card:last-child .zx-card-media {
            flex: none;
            aspect-ratio: 16 / 10;
            min-height: 0;
          }

          .zx-card:last-child .zx-card-body {
            display: block;
          }
        }

        /* Outer wrapper: scroll reveal only */
        .zx-card {
          position: relative;
          display: flex;
          opacity: 0;
          transform: translateY(34px);
          transition:
            opacity 0.7s ease,
            transform 0.7s ease;
        }

        .zx-card.zx-in {
          opacity: 1;
          transform: none;
        }

        /* Inner surface: hover only */
        .zx-card-inner {
          position: relative;
          display: flex;
          flex-direction: column;
          width: 100%;
          overflow: hidden;
          border-radius: 20px;
          background: #ffffff;
          border: 1px solid rgba(22, 35, 58, 0.08);
          box-shadow:
            0 1px 2px rgba(22, 35, 58, 0.04),
            0 8px 24px -12px rgba(22, 35, 58, 0.12);
          transition:
            transform 0.45s cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 0.45s cubic-bezier(0.22, 1, 0.36, 1),
            border-color 0.45s ease;
          -webkit-tap-highlight-color: transparent;
        }

        .zx-card-media {
          position: relative;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          background: linear-gradient(135deg, #eef4fb, #dbe7f5);
        }

        .zx-card-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transform: scale(1);
          transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
        }

        /* Soft readability gradient + accent tint on hover */
        .zx-card-media::after {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          background:
            linear-gradient(
              180deg,
              rgba(10, 20, 40, 0) 45%,
              rgba(10, 20, 40, 0.28) 100%
            );
          transition: opacity 0.45s ease;
        }

        .zx-card-media::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          background: var(--accent);
          mix-blend-mode: soft-light;
          opacity: 0;
          transition: opacity 0.45s ease;
        }

        .zx-card-icon {
          position: absolute;
          z-index: 2;
          top: 0.9rem;
          left: 0.9rem;
          display: grid;
          place-items: center;
          width: 40px;
          height: 40px;
          border-radius: 12px;
          color: var(--accent);
          background: rgba(255, 255, 255, 0.92);
          border: 1px solid rgba(255, 255, 255, 0.6);
          box-shadow: 0 6px 16px -6px rgba(10, 20, 40, 0.35);
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
          transition:
            transform 0.45s cubic-bezier(0.22, 1, 0.36, 1),
            background-color 0.35s ease,
            color 0.35s ease;
        }

        .zx-card-body {
          flex: 1;
          padding: 1.25rem 1.4rem 1.6rem;
        }

        .zx-card-line {
          display: block;
          width: 34px;
          height: 3px;
          border-radius: 3px;
          margin-bottom: 1rem;
          background: var(--accent);
          transition: width 0.5s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .zx-card-title {
          margin: 0;
          font-family: var(--font-sans);
          font-weight: 700;
          font-size: 20px;
          line-height: 1.4;
          color: #000000;
        }

        .zx-card-text {
          margin: 0.5rem 0 0;
          font-family: var(--font-sans);
          font-size: 16px;
          line-height: 1.6;
          color: #676767;
        }

        /* Hover only on devices that really hover (no sticky hover on touch) */
        @media (hover: hover) and (pointer: fine) {
          .zx-card-inner:hover,
          .zx-card-inner:focus-within {
            transform: translateY(-8px);
            border-color: rgba(22, 35, 58, 0.14);
            box-shadow:
              0 2px 4px rgba(22, 35, 58, 0.05),
              0 28px 48px -22px rgba(22, 35, 58, 0.35);
            /* Accent-tinted glow (ignored by browsers without color-mix) */
            box-shadow:
              0 2px 4px rgba(22, 35, 58, 0.05),
              0 28px 48px -22px color-mix(in srgb, var(--accent) 55%, transparent);
            border-color: color-mix(in srgb, var(--accent) 35%, transparent);
          }

          .zx-card-inner:hover .zx-card-img,
          .zx-card-inner:focus-within .zx-card-img {
            transform: scale(1.07);
          }

          .zx-card-inner:hover .zx-card-media::before,
          .zx-card-inner:focus-within .zx-card-media::before {
            opacity: 0.35;
          }

          .zx-card-inner:hover .zx-card-line,
          .zx-card-inner:focus-within .zx-card-line {
            width: 64px;
          }

          .zx-card-inner:hover .zx-card-icon,
          .zx-card-inner:focus-within .zx-card-icon {
            transform: translateY(-2px) scale(1.06);
            background: var(--accent);
            color: #ffffff;
          }
        }

        /* Touch devices: subtle press feedback instead of hover */
        @media (hover: none) {
          .zx-card-inner:active {
            transform: scale(0.985);
          }
        }

        /* Small phones */
        @media (max-width: 400px) {
          .zx-card-body {
            padding: 1.1rem 1.1rem 1.35rem;
          }

          .zx-card-media {
            aspect-ratio: 3 / 2;
          }
        }

        /* =================================================
           FOOTER / STATS
        ================================================== */

        .zx-foot {
          margin-top: clamp(3rem, 6vw, 5rem);
          display: grid;
          gap: clamp(2rem, 4vw, 3rem);
          grid-template-columns: 1fr;
          align-items: center;
          opacity: 0;
          transform: translateY(28px);
          transition:
            opacity 0.7s ease,
            transform 0.7s ease;
        }

        .zx-foot.zx-in {
          opacity: 1;
          transform: none;
        }

        @media (min-width: 860px) {
          .zx-foot {
            grid-template-columns: 1.4fr 1fr;
          }
        }

        .zx-foot-text {
          margin: 0;
          font-family: var(--font-sans);
          font-weight: 400;
          font-size: 16px;
          line-height: 1.5;
          letter-spacing: 0;
          color: #16233a;
        }

        .zx-stats {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1rem;
        }

        .zx-stat {
          padding: 0 0.4rem;
          text-align: center;
          border-left: 1px solid rgba(22, 35, 58, 0.12);
        }

        .zx-stat:first-child {
          border-left: none;
        }

        .zx-stat-value {
          display: block;
          font-family: var(--font-sans);
          font-weight: 600;
          font-size: clamp(24px, 4vw, 32px);
          background: linear-gradient(120deg, #0ea5b7, #7c5cff);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .zx-stat-label {
          display: block;
          margin-top: 0.35rem;
          font-family: var(--font-sans);
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #676767;
          overflow-wrap: anywhere;
        }

        @media (max-width: 480px) {
          .zx-stats {
            gap: 0.5rem;
          }

          .zx-stat {
            padding: 0 0.25rem;
          }

          .zx-stat-label {
            font-size: 10.5px;
            letter-spacing: 0.06em;
          }
        }

        /* =================================================
           ACCESSIBILITY / REDUCED MOTION
        ================================================== */

        @media (prefers-reduced-motion: reduce) {
          .zx-head,
          .zx-card,
          .zx-foot {
            transition: none !important;
            opacity: 1 !important;
            transform: none !important;
          }

          .zx-card-inner,
          .zx-card-img,
          .zx-card-icon,
          .zx-card-line,
          .zx-card-media::before {
            transition: none !important;
          }

          .zx-card-inner:hover,
          .zx-card-inner:focus-within,
          .zx-card-inner:active {
            transform: none !important;
          }

          .zx-card-inner:hover .zx-card-img,
          .zx-card-inner:focus-within .zx-card-img,
          .zx-card-inner:hover .zx-card-icon,
          .zx-card-inner:focus-within .zx-card-icon {
            transform: none !important;
          }
        }
      `}</style>
    </section>
  );
}
