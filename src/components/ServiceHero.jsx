"use client";
import { CheckCircle2, ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
// Note: breadcrumb was removed — the real site Navbar (rendered by your
// Layout component) already shows Home/Services/etc, so a second nav-style
// row here was duplicating it and visually colliding with it.

/**
 * ServiceHero
 * Left: eyebrow tag → headline (with gradient-underlined highlight) →
 * description → checklist → CTAs.
 * Right: hero image, capped to a fixed frame, on a soft layered
 * background with a floating trust badge for depth.
 *
 * Props:
 *  - title       (string) plain part of the headline
 *  - highlight   (string) the accented part of the headline
 *  - description (string)
 *  - features    (string[]) optional checklist items
 *  - heroImage   (string) imported image path for the right-side visual
 */
export default function ServiceHero({
  title,
  highlight,
  description,
  features = [],
  heroImage,
}) {
  return (
    <section className="relative w-full bg-[#FBF3EE] overflow-hidden px-5 sm:px-8 md:px-14 py-10 sm:py-12 md:py-16">
      <style>{`
        @keyframes heroFadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes heroFadeIn {
          from { opacity: 0; transform: scale(0.97); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes badgeFloat {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-8px); }
        }
        .hero-fade-1 { animation: heroFadeUp 0.6s cubic-bezier(0.16,1,0.3,1) both; }
        .hero-fade-2 { animation: heroFadeUp 0.6s cubic-bezier(0.16,1,0.3,1) 0.1s both; }
        .hero-fade-3 { animation: heroFadeUp 0.6s cubic-bezier(0.16,1,0.3,1) 0.2s both; }
        .hero-fade-4 { animation: heroFadeUp 0.6s cubic-bezier(0.16,1,0.3,1) 0.3s both; }
        .hero-fade-5 { animation: heroFadeUp 0.6s cubic-bezier(0.16,1,0.3,1) 0.4s both; }
        .hero-image-in { animation: heroFadeIn 0.7s cubic-bezier(0.16,1,0.3,1) 0.15s both; }
        .hero-badge-float { animation: badgeFloat 4.5s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .hero-fade-1, .hero-fade-2, .hero-fade-3, .hero-fade-4, .hero-fade-5,
          .hero-image-in, .hero-badge-float { animation: none; }
        }
      `}</style>

      {/* ── Decorative background layer ── */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#2E7BEE]/10 blur-3xl" />
        <div className="absolute top-1/3 -left-32 w-[320px] h-[320px] rounded-full bg-[#F2A65A]/10 blur-3xl" />
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.35]"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="heroGrid"
              width="42"
              height="42"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 42 0 L 0 0 0 42"
                fill="none"
                stroke="#00000008"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#heroGrid)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* ── Left: text content ── */}
          <div>
            <div
              className="hero-fade-2 inline-flex items-center gap-2 rounded-full bg-white border border-black/10 px-4 py-1.5 mb-5 shadow-sm"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              <Sparkles size={14} className="text-[#2E7BEE]" />
              <span className="text-[11px] sm:text-xs font-semibold tracking-wide uppercase text-black/70">
                ZeGenX Services
              </span>
            </div>

            <h1
              className="hero-fade-3 text-black font-bold mb-2"
              style={{
                fontFamily: '"Helvetica Neue", sans-serif',
                fontSize: "clamp(26px, 3.6vw, 40px)",
                lineHeight: "1.15",
                letterSpacing: "-0.01em",
              }}
            >
              {title}{" "}
              <span className="relative inline-block text-[#2E7BEE]">
                {highlight}
                <svg
                  className="absolute left-0 -bottom-1 w-full"
                  height="10"
                  viewBox="0 0 200 10"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M0 6 Q 50 0, 100 6 T 200 6"
                    fill="none"
                    stroke="url(#underlineGradient)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient
                      id="underlineGradient"
                      x1="0"
                      y1="0"
                      x2="1"
                      y2="0"
                    >
                      <stop offset="0%" stopColor="#2E7BEE" />
                      <stop offset="100%" stopColor="#F2A65A" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </h1>

            <p
              className="hero-fade-3 text-gray-500 text-sm sm:text-base leading-relaxed max-w-xl mt-4 mb-6"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              {description}
            </p>

            {features.length > 0 && (
              <div className="hero-fade-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-7">
                {features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-2.5 bg-white/70 border border-black/5 rounded-xl px-3.5 py-2.5"
                  >
                    <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#2E7BEE]/10 shrink-0">
                      <CheckCircle2 size={14} className="text-[#2E7BEE]" />
                    </span>
                    <span
                      className="text-black text-sm font-medium"
                      style={{ fontFamily: "var(--font-sans)" }}
                    >
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="hero-fade-5 flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 bg-black text-white text-sm font-semibold rounded-full px-5 py-3 transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Get a Free Consultation
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
              <Link
                to="/work"
                className="inline-flex items-center gap-2 border border-black/15 text-black text-sm font-semibold rounded-full px-5 py-3 transition-colors duration-300 hover:bg-black hover:text-white"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                View Our Work
              </Link>
            </div>
          </div>

          {/* ── Right: image mockup ── */}
          <div className="hero-image-in relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[320px] sm:max-w-sm">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-[#2E7BEE]/15 to-[#F2A65A]/10 blur-2xl" />

              {heroImage ? (
                <img
                  src={heroImage}
                  alt={`${title} ${highlight}`}
                  className="relative z-10 w-full aspect-[4/5] object-cover rounded-3xl shadow-xl"
                />
              ) : (
                <div className="relative z-10 w-full aspect-[4/5] rounded-3xl bg-white/70 border border-black/5 flex items-center justify-center">
                  <span
                    className="text-gray-400 text-sm text-center px-8"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    Add heroImage in servicesData.js
                  </span>
                </div>
              )}

              {/* Floating trust badge */}
              <div className="hero-badge-float absolute -bottom-4 -left-4 sm:-left-6 z-20 bg-white rounded-2xl shadow-lg border border-black/5 px-3.5 py-2.5 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#2E7BEE]/10 flex items-center justify-center shrink-0">
                  <CheckCircle2 size={16} className="text-[#2E7BEE]" />
                </div>
                <div style={{ fontFamily: "var(--font-sans)" }}>
                  <p className="text-black text-xs font-bold leading-tight">
                    98% Satisfaction
                  </p>
                  <p className="text-gray-400 text-[11px] leading-tight">
                    Trusted by 50+ brands
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
