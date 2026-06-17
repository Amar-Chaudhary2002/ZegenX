import React, { useState } from "react";
import Navbar from "../layout/Navbar";
import Footer from "../layout/Footer";

// You already have this one — replace path if needed
import aboutBg from "../../assets/about-bg.webp";

// Hero gradient you provided
const HERO_GRADIENT =
  "linear-gradient(180deg, #0D0016 0%, #1F0235 91.7%, #48027C 100%), linear-gradient(0deg, rgba(0,0,0,0.4), rgba(0,0,0,0.4))";

const brands = [
  "Google",
  "Ford",
  "Coinbase",
  "Asian Paints",
  "Dribbble",
  "Pepsi",
  "Slack",
  "Oppo",
];

const stats = [
  {
    value: "9x",
    text: "ROI on Research, maximizing outcomes for every client.",
    chart: true,
    span: "lg:row-span-2",
  },
  {
    value: "96%",
    text: "Client success rate's reliability through data-driven solutions.",
    tint: "bg-purple-50",
    note: "Client Success Rate",
  },
  {
    value: "87%",
    text: "Client retention rate built on accuracy, trust & insights.",
    tint: "bg-[#23004F] text-white",
    small: true,
  },
  {
    value: "$52Cr",
    text: "Saved annually through data-driven strategies.",
    tint: "bg-purple-100",
  },
  {
    value: "400+",
    text: "Data specialists support available in-house for you.",
    tint: "bg-gray-50",
    span: "lg:row-span-2",
  },
];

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
      <section className="relative w-full min-h-[80vh] md:min-h-[90vh] flex items-center justify-center overflow-hidden">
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
        <div className="absolute top-0 left-0 right-0 z-50">
          <Navbar />
        </div>
        <div className="relative z-10 text-center px-6 max-w-3xl">
          <h1
            className="text-white text-6xl sm:text-7xl md:text-8xl mb-6"
            style={{
              fontFamily: "var(--font-garamond)",
              letterSpacing: "-0.02em",
            }}
          >
            About Us
          </h1>
          <p
            className="text-white/70 text-sm sm:text-base leading-7 max-w-xl mx-auto"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            ZeGenX is a virtual concierge that helps beauty brands create
            smarter, more personal shopping experiences, by turning product
            discovery into insightful, human-centred conversations that drive
            data-driven decisions.
          </p>
        </div>
      </section>

      {/* ── Explore services + stats ── */}
      <section className="px-6 sm:px-8 md:px-14 lg:px-20 py-14 md:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-10">
            <div>
              <h2
                className="text-gray-900 text-2xl sm:text-3xl md:text-4xl mb-2"
                style={{ fontFamily: "var(--font-garamond)" }}
              >
                Explore all the services
              </h2>
              <p
                className="text-gray-500 text-sm max-w-md"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Discover a range of premium picks &mdash; explore our categories
                and find what suits your needs the best.
              </p>
            </div>
            <button
              className="self-start sm:self-auto bg-black text-white text-sm font-medium px-6 py-2.5 rounded-full hover:bg-gray-900 transition"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              View All
            </button>
          </div>

          {/* brand logos */}
          <div className="flex flex-wrap items-center justify-between gap-6 sm:gap-8 py-8 border-y border-gray-100 mb-12 opacity-60">
            {brands.map((b) => (
              <span
                key={b}
                className="text-gray-400 text-base sm:text-lg font-semibold"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                {b}
              </span>
            ))}
          </div>

          {/* stat cards */}
          {/* stat cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 auto-rows-fr">
            {stats.map((s) => (
              <div
                key={s.value}
                className={`rounded-2xl p-6 min-h-[260px] flex flex-col justify-between ${s.tint || "bg-purple-50"}`}
              >
                <div>
                  <p
                    className={`text-3xl sm:text-4xl font-semibold mb-2 ${s.tint?.includes("text-white") ? "text-white" : "text-gray-900"}`}
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    {s.value}
                  </p>
                  <p
                    className={`text-xs sm:text-sm leading-6 ${s.tint?.includes("text-white") ? "text-white/70" : "text-gray-500"}`}
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    {s.text}
                  </p>
                </div>
                {s.chart && (
                  <svg
                    viewBox="0 0 200 80"
                    className="w-full h-16 mt-4"
                    fill="none"
                  >
                    <polyline
                      points="0,70 40,55 70,60 110,30 150,40 200,5"
                      stroke="#9333ea"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="200" cy="5" r="4" fill="#9333ea" />
                  </svg>
                )}
                {s.note && (
                  <p
                    className="text-[11px] text-gray-400 mt-4 text-right"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    8k {s.note}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Vision / Mission band ── */}
      <section
        className="px-6 sm:px-8 md:px-14 py-12 md:py-16"
        style={{ backgroundColor: "#23004F" }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <h2
            className="text-white text-2xl sm:text-3xl md:text-4xl leading-snug mb-5"
            style={{ fontFamily: "var(--font-garamond)" }}
          >
            Our <span style={{ color: "#E0A23C" }}>vision</span> is to inspire
            innovation,
            <br className="hidden sm:block" /> and{" "}
            <span style={{ color: "#E0A23C" }}>mission</span> is to refine every
            detail.
          </h2>
          <p
            className="text-white/55 text-sm leading-7 max-w-xl mx-auto"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            At ZeGenX, every idea begins with a bold vision and takes shape
            through thoughtful design. We merge creativity with craftsmanship to
            elevate everyday living.
          </p>
        </div>
      </section>

      {/* ── Meet the core team ── */}
      <section className="px-6 sm:px-8 md:px-14 lg:px-20 py-14 md:py-20">
        <div className="max-w-7xl mx-auto">
          <h2
            className="text-gray-900 text-center text-2xl sm:text-3xl md:text-4xl mb-10"
            style={{ fontFamily: "var(--font-garamond)" }}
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
                    className="text-white text-sm font-semibold"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    {m.name}
                  </p>
                  <p
                    className="text-white/70 text-xs"
                    style={{ fontFamily: "var(--font-sans)" }}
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
              className="text-white text-2xl sm:text-3xl mb-3"
              style={{ fontFamily: "var(--font-garamond)" }}
            >
              Wanna Join Us?
            </h3>
            <p
              className="text-white/55 text-sm leading-7 max-w-md"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              We handle all the logistics &mdash; scheduling around complex
              calendars, providing background information, ensuring
              confidentiality, and delivering high-quality work every time.
            </p>
          </div>
          <button
            className="self-start md:self-auto bg-white text-[#23004F] text-sm font-medium px-7 py-3 rounded-full hover:bg-white/90 transition flex-shrink-0"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            Explore Career
          </button>
        </div>
      </section>

      {/* ── Trusted By testimonials ── */}
      <section className="px-6 sm:px-8 md:px-14 lg:px-20 py-14 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2
            className="text-gray-900 text-center text-2xl sm:text-3xl md:text-4xl mb-3"
            style={{ fontFamily: "var(--font-garamond)" }}
          >
            Trusted By leaders from various industries
          </h2>
          <p
            className="text-gray-500 text-sm text-center max-w-2xl mx-auto mb-10"
            style={{ fontFamily: "var(--font-sans)" }}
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
                  className="text-gray-600 text-xs leading-6 mb-3"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {t.quote}
                </p>
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-300 to-purple-500 flex-shrink-0" />
                  <span
                    className="text-gray-900 text-sm font-medium"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    {t.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Purple contact info card ── */}
      <section className="px-6 sm:px-8 md:px-14 lg:px-20 py-14 md:py-20">
        <div
          className="max-w-7xl mx-auto rounded-2xl px-7 sm:px-10 md:px-14 py-10 md:py-12"
          style={{ backgroundColor: "#23004F" }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_2fr] gap-10 lg:gap-12 items-center">
            <div>
              <h3
                className="text-white text-2xl sm:text-3xl leading-snug mb-4"
                style={{ fontFamily: "var(--font-garamond)" }}
              >
                ZeGenX &mdash; where creativity meets technology.
              </h3>
              <p
                className="text-white/55 text-sm leading-7 max-w-sm"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                ZeGenX is a next-generation marketing and IT company helping
                brands build powerful digital identities, scalable tech
                solutions, and high-performing online experiences. From branding
                and UI/UX to development, SEO, and digital growth.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {contactInfo.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-start gap-4 group"
                >
                  <span className="w-11 h-11 rounded-full bg-white/10 group-hover:bg-white/20 text-white flex items-center justify-center flex-shrink-0 transition-colors duration-300">
                    {item.icon}
                  </span>
                  <div className="min-w-0">
                    <p
                      className="text-white text-sm font-semibold mb-1"
                      style={{ fontFamily: "var(--font-sans)" }}
                    >
                      {item.label}
                    </p>
                    <p
                      className="text-white/55 text-xs leading-5 break-words"
                      style={{ fontFamily: "var(--font-sans)" }}
                    >
                      {item.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
