import { useEffect, useRef, useState } from "react";

/**
 * IndustrySection — LIGHT THEME (no section background, no boxes)
 * Typography matched to the Advantages section reference:
 *   - Heading:      "Helvetica Neue", weight 400, clamp(26px, 5vw, 40px), line-height 1.1
 *   - Subtitle:     text-sm (14px), #676767, var(--font-sans)
 *   - Card title:   "Helvetica Neue", weight 600, text-2xl md:text-3xl
 *   - Card desc:    "Helvetica Neue", text-base md:text-lg, #676767
 *   - Small label:  text-xs, font-semibold, tracking-widest
 * Sits on YOUR existing background (transparent).
 *
 * Usage: <IndustrySection />
 */

const PILLARS = [
  {
    id: "innovation",
    title: "Continuous innovation",
    text: "New tools are only the start. We use innovation to solve meaningful problems and deliver measurable value.",
    accent: "#0ea5b7",
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=70",
  },
  {
    id: "data",
    title: "Data-driven decisions",
    text: "Emerging technologies, automation and connectivity turn raw data into decisions that move businesses forward.",
    accent: "#7c5cff",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=70",
  },
  {
    id: "customer",
    title: "Customer-first design",
    text: "Creativity, technology and strategic thinking combine into solutions that are accessible, scalable and built to last.",
    accent: "#e08a1e",
    img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=70",
  },
];

const STATS = [
  { value: "24/7", label: "Always evolving" },
  { value: "∞", label: "Possibilities explored" },
  { value: "1:1", label: "Customer-first focus" },
];

function useReveal() {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShown(true);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.18 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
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
      loading="lazy"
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
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <div className="zx-card-media">
        <SmartImage src={item.img} alt={item.title} accent={item.accent} />
        <span
          className="zx-card-badge"
          style={{ color: item.accent, borderColor: `${item.accent}44` }}
        >
          0{index + 1}
        </span>
      </div>

      <div className="zx-card-body">
        <span
          className="zx-card-line"
          style={{ background: item.accent }}
          aria-hidden="true"
        />
        <h3 className="zx-card-title">{item.title}</h3>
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
        {/* Header */}
        <div ref={headRef} className={`zx-head ${headShown ? "zx-in" : ""}`}>
          <h1 id="zx-heading" className="zx-title">
            Operating at the
            <span className="zx-title-accent"> frontier of digital change</span>
          </h1>

          <p className="zx-lede">
            Zegenx works inside the rapidly evolving technology and digital
            solutions industry — a sector transforming how businesses,
            organizations and people work, communicate and grow. We build
            innovative, reliable and practical solutions for the changing
            demands of the modern digital world.
          </p>
        </div>

        {/* Pillars */}
        <div className="zx-grid-cards">
          {PILLARS.map((item, i) => (
            <PillarCard key={item.id} item={item} index={i} />
          ))}
        </div>

        {/* Closing statement + stats */}
        <div ref={statRef} className={`zx-foot ${statShown ? "zx-in" : ""}`}>
          <p className="zx-foot-text">
            As the technology landscape evolves, we stay committed to learning,
            adapting and exploring new possibilities — helping businesses grow,
            stay competitive and prepare for a smarter, more connected future.
          </p>

          <div className="zx-stats">
            {STATS.map((s) => (
              <div key={s.label} className="zx-stat">
                <span className="zx-stat-value">{s.value}</span>
                <span className="zx-stat-label">{s.label}</span>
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
          padding: clamp(4rem, 9vw, 8rem) clamp(1.25rem, 5vw, 5rem);
          font-family: "Helvetica Neue", sans-serif;
        }

        .zx-wrap { max-width: 1180px; margin: 0 auto; }

        .zx-head { max-width: 780px; opacity: 0; transform: translateY(28px); transition: opacity 0.7s ease, transform 0.7s ease; }
        .zx-head.zx-in { opacity: 1; transform: none; }
        .zx-eyebrow {
          display: inline-flex; align-items: center; gap: 0.55rem;
          font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase;
          color: #5b4bd1; font-weight: 600;
          padding: 0.5rem 0.9rem; border: 1px solid rgba(124,92,255,0.22);
          border-radius: 999px; background: rgba(124,92,255,0.06);
        }
        .zx-dot { width: 7px; height: 7px; border-radius: 50%; background: #0ea5b7; box-shadow: 0 0 10px rgba(14,165,183,0.6); animation: zx-pulse 2.4s ease-in-out infinite; }
        @keyframes zx-pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(0.7)} }

        .zx-title {
          margin: 1.4rem 0 0;
          font-family: "Helvetica Neue", sans-serif;
          font-weight: 400;
          font-size: clamp(26px, 5vw, 40px);
          line-height: 1.1; letter-spacing: 0;
          color: #000000;
        }
        .zx-title-accent {
          background: linear-gradient(100deg, #0ea5b7, #7c5cff 55%, #e08a1e);
          -webkit-background-clip: text; background-clip: text; color: transparent;
        }
        .zx-lede {
          margin: 0.75rem 0 0; max-width: 640px;
          font-size: 14px; line-height: 1.7;
          color: #676767;
        }

        .zx-grid-cards {
          margin-top: clamp(2.5rem, 5vw, 4.5rem);
          display: grid; gap: clamp(1.75rem, 3vw, 2.75rem);
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
        }
        .zx-card {
          position: relative;
          opacity: 0; transform: translateY(34px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .zx-card.zx-in { opacity: 1; transform: none; }
        .zx-card:hover img { transform: scale(1.06); }

        .zx-card-media { position: relative; height: 170px; overflow: hidden; border-radius: 16px; }
        .zx-card-badge {
          position: absolute; top: 0.9rem; left: 0.9rem;
          font-size: 12px; font-weight: 600; letter-spacing: 0.1em;
          padding: 0.3rem 0.6rem; border-radius: 8px;
          border: 1px solid; background: rgba(255,255,255,0.9); backdrop-filter: blur(4px);
        }
        .zx-card-body { padding: 1.25rem 0 0; }
        .zx-card-line { display: block; width: 34px; height: 3px; border-radius: 3px; margin-bottom: 1rem; }
        .zx-card-title {
          margin: 0;
          font-family: "Helvetica Neue", sans-serif;
          font-weight: 600;
          font-size: 1.5rem;
          line-height: 1.2;
          color: #000000;
        }
        @media (min-width: 768px) { .zx-card-title { font-size: 1.875rem; } }
        .zx-card-text {
          margin: 0.6rem 0 0;
          font-family: "Helvetica Neue", sans-serif;
          font-size: 1rem; line-height: 1.65; color: #676767;
        }
        @media (min-width: 768px) { .zx-card-text { font-size: 1.125rem; } }

        .zx-foot {
          margin-top: clamp(3rem, 6vw, 5rem);
          display: grid; gap: clamp(2rem, 4vw, 3rem);
          grid-template-columns: 1fr; align-items: center;
          opacity: 0; transform: translateY(28px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .zx-foot.zx-in { opacity: 1; transform: none; }
        @media (min-width: 860px) { .zx-foot { grid-template-columns: 1.4fr 1fr; } }
        .zx-foot-text {
          margin: 0;
          font-family: "Helvetica Neue", sans-serif;
          font-weight: 400;
          font-size: clamp(20px, 3vw, 28px);
          line-height: 1.3; letter-spacing: 0;
          color: #000000;
        }
        .zx-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
        .zx-stat {
          padding: 0 0.4rem;
          text-align: center;
          border-left: 1px solid rgba(22,35,58,0.12);
        }
        .zx-stat:first-child { border-left: none; }
        .zx-stat-value {
          display: block;
          font-family: "Helvetica Neue", sans-serif;
          font-weight: 600;
          font-size: clamp(24px, 4vw, 32px);
          background: linear-gradient(120deg, #0ea5b7, #7c5cff);
          -webkit-background-clip: text; background-clip: text; color: transparent;
        }
        .zx-stat-label { display: block; margin-top: 0.35rem; font-size: 12px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: #676767; }

        @media (prefers-reduced-motion: reduce) {
          .zx-dot { animation: none !important; }
          .zx-head, .zx-card, .zx-foot { transition: none !important; opacity: 1 !important; transform: none !important; }
        }
      `}</style>
    </section>
  );
}
