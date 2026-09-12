// src/components/sections/IndustrySection.jsx

import { useEffect, useRef, useState } from "react";

/**
 * IndustrySection — LIGHT THEME
 *
 * Existing visual design is intentionally preserved.
 *
 * Typography locked to the shared ZeGenX system:
 * - Heading: var(--font-sans), weight 400, clamp(24px, 6vw, 40px)
 * - Subtitle: 16px, #676767, var(--font-sans)
 * - Card title: var(--font-sans), weight 700, 20px
 * - Card description: 16px, #676767
 */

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
        style={{
          position: "absolute",
          inset: 0,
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
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        transition: "transform 0.7s ease",
      }}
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
        transitionDelay: `${index * 120}ms`,
      }}
      aria-labelledby={`industry-pillar-${item.id}`}
    >
      <div className="zx-card-media">
        <SmartImage src={item.img} alt={item.alt} accent={item.accent} />

        <span
          className="zx-card-badge"
          style={{
            color: item.accent,
            borderColor: `${item.accent}44`,
          }}
          aria-hidden="true"
        >
          0{index + 1}
        </span>
      </div>

      <div className="zx-card-body">
        <span
          className="zx-card-line"
          style={{
            background: item.accent,
          }}
          aria-hidden="true"
        />

        <h2 id={`industry-pillar-${item.id}`} className="zx-card-title">
          {item.title}
        </h2>

        <p className="zx-card-text">{item.text}</p>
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

          /* Existing spacing preserved */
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

        /* Heading — existing typography preserved */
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
          background:
            linear-gradient(
              100deg,
              #0ea5b7,
              #7c5cff 55%,
              #e08a1e
            );

          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        /* Subtitle — existing typography preserved */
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

        .zx-grid-cards {
          margin-top:
            clamp(2.5rem, 5vw, 4.5rem);

          display: grid;
          gap:
            clamp(1.75rem, 3vw, 2.75rem);

          grid-template-columns:
            repeat(
              auto-fit,
              minmax(
                min(100%, 300px),
                1fr
              )
            );
        }

        .zx-card {
          position: relative;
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

        .zx-card:hover img {
          transform: scale(1.06);
        }

        .zx-card-media {
          position: relative;
          height: 170px;
          overflow: hidden;
          border-radius: 16px;
        }

        .zx-card-badge {
          position: absolute;
          top: 0.9rem;
          left: 0.9rem;

          font-family: var(--font-sans);
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.1em;

          padding: 0.3rem 0.6rem;
          border-radius: 8px;
          border: 1px solid;

          background:
            rgba(
              255,
              255,
              255,
              0.9
            );

          backdrop-filter: blur(4px);
        }

        .zx-card-body {
          padding: 1.25rem 0 0;
        }

        .zx-card-line {
          display: block;
          width: 34px;
          height: 3px;
          border-radius: 3px;
          margin-bottom: 1rem;
        }

        /* Card title */
        .zx-card-title {
          margin: 0;
          font-family: var(--font-sans);
          font-weight: 700;
          font-size: 20px;
          line-height: 1.4;
          color: #000000;
        }

        /* Card description */
        .zx-card-text {
          margin: 0.5rem 0 0;
          font-family: var(--font-sans);
          font-size: 16px;
          line-height: 1.6;
          color: #676767;
        }

        /* =================================================
           FOOTER / STATS
        ================================================== */

        .zx-foot {
          margin-top:
            clamp(3rem, 6vw, 5rem);

          display: grid;
          gap:
            clamp(2rem, 4vw, 3rem);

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
            grid-template-columns:
              1.4fr 1fr;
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
          grid-template-columns:
            repeat(3, 1fr);
          gap: 1rem;
        }

        .zx-stat {
          padding: 0 0.4rem;
          text-align: center;
          border-left:
            1px solid
            rgba(22, 35, 58, 0.12);
        }

        .zx-stat:first-child {
          border-left: none;
        }

        .zx-stat-value {
          display: block;

          font-family: var(--font-sans);
          font-weight: 600;
          font-size:
            clamp(24px, 4vw, 32px);

          background:
            linear-gradient(
              120deg,
              #0ea5b7,
              #7c5cff
            );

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

          .zx-card:hover img {
            transform: none !important;
          }
        }
      `}</style>
    </section>
  );
}
