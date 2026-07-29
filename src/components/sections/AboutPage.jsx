import React, { useState } from "react";
import StatsSection from "./StatsSection";
import aboutBg from "../../assets/about-bg.webp";

// Hero gradient you provided
const HERO_GRADIENT =
  "linear-gradient(180deg, #0D0016 0%, #1F0235 91.7%, #48027C 100%), linear-gradient(0deg, rgba(0,0,0,0.4), rgba(0,0,0,0.4))";

// Shared type scale — fixed size on every screen. Font families are left untouched.
const BODY_PX = "16px"; // subtitles, descriptions, body paragraphs, name labels
const BTN_PX = "15px"; // buttons

const team = Array.from({ length: 4 }, () => ({
  name: "John Doe",
  role: "Founder of ZeGenX",
}));

const testimonials = [
  {
    name: "Oliver Davis",
    quote:
      "I was skeptical at first, but the results were both reliable and impressive. We have been using it daily and it has helped immensely.",
  },
  {
    name: "Charlotte King",
    quote:
      "Working with the team was seamless. The quality of delivery and attention to detail exceeded our expectations across the board.",
  },
  {
    name: "Isabella Moore",
    quote:
      "Their approach is my go-to for growth. The strategy is sharp, and it is great for building long-term brand value.",
  },
  {
    name: "Sophia Parker",
    quote:
      "As a long-time client, I could not be happier with the support. The team targets the right goals and delivers every time.",
  },
];

const contactInfo = [
  {
    label: "Email",
    value: "support@zegenx.com",
    href: "mailto:support@zegenx.com",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-10 6L2 7" />
      </svg>
    ),
  },
  {
    label: "Phone / WhatsApp",
    value: "+91 98765 43210",
    href: "tel:+919876543210",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
      </svg>
    ),
  },
  {
    label: "Address",
    value:
      "JCBL India Pvt. Ltd., Plot No. 583, Industrial Area, Phase 9, Mohali 160083 (Punjab), India",
    href: "#",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
];

export default function AboutPage() {
  const [activeReview, setActiveReview] = useState(0);

  return (
    <div className="w-full bg-white">
      {/* ── Hero ── */}
      <section className="relative w-full min-h-[80vh] md:min-h-[90vh] flex items-end justify-center overflow-hidden pb-16 md:pb-20 pt-38">
        <img
          src={aboutBg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />
        <div
          className="absolute inset-0"
          style={{ background: HERO_GRADIENT, opacity: 0.9 }}
        />

        <div className="relative z-10 text-center px-4 max-w-5xl">
          <h1
            className="text-white text-6xl sm:text-7xl md:text-8xl mb-8"
            style={{
              fontFamily: "var(--font-garamond)",
              letterSpacing: "-0.02em",
            }}
          >
            About Us
          </h1>
          <p
            className="text-white font-normal leading-relaxed max-w-5xl mx-auto mb-10 sm:mb-10"
            style={{
              fontFamily: "var(--font-Helvetica Neue)",
              fontSize: BODY_PX,
            }}
          >
            Zegenx IT Solutions and Marketing Pvt. Ltd. is a forward-thinking
            company dedicated to delivering innovative IT solutions and
            strategic digital marketing services. We help startups, small
            businesses, and enterprises accelerate growth through custom
            software development, website and mobile app development, cloud
            solutions, SEO, branding, and digital marketing. Our client-focused
            approach combines technology, creativity, and data-driven strategies
            to deliver measurable results. Committed to quality, innovation, and
            customer satisfaction, we build reliable, scalable, and future-ready
            solutions that empower businesses to strengthen their digital
            presence, improve operational efficiency, and achieve long-term
            success in an ever-evolving digital world.
          </p>
        </div>
      </section>

      {/* ── Explore services + stats ── */}
      <section className="px-6 sm:px-8 md:px-14 lg:px-20 py-14 md:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-10">
            <div>
              <h2
                className="text-black mb-3"
                style={{
                  fontFamily: '"Helvetica Neue", sans-serif',
                  fontWeight: 400,
                  fontStyle: "normal",
                  fontSize: "clamp(26px, 5vw, 40px)",
                  lineHeight: "1.1",
                  letterSpacing: "0",
                }}
              >
                Explore all the services
              </h2>
              <p
                className="text-[#676767] max-w-1xl mx-auto"
                style={{
                  fontFamily: "var(--font-Helvetica Neue)",
                  fontSize: BODY_PX,
                }}
              >
                Discover a range of premium picks &mdash; explore our categories
                and find what suits your needs the best.
              </p>
            </div>
          </div>

          {/* stat cards — bottom-aligned, staggered heights, gradient tints */}
          <StatsSection />
        </div>
      </section>

      {/* ── Vision / Mission band ── */}
      <section
        className="px-6 sm:px-8 md:px-14 py-12 md:py-16"
        style={{ backgroundColor: "#23004F" }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <h2
            className="text-white text-2xl sm:text-3xl md:text-4xl leading-snug mb-8"
            style={{ fontFamily: "var(--font-Helvetica Neue)" }}
          >
            Our <span style={{ color: "#EEAD58" }}>vision</span> is to inspire
            innovation,
            <br className="hidden sm:block" /> and{" "}
            <span style={{ color: "#EEAD58" }}>mission</span> is to refine every
            detail.
          </h2>
          <p
            className="text-white/80 leading-6 mb-6 text-center leading-7 max-w-xl mx-auto"
            style={{
              fontFamily: "var(--font-Helvetica Neue)",
              fontSize: BODY_PX,
            }}
          >
            At ZeGenX, we don't just design websites or develop technology—we
            create digital experiences that reflect your vision, earn customer
            trust, and help your business thrive in a competitive digital
            landscape.
          </p>
        </div>
      </section>

      {/* ── Meet the core team ── */}
      <section className="px-6 sm:px-8 md:px-14 lg:px-20 py-14 md:py-20">
        <div className="max-w-7xl mx-auto">
          <h2
            className="text-black mb-8 text-center"
            style={{
              fontFamily: '"Helvetica Neue", sans-serif',
              fontWeight: 400,
              fontStyle: "normal",
              fontSize: "clamp(26px, 5vw, 40px)",
              lineHeight: "1.1",
              letterSpacing: "0",
            }}
          >
            Meet the core team
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {team.map((m, i) => (
              <div
                key={i}
                className="relative rounded-2xl overflow-hidden aspect-[3/4] group"
              >
                {/* Replace this block with <img src={...} className="w-full h-full object-cover" /> */}
                <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <p
                    className="text-white font-semibold"
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: BODY_PX,
                    }}
                  >
                    {m.name}
                  </p>
                  <p
                    className="text-white/70"
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: BODY_PX,
                    }}
                  >
                    {m.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Wanna Join Us CTA ── */}
      <section className="px-6 sm:px-8 md:px-14 lg:px-20 pb-14 md:pb-20">
        <div
          className="max-w-7xl mx-auto rounded-2xl px-7 sm:px-10 md:px-14 py-10 md:py-14 flex flex-col md:flex-row md:items-center justify-between gap-6"
          style={{ backgroundColor: "#23004F" }}
        >
          <div>
            <h3
              className="text-white text-2xl sm:text-3xl md:text-4xl leading-snug mb-2"
              style={{ fontFamily: "var(--font-Helvetica Neue)" }}
            >
              Wanna Join Us?
            </h3>
            <p
              className="text-white/80 leading-6 mb-6 text-start leading-7 max-w-xl mx-auto"
              style={{
                fontFamily: "var(--font-Helvetica Neue)",
                fontSize: BODY_PX,
              }}
            >
              We handle all the logistics &mdash; scheduling around complex
              calendars, providing background information, ensuring
              confidentiality, and delivering high-quality work every time.
            </p>
          </div>
          <button
            className="self-start md:self-auto bg-white text-[#23004F] font-medium px-7 py-3 rounded-full hover:bg-white/90 transition flex-shrink-0"
            style={{ fontFamily: "var(--font-sans)", fontSize: BTN_PX }}
          >
            Explore Career
          </button>
        </div>
      </section>

      {/* ── Trusted By testimonials ── */}
      <section className="px-6 sm:px-8 md:px-14 lg:px-20 py-14 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2
            className="text-black mb-5 text-center"
            style={{
              fontFamily: '"Helvetica Neue", sans-serif',
              fontWeight: 400,
              fontStyle: "normal",
              fontSize: "clamp(26px, 5vw, 40px)",
              lineHeight: "1.1",
              letterSpacing: "0",
            }}
          >
            Trusted By leaders from various industries
          </h2>
          <p
            className="text-[#676767] text-center max-w-2xl mx-auto mb-5 sm:mb-8"
            style={{ fontFamily: "var(--font-sans)", fontSize: BODY_PX }}
          >
            At ZeGenX, we merge creativity, technology, and strategy to build
            futuristic brand experiences that help businesses grow, stand out,
            and scale in the modern digital world.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {testimonials.map((t, i) => (
              <div key={t.name}>
                <div
                  className="relative rounded-2xl overflow-hidden aspect-video mb-4 cursor-pointer group"
                  onClick={() => setActiveReview(i)}
                >
                  {/* Replace with <img src={...} className="w-full h-full object-cover" /> */}
                  <div className="w-full h-full bg-gradient-to-br from-gray-400 to-gray-600" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition" />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="w-11 h-11 rounded-full bg-white/90 flex items-center justify-center">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="#23004F"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  </span>
                </div>
                <p
                  className="text-gray-600 leading-6 mb-3"
                  style={{ fontFamily: "var(--font-sans)", fontSize: BODY_PX }}
                >
                  {t.quote}
                </p>
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-300 to-purple-500 flex-shrink-0" />
                  <span
                    className="text-gray-900 font-medium"
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: BODY_PX,
                    }}
                  >
                    {t.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
