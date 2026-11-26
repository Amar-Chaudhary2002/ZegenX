import { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";

/* =======================================================
   DATA
======================================================= */

const GROUPS = {
  Build: { accent: "#7A4FCC", soft: "#EDE6FB" },
  Grow: { accent: "#C98A1B", soft: "#FBF1DC" },
  Design: { accent: "#C2417A", soft: "#FBE6EF" },
};

const services = [
  {
    slug: "web-development-services",
    title: "Website Design & Development",
    short: "Web Development",
    group: "Build",
    desc: "Responsive, fast, and modern websites tailored to your business needs.",
    points: [
      "Custom design and build",
      "Speed and mobile-first layouts",
      "CMS and SEO-ready setup",
    ],
  },
  {
    slug: "custom-app-development",
    title: "Application Development",
    short: "App Development",
    group: "Build",
    desc: "Custom Android, iOS, and cross-platform apps built for performance and growth.",
    points: [
      "Android, iOS, and cross-platform",
      "API and backend integration",
      "Store launch support",
    ],
  },
  {
    slug: "digital-marketing-services",
    title: "Search Engine Optimization",
    short: "SEO",
    group: "Grow",
    desc: "Improve search visibility and attract quality organic traffic to your website.",
    points: [
      "Technical and on-page audits",
      "Keyword and content strategy",
      "Monthly ranking reports",
    ],
  },
  {
    slug: "digital-marketing-services",
    title: "Social Media Marketing",
    short: "Social Media",
    group: "Grow",
    desc: "Grow your brand with engaging content and targeted social campaigns.",
    points: ["Content calendars", "Community management", "Campaign planning"],
  },
  {
    slug: "digital-marketing-services",
    title: "Google & Meta Ads",
    short: "Google & Meta Ads",
    group: "Grow",
    desc: "Reach the right audience with targeted advertising campaigns built around your business goals.",
    points: [
      "Audience targeting",
      "Creative testing",
      "Budget and conversion tracking",
    ],
  },
  {
    slug: "design-services",
    title: "Branding & Creative Design",
    short: "Branding",
    group: "Design",
    desc: "Build a memorable brand with thoughtful creative design and visual identity.",
    points: [
      "Logo and visual identity",
      "Brand guidelines",
      "Marketing creatives",
    ],
  },
  {
    slug: "digital-marketing-services",
    title: "Content Marketing",
    short: "Content",
    group: "Grow",
    desc: "Create valuable content that attracts, engages, and supports customer growth.",
    points: [
      "Blogs and long-form articles",
      "Email and newsletters",
      "Content that supports SEO",
    ],
  },
  {
    slug: "ai-development-services",
    title: "Business Automation",
    short: "Automation",
    group: "Build",
    desc: "Automate repetitive workflows and business processes to improve efficiency and productivity.",
    points: [
      "Workflow mapping",
      "Tool and API integration",
      "AI-assisted processes",
    ],
  },
  {
    slug: "erp-software-development",
    title: "IT Consulting & Digital Solutions",
    short: "IT Consulting",
    group: "Build",
    desc: "Get practical technology guidance and digital solutions that support business growth and innovation.",
    points: [
      "Technology roadmap",
      "ERP and custom software",
      "Process and system review",
    ],
  },
];

const FILTERS = ["All", "Build", "Grow", "Design"];

/* =======================================================
   HOOKS
======================================================= */

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useCountUp(target, duration = 900) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (prefersReducedMotion()) {
      setValue(target);
      return undefined;
    }

    let raf;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const t = Math.min((now - start) / duration, 1);
          setValue(Math.round(target * (1 - Math.pow(1 - t, 3))));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target, duration]);

  return [ref, value];
}

/* =======================================================
   SMALL PIECES
======================================================= */

function Arrow({ size = 14 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function Stat({ target, label }) {
  const [ref, value] = useCountUp(target);
  return (
    <div ref={ref}>
      <p
        className="text-black tabular-nums"
        style={{
          fontFamily: '"Helvetica Neue", sans-serif',
          fontSize: "clamp(28px, 4vw, 40px)",
          lineHeight: 1,
        }}
      >
        {value}
      </p>
      <p className="text-[#676767] mt-1.5" style={{ fontSize: "14px" }}>
        {label}
      </p>
    </div>
  );
}

/* =======================================================
   HERO
======================================================= */

function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden"
      aria-labelledby="work-hero-heading"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 140% at 15% 0%, #EDE6FB 0%, #F7F4FC 45%, #FFFFFF 85%)",
        }}
      />

      {/* Slow aurora blobs: transform-only, GPU friendly */}
      <div aria-hidden="true" className="wk-blob wk-blob-a" />
      <div aria-hidden="true" className="wk-blob wk-blob-b" />

      {/* Navbar contrast band */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-37.5 sm:h-47.5 z-30"
        style={{
          background:
            "linear-gradient(to bottom, #1a0533 0%, rgba(26,5,51,0.75) 45%, rgba(26,5,51,0) 100%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 md:px-14 lg:px-20 pt-40 sm:pt-44 md:pt-52 pb-14 sm:pb-20">
        <h1
          id="work-hero-heading"
          className="text-black max-w-4xl"
          style={{
            fontFamily: '"Helvetica Neue", sans-serif',
            fontWeight: 400,
            fontSize: "clamp(36px, 7.5vw, 84px)",
            lineHeight: 1.02,
            letterSpacing: "-0.03em",
          }}
        >
          <span className="wk-mask">
            <span className="wk-line" style={{ "--d": "0ms" }}>
              Everything you need,
            </span>
          </span>
          <span className="wk-mask">
            <span className="wk-line" style={{ "--d": "120ms" }}>
              under one roof.
            </span>
          </span>
        </h1>

        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:items-end justify-between gap-10">
          <div className="wk-fade" style={{ "--d": "380ms" }}>
            <p
              className="text-[#676767] max-w-md leading-6 mb-8"
              style={{ fontFamily: "var(--font-sans)", fontSize: "16px" }}
            >
              Nine services, one team. From the first sketch to long-term
              growth, ZeGenX handles the full digital journey.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/contact"
                className="wk-btn inline-flex items-center gap-2 bg-black text-white font-medium px-7 py-3 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7B24C] focus-visible:ring-offset-2"
                style={{ fontFamily: "var(--font-sans)", fontSize: "15px" }}
              >
                Start a Project
                <span className="wk-btn-arrow">
                  <Arrow />
                </span>
              </Link>
              <a
                href="#capabilities"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-black/15 text-black hover:border-[#23004F] hover:text-[#23004F] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7B24C] focus-visible:ring-offset-2"
                style={{ fontFamily: "var(--font-sans)", fontSize: "15px" }}
              >
                Browse services
              </a>
            </div>
          </div>

          <div
            className="wk-fade flex gap-10 sm:gap-14"
            style={{ "--d": "520ms" }}
          >
            <Stat target={9} label="Services" />
            <Stat target={3} label="Disciplines" />
            <Stat target={1} label="Team" />
          </div>
        </div>
      </div>

      {/* Marquee ticker */}
      <div
        className="relative z-10 border-y border-[#23004F]/10 bg-white/60 backdrop-blur-sm overflow-hidden wk-marquee"
        aria-hidden="true"
      >
        <div className="wk-track">
          {[0, 1].map((copy) => (
            <ul key={copy} className="wk-set">
              {services.map((s) => (
                <li key={`${copy}-${s.short}`} className="wk-chip">
                  <span
                    className="wk-dot"
                    style={{ background: GROUPS[s.group].accent }}
                  />
                  {s.short}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =======================================================
   SPOTLIGHT PANEL (desktop)
======================================================= */

function Spotlight({ service }) {
  const g = GROUPS[service.group];
  return (
    <aside
      className="hidden lg:block sticky top-28 self-start"
      aria-label="Selected service details"
    >
      <div
        className="relative overflow-hidden rounded-3xl p-8 min-h-[420px] border border-black/5"
        style={{
          background: `linear-gradient(160deg, ${g.soft} 0%, #FFFFFF 70%)`,
          transition: "background 0.5s ease",
        }}
      >
        {/* Orbit graphic */}
        <div
          aria-hidden="true"
          className="wk-orbit"
          style={{ "--c": g.accent }}
        >
          <span />
          <span />
          <span />
        </div>

        <div key={service.title} className="wk-swap relative">
          <p
            className="inline-flex items-center gap-2 text-sm font-medium"
            style={{ color: g.accent, fontFamily: "var(--font-sans)" }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full motion-safe:animate-pulse"
              style={{ background: g.accent }}
            />
            {service.group}
          </p>

          <h3
            className="text-black mt-3 mb-4"
            style={{
              fontFamily: '"Helvetica Neue", sans-serif',
              fontWeight: 400,
              fontSize: "30px",
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
            }}
          >
            {service.title}
          </h3>

          <p
            className="text-[#676767] leading-6 mb-6 max-w-sm"
            style={{ fontFamily: "var(--font-sans)", fontSize: "16px" }}
          >
            {service.desc}
          </p>

          <ul className="space-y-2.5 mb-8">
            {service.points.map((p) => (
              <li
                key={p}
                className="flex items-start gap-3 text-black"
                style={{ fontFamily: "var(--font-sans)", fontSize: "15px" }}
              >
                <svg
                  className="mt-0.5 shrink-0"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={g.accent}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m5 12 5 5L20 7" />
                </svg>
                {p}
              </li>
            ))}
          </ul>

          <Link
            to={`/services/${service.slug}`}
            className="wk-btn inline-flex items-center gap-2 bg-black text-white font-medium px-6 py-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7B24C] focus-visible:ring-offset-2"
            style={{ fontFamily: "var(--font-sans)", fontSize: "15px" }}
          >
            Explore service
            <span className="wk-btn-arrow">
              <Arrow />
            </span>
          </Link>
        </div>
      </div>
    </aside>
  );
}

/* =======================================================
   CAPABILITY INDEX
======================================================= */

function CapabilityIndex() {
  const [filter, setFilter] = useState("All");
  const [activeTitle, setActiveTitle] = useState(services[0].title);
  const listRef = useRef(null);
  const frame = useRef(0);

  const visible =
    filter === "All" ? services : services.filter((s) => s.group === filter);
  const active = visible.find((s) => s.title === activeTitle) || visible[0];

  // Cursor glow: updates CSS variables directly, no React re-render.
  const onMove = useCallback((e) => {
    const node = listRef.current;
    if (!node || frame.current) return;
    const { clientX, clientY } = e;
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      const r = node.getBoundingClientRect();
      node.style.setProperty("--mx", `${clientX - r.left}px`);
      node.style.setProperty("--my", `${clientY - r.top}px`);
    });
  }, []);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  return (
    <section
      id="capabilities"
      className="w-full bg-white px-5 sm:px-8 md:px-14 lg:px-20 py-16 sm:py-20 md:py-24 scroll-mt-24"
      aria-labelledby="capabilities-heading"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <h2
            id="capabilities-heading"
            className="text-black"
            style={{
              fontFamily: '"Helvetica Neue", sans-serif',
              fontWeight: 400,
              fontSize: "clamp(26px, 4vw, 40px)",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            What we do
          </h2>

          <div
            role="tablist"
            aria-label="Filter services by discipline"
            className="inline-flex p-1 rounded-full bg-gray-100 w-fit"
          >
            {FILTERS.map((f) => {
              const on = filter === f;
              return (
                <button
                  key={f}
                  role="tab"
                  aria-selected={on}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7B24C] ${
                    on
                      ? "bg-[#23004F] text-white shadow-md"
                      : "text-[#676767] hover:text-black"
                  }`}
                  style={{ fontFamily: "var(--font-sans)", fontSize: "14px" }}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-10 xl:gap-16">
          {/* List */}
          <div
            ref={listRef}
            onMouseMove={onMove}
            className="wk-list relative"
            key={filter}
          >
            <div aria-hidden="true" className="wk-glow" />

            {visible.map((service, i) => {
              const g = GROUPS[service.group];
              const isActive = active.title === service.title;

              return (
                <Link
                  key={service.title}
                  to={`/services/${service.slug}`}
                  onMouseEnter={() => setActiveTitle(service.title)}
                  onFocus={() => setActiveTitle(service.title)}
                  aria-label={`Learn more about ${service.title}`}
                  className="wk-row group relative flex items-center justify-between gap-6 py-7 sm:py-8 border-b border-gray-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7B24C] focus-visible:ring-offset-2 rounded-sm"
                  data-active={isActive}
                  style={{ "--i": i, "--accent": g.accent }}
                >
                  <span
                    aria-hidden="true"
                    className="wk-rail"
                    style={{ background: g.accent }}
                  />

                  <div className="wk-shift min-w-0">
                    <p
                      className="text-sm mb-1.5"
                      style={{
                        color: g.accent,
                        fontFamily: "var(--font-sans)",
                      }}
                    >
                      {service.group}
                    </p>
                    <h3
                      className="text-black"
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontWeight: 400,
                        fontSize: "clamp(22px, 3vw, 34px)",
                        lineHeight: 1.15,
                        letterSpacing: "-0.015em",
                      }}
                    >
                      {service.title}
                    </h3>
                    <p
                      className="lg:hidden text-[#676767] leading-6 mt-2 max-w-md"
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontSize: "16px",
                      }}
                    >
                      {service.desc}
                    </p>
                  </div>

                  <span className="wk-go shrink-0" aria-hidden="true">
                    <Arrow size={16} />
                  </span>
                </Link>
              );
            })}
          </div>

          <Spotlight service={active} />
        </div>

        {/* Closing CTA */}
        <div className="mt-20 sm:mt-24 rounded-3xl bg-[#23004F] text-white px-7 sm:px-12 py-12 sm:py-14 flex flex-col md:flex-row md:items-center justify-between gap-8 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute -right-24 -top-24 w-72 h-72 rounded-full opacity-50 blur-3xl"
            style={{ background: "#7A4FCC" }}
          />
          <div className="relative">
            <h3
              style={{
                fontFamily: '"Helvetica Neue", sans-serif',
                fontWeight: 400,
                fontSize: "clamp(24px, 3.6vw, 38px)",
                lineHeight: 1.12,
                letterSpacing: "-0.02em",
              }}
            >
              Not sure which service fits?
            </h3>
            <p
              className="mt-3 text-white/70 max-w-md leading-6"
              style={{ fontFamily: "var(--font-sans)", fontSize: "16px" }}
            >
              Tell us your goal and we will recommend where to start.
            </p>
          </div>

          <Link
            to="/contact"
            className="wk-btn relative inline-flex items-center gap-2 bg-[#E7B24C] text-black font-medium px-7 py-3 rounded-full w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#23004F]"
            style={{ fontFamily: "var(--font-sans)", fontSize: "15px" }}
          >
            Schedule a call
            <span className="wk-btn-arrow">
              <Arrow />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* =======================================================
   PAGE
======================================================= */

export default function WorkSection() {
  return (
    <>
      <Hero />
      <CapabilityIndex />

      <style>{`
        /* ---------- Load sequence (runs once) ---------- */
        .wk-mask { display: block; overflow: hidden; padding-bottom: 0.08em; }
        .wk-line {
          display: block;
          transform: translateY(105%);
          animation: wk-rise 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
          animation-delay: var(--d, 0ms);
        }
        .wk-fade {
          opacity: 0;
          transform: translateY(14px);
          animation: wk-in 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
          animation-delay: var(--d, 0ms);
        }
        @keyframes wk-rise { to { transform: translateY(0); } }
        @keyframes wk-in { to { opacity: 1; transform: translateY(0); } }

        /* ---------- Aurora blobs ---------- */
        .wk-blob {
          position: absolute;
          border-radius: 9999px;
          filter: blur(70px);
          pointer-events: none;
          will-change: transform;
        }
        .wk-blob-a {
          right: -8%; top: 12%; width: 480px; height: 480px;
          background: radial-gradient(circle, #7A4FCC 0%, rgba(122,79,204,0) 70%);
          opacity: 0.55;
          animation: wk-drift-a 14s ease-in-out infinite;
        }
        .wk-blob-b {
          right: 22%; bottom: -12%; width: 360px; height: 360px;
          background: radial-gradient(circle, #E7B24C 0%, rgba(231,178,76,0) 70%);
          opacity: 0.28;
          animation: wk-drift-b 18s ease-in-out infinite;
        }
        @keyframes wk-drift-a { 50% { transform: translate3d(-60px, 40px, 0) scale(1.08); } }
        @keyframes wk-drift-b { 50% { transform: translate3d(50px, -30px, 0) scale(1.12); } }

        /* ---------- Marquee ---------- */
        .wk-track { display: flex; width: max-content; animation: wk-scroll 38s linear infinite; }
        .wk-marquee:hover .wk-track { animation-play-state: paused; }
        .wk-set { display: flex; flex-shrink: 0; list-style: none; margin: 0; padding: 0; }
        .wk-chip {
          display: inline-flex; align-items: center; gap: 10px;
          padding: 16px 28px; white-space: nowrap;
          font-family: var(--font-sans); font-size: 15px; color: #23004F;
        }
        .wk-dot { width: 6px; height: 6px; border-radius: 9999px; }
        @keyframes wk-scroll { to { transform: translate3d(-50%, 0, 0); } }

        /* ---------- Buttons ---------- */
        .wk-btn { transition: transform 0.2s ease, box-shadow 0.2s ease; }
        .wk-btn:hover { transform: translateY(-2px); box-shadow: 0 10px 24px -10px rgba(35,0,79,0.55); }
        .wk-btn:active { transform: scale(0.98); }
        .wk-btn-arrow { display: inline-flex; transition: transform 0.25s ease; }
        .wk-btn:hover .wk-btn-arrow { transform: translateX(4px); }

        /* ---------- List ---------- */
        .wk-glow {
          position: absolute; inset: 0; pointer-events: none; opacity: 0;
          transition: opacity 0.3s ease;
          background: radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(122,79,204,0.10), transparent 70%);
        }
        .wk-list:hover .wk-glow { opacity: 1; }

        .wk-row {
          opacity: 0;
          transform: translateY(10px);
          animation: wk-in 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
          animation-delay: calc(var(--i) * 45ms);
        }
        .wk-rail {
          position: absolute; left: 0; top: 18%; bottom: 18%; width: 3px;
          border-radius: 3px; transform: scaleY(0); transform-origin: center;
          transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
        }
        .wk-row[data-active="true"] .wk-rail { transform: scaleY(1); }
        .wk-shift { transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1); }
        .wk-row[data-active="true"] .wk-shift { transform: translateX(18px); }

        .wk-go {
          display: inline-flex; align-items: center; justify-content: center;
          width: 44px; height: 44px; border-radius: 9999px;
          border: 1px solid #e5e7eb; color: #23004F;
          transition: background 0.3s ease, color 0.3s ease, transform 0.3s ease, border-color 0.3s ease;
        }
        .wk-row[data-active="true"] .wk-go {
          background: var(--accent); border-color: var(--accent); color: #fff;
          transform: rotate(-45deg);
        }

        /* ---------- Spotlight ---------- */
        .wk-swap { animation: wk-swap 0.45s cubic-bezier(0.2, 0.8, 0.2, 1); }
        @keyframes wk-swap {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .wk-orbit {
          position: absolute; right: -90px; bottom: -90px; width: 300px; height: 300px;
          pointer-events: none;
        }
        .wk-orbit span {
          position: absolute; inset: 0; border-radius: 9999px;
          border: 1px solid var(--c); opacity: 0.35;
          animation: wk-spin 22s linear infinite;
        }
        .wk-orbit span:nth-child(2) { inset: 38px; animation-duration: 16s; animation-direction: reverse; border-style: dashed; }
        .wk-orbit span:nth-child(3) { inset: 80px; animation-duration: 11s; opacity: 0.55; }
        @keyframes wk-spin { to { transform: rotate(360deg); } }

        /* ---------- Reduced motion ---------- */
        @media (prefers-reduced-motion: reduce) {
          .wk-line, .wk-fade, .wk-row { animation: none; opacity: 1; transform: none; }
          .wk-blob, .wk-track, .wk-orbit span, .wk-swap { animation: none; }
          .wk-btn, .wk-btn-arrow, .wk-shift, .wk-rail, .wk-go { transition: none; }
        }
      `}</style>
    </>
  );
}
