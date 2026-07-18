import React, { useState, useEffect } from "react";
import Navbar from "../layout/Navbar";

const services = [
  {
    title: "Website Design & Development",
    short: "Web Design & Dev",
    desc: "We design responsive, fast, and user-friendly websites that strengthen your online presence and convert visitors into customers.",
  },
  {
    title: "Search Engine Optimization",
    short: "SEO",
    desc: "We improve your website's visibility on search engines through technical optimization, keyword strategies, and high-quality content.",
  },
  {
    title: "Social Media Marketing",
    short: "Social Media",
    desc: "We create engaging content and targeted campaigns that help brands build awareness, increase engagement, and generate leads.",
  },
  {
    title: "Google & Meta Ads",
    short: "Google & Meta Ads",
    desc: "Our performance marketing campaigns are optimized to maximize ROI through strategic targeting, compelling creatives, and continuous optimization.",
  },
  {
    title: "Branding & Creative Design",
    short: "Branding",
    desc: "From logos and brand identity to marketing creatives, we help businesses establish a memorable and professional brand image.",
  },
  {
    title: "Content Marketing",
    short: "Content Marketing",
    desc: "We develop valuable, SEO-friendly content that informs, engages, and converts your target audience.",
  },
  {
    title: "Business Automation",
    short: "Automation",
    desc: "We streamline business processes with smart digital solutions, helping organizations improve efficiency and productivity.",
  },
  {
    title: "IT Consulting & Digital Solutions",
    short: "IT Consulting",
    desc: "Our team provides customized technology solutions that support business growth, digital transformation, and long-term success.",
  },
];

function HeroBanner() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % services.length);
    }, 2400);
    return () => clearInterval(id);
  }, []);

  const active = services[activeIndex];

  return (
    <section className="relative w-full min-h-[85vh] sm:min-h-[80vh] overflow-hidden">
      {/* full-bleed gradient background — touches every edge */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 140% at 20% 10%, #EDE6FB 0%, #F7F4FC 45%, #FFFFFF 85%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(35,0,79,0.12) 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-[340px] h-[340px] sm:w-[480px] sm:h-[480px] rounded-full opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, #23004F 0%, #7A4FCC 55%, rgba(122,79,204,0) 75%)",
        }}
      />

      {/* Dark band behind the navbar strip only — keeps nav text readable
          without darkening the rest of the light hero background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[150px] sm:h-[190px] z-30"
        style={{
          background:
            "linear-gradient(to bottom, #1a0533 0%, rgba(26,5,51,0.75) 45%, rgba(26,5,51,0) 100%)",
        }}
      />

      {/* Navbar embedded directly on the gradient, not floating over white */}
      <div className="absolute top-0 left-0 right-0 z-50">
        <Navbar />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] items-center gap-10 px-5 sm:px-8 md:px-14 lg:px-20 pt-36 sm:pt-40 md:pt-44 pb-16 sm:pb-20 min-h-[85vh] sm:min-h-[80vh]">
        {/* ── Left: copy ── */}
        <div>
          <span
            className="inline-block text-[#23004F] text-xs font-semibold uppercase tracking-[0.18em] mb-4"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            Capabilities
          </span>

          <h1
            className="text-black mb-4"
            style={{
              fontFamily: "var(--font-garamond)",
              fontWeight: 400,
              fontSize: "clamp(32px, 5vw, 58px)",
              lineHeight: "1.08",
              letterSpacing: "-0.01em",
            }}
          >
            Everything you need,
            <br />
            under one roof.
          </h1>

          <p
            className="text-[#676767] text-sm sm:text-base leading-6 max-w-md mb-8"
            style={{ fontFamily: "var(--font-Helvetica Neue)" }}
          >
            Eight disciplines, one team &mdash; from first sketch to long-term
            growth, ZeGenX handles the full digital journey.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center gap-2 bg-black text-white text-sm font-medium px-7 py-3 rounded-full hover:bg-gray-900 active:scale-[0.98] transition-all duration-200 w-fit"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            Start a Project
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>
        </div>

        {/* ── Right: floating interactive cards ── */}
        <div className="relative h-[220px] sm:h-[280px] lg:h-[320px]">
          <div className="absolute left-0 sm:left-4 top-2 sm:top-8 w-[220px] sm:w-[240px] bg-white rounded-2xl shadow-xl shadow-black/10 border border-gray-100 p-5 motion-safe:animate-[float-a_5s_ease-in-out_infinite] motion-reduce:animate-none">
            <p
              className="text-[10px] uppercase tracking-widest text-gray-400 mb-2"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Now Serving
            </p>
            <p
              key={activeIndex}
              className="text-black text-base font-medium mb-1 motion-safe:animate-[fade-in_0.4s_ease-out]"
              style={{ fontFamily: "var(--font-Helvetica Neue)" }}
            >
              {active.short}
            </p>
            <div className="flex items-center gap-1.5 text-[#23004F] text-xs font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-[#23004F] motion-safe:animate-pulse" />
              <span style={{ fontFamily: "var(--font-sans)" }}>
                Active engagement
              </span>
            </div>
          </div>

          <div className="absolute right-0 sm:right-2 bottom-6 sm:bottom-14 flex items-center gap-3 bg-white rounded-2xl shadow-xl shadow-black/10 border border-gray-100 px-5 py-4 motion-safe:animate-[float-b_6s_ease-in-out_infinite] motion-reduce:animate-none">
            <div className="flex -space-x-2">
              {["01", "02", "03"].map((n) => (
                <span
                  key={n}
                  className="w-7 h-7 rounded-full bg-[#23004F] text-white text-[10px] flex items-center justify-center ring-2 ring-white"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {n}
                </span>
              ))}
            </div>
            <div>
              <p
                className="text-black text-sm font-semibold leading-tight"
                style={{ fontFamily: "var(--font-Helvetica Neue)" }}
              >
                8 Core Services
              </p>
              <p
                className="text-gray-400 text-xs"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                One team, end to end
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float-a {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes float-b {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(8px); }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}

export default function WorkSection() {
  return (
    <>
      <HeroBanner />

      {/* ── Big-type index ── */}
      <section className="w-full bg-white px-5 sm:px-8 md:px-14 lg:px-20 py-16 sm:py-20 md:py-28">
        <div className="max-w-6xl mx-auto">
          {services.map((service, i) => {
            const isEven = i % 2 === 0;
            return (
              <div
                key={service.title}
                className={`group grid grid-cols-1 sm:grid-cols-[64px_1fr_260px] items-center gap-x-8 gap-y-3 px-2 sm:px-6 py-8 sm:py-10 border-b border-gray-200 transition-colors duration-300 ${
                  isEven ? "bg-transparent" : "bg-gray-50/70"
                } hover:bg-[#23004F]/[0.035]`}
              >
                <span
                  className="text-xs sm:text-sm text-gray-300 tabular-nums tracking-widest"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <h3
                  className="text-black group-hover:text-[#23004F] transition-colors duration-300 relative w-fit"
                  style={{
                    fontFamily: "var(--font-garamond)",
                    fontWeight: 400,
                    fontSize: "clamp(24px, 3.4vw, 40px)",
                    lineHeight: "1.15",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {service.title}
                  <span
                    aria-hidden="true"
                    className="absolute left-0 -bottom-1 h-[1.5px] bg-[#23004F] w-0 group-hover:w-full transition-all duration-500 ease-out motion-reduce:transition-none"
                  />
                </h3>

                <p
                  className="text-[#676767] text-sm leading-6 sm:text-right"
                  style={{ fontFamily: "var(--font-Helvetica Neue)" }}
                >
                  {service.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
