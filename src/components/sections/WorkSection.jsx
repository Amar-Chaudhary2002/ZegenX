import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

// Shared type scale — fixed size on every screen.
const BODY_PX = "16px";
const BTN_PX = "15px";

const services = [
  {
    slug: "web-development-services",
    title: "Website Design & Development",
    short: "Web Development",
    desc: "Responsive, fast, and modern websites tailored to your business needs.",
  },
  {
    slug: "custom-app-development",
    title: "Application Development",
    short: "App Development",
    desc: "Custom Android, iOS, and cross-platform apps built for performance and growth.",
  },
  {
    slug: "digital-marketing-services",
    title: "Search Engine Optimization",
    short: "SEO",
    desc: "Improve search visibility and attract quality organic traffic to your website.",
  },
  {
    slug: "digital-marketing-services",
    title: "Social Media Marketing",
    short: "Social Media",
    desc: "Grow your brand with engaging content and targeted social campaigns.",
  },
  {
    slug: "digital-marketing-services",
    title: "Google & Meta Ads",
    short: "Google & Meta Ads",
    desc: "Reach the right audience with targeted advertising campaigns built around your business goals.",
  },
  {
    slug: "design-services",
    title: "Branding & Creative Design",
    short: "Branding",
    desc: "Build a memorable brand with thoughtful creative design and visual identity.",
  },
  {
    slug: "digital-marketing-services",
    title: "Content Marketing",
    short: "Content",
    desc: "Create valuable content that attracts, engages, and supports customer growth.",
  },
  {
    slug: "ai-development-services",
    title: "Business Automation",
    short: "Automation",
    desc: "Automate repetitive workflows and business processes to improve efficiency and productivity.",
  },
  {
    slug: "erp-software-development",
    title: "IT Consulting & Digital Solutions",
    short: "IT Consulting",
    desc: "Get practical technology guidance and digital solutions that support business growth and innovation.",
  },
];

function HeroBanner() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) {
      return undefined;
    }

    const id = window.setInterval(() => {
      setActiveIndex((previous) => (previous + 1) % services.length);
    }, 2400);

    return () => {
      window.clearInterval(id);
    };
  }, []);

  const active = services[activeIndex];

  return (
    <section
      className="
        relative
        w-full
        min-h-[85vh]
        sm:min-h-[80vh]
        overflow-hidden
      "
      aria-labelledby="work-hero-heading"
    >
      {/* -------------------------------------------------
          Full-bleed gradient background
      -------------------------------------------------- */}

      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 140% at 20% 10%, #EDE6FB 0%, #F7F4FC 45%, #FFFFFF 85%)",
        }}
      />

      {/* Background dot pattern */}
      <div
        aria-hidden="true"
        className="
          absolute
          inset-0
          opacity-[0.35]
        "
        style={{
          backgroundImage:
            "radial-gradient(rgba(35,0,79,0.12) 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      />

      {/* Purple glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          right-0
          top-1/2
          -translate-y-1/2
          w-[340px]
          h-[340px]
          sm:w-[480px]
          sm:h-[480px]
          rounded-full
          opacity-70
          blur-3xl
        "
        style={{
          background:
            "radial-gradient(circle, #23004F 0%, #7A4FCC 55%, rgba(122,79,204,0) 75%)",
        }}
      />

      {/* -------------------------------------------------
          Navbar contrast band
      -------------------------------------------------- */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-x-0
          top-0
          h-[150px]
          sm:h-[190px]
          z-30
        "
        style={{
          background:
            "linear-gradient(to bottom, #1a0533 0%, rgba(26,5,51,0.75) 45%, rgba(26,5,51,0) 100%)",
        }}
      />

      {/* -------------------------------------------------
          Hero content
      -------------------------------------------------- */}

      <div
        className="
          relative
          z-10
          max-w-7xl
          mx-auto
          grid
          grid-cols-1
          lg:grid-cols-[1.1fr_0.9fr]
          items-center
          gap-10
          px-5
          sm:px-8
          md:px-14
          lg:px-20
          pt-36
          sm:pt-40
          md:pt-44
          pb-16
          sm:pb-20
          min-h-[85vh]
          sm:min-h-[80vh]
        "
      >
        {/* -------------------------------------------------
            Left: copy
        -------------------------------------------------- */}

        <div>
          <span
            className="
              inline-block
              text-[#23004F]
              text-xs
              font-semibold
              uppercase
              tracking-[0.18em]
              mb-4
            "
            style={{
              fontFamily: "var(--font-sans)",
            }}
          >
            Capabilities
          </span>

          <h1
            id="work-hero-heading"
            className="text-black mb-4"
            style={{
              fontFamily: '"Helvetica Neue", sans-serif',
              fontWeight: 400,
              fontStyle: "normal",
              fontSize: "clamp(24px, 6vw, 40px)",
              lineHeight: "1.1",
              letterSpacing: "0",
            }}
          >
            Everything you need,
            <br />
            under one roof.
          </h1>

          <p
            className="
              text-[#676767]
              leading-6
              max-w-md
              mb-8
            "
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: BODY_PX,
            }}
          >
            Nine disciplines, one team — from first sketch to long-term growth,
            ZeGenX handles the full digital journey.
          </p>

          <Link
            to="/contact"
            className="
              inline-flex
              items-center
              gap-2
              bg-black
              text-white
              font-medium
              px-7
              py-3
              rounded-full
              hover:bg-gray-900
              active:scale-[0.98]
              transition-all
              duration-200
              w-fit
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-[#E7B24C]
              focus-visible:ring-offset-2
            "
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: BTN_PX,
            }}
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
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* -------------------------------------------------
            Right: floating interactive cards
        -------------------------------------------------- */}

        <div
          className="
            relative
            h-[220px]
            sm:h-[280px]
            lg:h-[320px]
          "
          aria-label="ZeGenX capabilities overview"
        >
          {/* First floating card */}
          <div
            className="
              absolute
              left-0
              sm:left-4
              top-2
              sm:top-8
              w-[220px]
              sm:w-[240px]
              bg-white
              rounded-2xl
              shadow-xl
              shadow-black/10
              border
              border-gray-100
              p-5
              motion-safe:animate-[float-a_5s_ease-in-out_infinite]
              motion-reduce:animate-none
            "
          >
            <p
              className="
                text-[10px]
                uppercase
                tracking-widest
                text-gray-400
                mb-2
              "
              style={{
                fontFamily: "var(--font-sans)",
              }}
            >
              Now Serving
            </p>

            <p
              key={activeIndex}
              className="
                text-black
                text-base
                font-medium
                mb-1
                motion-safe:animate-[fade-in_0.4s_ease-out]
              "
              style={{
                fontFamily: '"Helvetica Neue", sans-serif',
              }}
              aria-live="polite"
            >
              {active.short}
            </p>

            <div
              className="
                flex
                items-center
                gap-1.5
                text-[#23004F]
                text-xs
                font-medium
              "
            >
              <span
                className="
                  w-1.5
                  h-1.5
                  rounded-full
                  bg-[#23004F]
                  motion-safe:animate-pulse
                  motion-reduce:animate-none
                "
                aria-hidden="true"
              />

              <span
                style={{
                  fontFamily: "var(--font-sans)",
                }}
              >
                Active engagement
              </span>
            </div>
          </div>

          {/* Second floating card */}
          <div
            className="
              absolute
              right-0
              sm:right-2
              bottom-6
              sm:bottom-14
              flex
              items-center
              gap-3
              bg-white
              rounded-2xl
              shadow-xl
              shadow-black/10
              border
              border-gray-100
              px-5
              py-4
              motion-safe:animate-[float-b_6s_ease-in-out_infinite]
              motion-reduce:animate-none
            "
          >
            <div className="flex -space-x-2" aria-hidden="true">
              {["01", "02", "03"].map((number) => (
                <span
                  key={number}
                  className="
                      w-7
                      h-7
                      rounded-full
                      bg-[#23004F]
                      text-white
                      text-[10px]
                      flex
                      items-center
                      justify-center
                      ring-2
                      ring-white
                    "
                  style={{
                    fontFamily: "var(--font-sans)",
                  }}
                >
                  {number}
                </span>
              ))}
            </div>

            <div>
              <p
                className="
                  text-black
                  text-sm
                  font-semibold
                  leading-tight
                "
                style={{
                  fontFamily: '"Helvetica Neue", sans-serif',
                }}
              >
                9 Core Services
              </p>

              <p
                className="
                  text-gray-400
                  text-xs
                "
                style={{
                  fontFamily: "var(--font-sans)",
                }}
              >
                One team, end to end
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float-a {
          0%,
          100% {
            transform: translateY(0px);
          }

          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes float-b {
          0%,
          100% {
            transform: translateY(0px);
          }

          50% {
            transform: translateY(8px);
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(4px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .motion-safe\\:animate-\\[float-a_5s_ease-in-out_infinite\\],
          .motion-safe\\:animate-\\[float-b_6s_ease-in-out_infinite\\],
          .motion-safe\\:animate-\\[fade-in_0\\.4s_ease-out\\] {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}

/* =======================================================
   WORK / CAPABILITIES SECTION
======================================================= */

export default function WorkSection() {
  return (
    <>
      <HeroBanner />

      {/* -------------------------------------------------
          Big-type capability index
      -------------------------------------------------- */}

      <section
        className="
          w-full
          bg-white
          px-5
          sm:px-8
          md:px-14
          lg:px-20
          py-16
          sm:py-20
          md:py-28
        "
        aria-labelledby="capabilities-heading"
      >
        <div className="max-w-6xl mx-auto">
          <h2 id="capabilities-heading" className="sr-only">
            ZeGenX Digital Capabilities
          </h2>

          {services.map((service, index) => {
            const isEven = index % 2 === 0;

            return (
              <div
                key={service.title}
                className={`
                  group
                  grid
                  grid-cols-1
                  sm:grid-cols-[64px_1fr_260px]
                  items-center
                  gap-x-8
                  gap-y-3
                  px-2
                  sm:px-6
                  py-8
                  sm:py-10
                  border-b
                  border-gray-200
                  transition-colors
                  duration-300
                  ${isEven ? "bg-transparent" : "bg-gray-50/70"}
                  hover:bg-[#23004F]/[0.035]
                `}
              >
                {/* Number */}
                <span
                  className="
                    text-xs
                    sm:text-sm
                    text-gray-400
                    tabular-nums
                    tracking-widest
                  "
                  style={{
                    fontFamily: "var(--font-sans)",
                  }}
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* Service name */}
                <h3
                  className="
                    text-black
                    group-hover:text-[#23004F]
                    transition-colors
                    duration-300
                    relative
                    w-fit
                  "
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontWeight: 400,
                    fontSize: "clamp(22px, 3.1vw, 36px)",
                    lineHeight: "1.15",
                    letterSpacing: "-0.01em",
                  }}
                >
                  <Link
                    to={`/services/${service.slug}`}
                    className="
                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-[#E7B24C]
                      focus-visible:ring-offset-2
                      rounded-sm
                    "
                    aria-label={`Learn more about ${service.title}`}
                  >
                    {service.title}

                    <span
                      aria-hidden="true"
                      className="
                        absolute
                        left-0
                        -bottom-1
                        h-[1.5px]
                        bg-[#23004F]
                        w-0
                        group-hover:w-full
                        transition-all
                        duration-500
                        ease-out
                        motion-reduce:transition-none
                      "
                    />
                  </Link>
                </h3>

                {/* Description */}
                <p
                  className="
                    text-[#676767]
                    leading-6
                    sm:text-right
                  "
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: BODY_PX,
                  }}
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
