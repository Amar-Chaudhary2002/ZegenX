import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronDown } from "lucide-react";

import aiIcon from "../../assets/ai.webp";
import appDevelopmentIcon from "../../assets/app-development.webp";
import worldWideWebIcon from "../../assets/world-wide-web.webp";
import erpSystemIcon from "../../assets/erp-system.webp";
import webDesignIcon from "../../assets/web-design.webp";
import socialMediaIcon from "../../assets/social-media.webp";
import manufacturingIcon from "../../assets/manufacturing.webp";
import lmsSolutionIcon from "../../assets/lms-solution.webp";

// Stat icons
import projectsIcon from "../../assets/creative.webp";
import satisfactionIcon from "../../assets/Client-satisfaction.webp";
import brandsIcon from "../../assets/brands-scaled.webp";
import supportIcon from "../../assets/creative-&-tech.webp";

// Shared type scale
const BODY_PX = "16px";
const BTN_PX = "15px";

/* -------------------------------------------------------
   Services

   Keep these descriptions natural and useful.
   Avoid pipe-separated keyword lists because they make
   the content look like keyword stuffing.
------------------------------------------------------- */

const services = [
  {
    slug: "ai-development-services",
    title: "AI Development Services",
    description:
      "Build practical AI solutions, intelligent automation, and AI-powered applications designed around your business needs.",
    iconSrc: aiIcon,
  },
  {
    slug: "automated-testing",
    title: "Automated Testing",
    description:
      "Improve software quality with automated QA, end-to-end testing, and reliable testing workflows for digital products.",
    iconSrc: manufacturingIcon,
  },
  {
    slug: "custom-app-development",
    title: "Custom App Development",
    description:
      "Create scalable Android and iOS applications with modern interfaces, reliable functionality, and performance-focused development.",
    iconSrc: appDevelopmentIcon,
  },
  {
    slug: "design-services",
    title: "Design Services",
    description:
      "Design intuitive websites, mobile apps, and digital products with user-focused UI/UX and consistent visual experiences.",
    iconSrc: webDesignIcon,
  },
  {
    slug: "digital-marketing-services",
    title: "Digital Marketing",
    description:
      "Grow your online presence through SEO, performance marketing, social media, and conversion-focused digital strategies.",
    iconSrc: socialMediaIcon,
  },
  {
    slug: "erp-software-development",
    title: "ERP Software Development",
    description:
      "Streamline business operations with custom ERP solutions for workflows, data management, reporting, and integrations.",
    iconSrc: erpSystemIcon,
  },
  {
    slug: "lms-solution",
    title: "LMS Solutions",
    description:
      "Deliver structured online learning with custom LMS platforms for courses, assessments, learner management, and certifications.",
    iconSrc: lmsSolutionIcon,
  },
  {
    slug: "web-development-services",
    title: "Web Development Services",
    description:
      "Build fast, responsive websites, e-commerce platforms, and custom web applications designed for business growth.",
    iconSrc: worldWideWebIcon,
  },
];

/* -------------------------------------------------------
   Business statistics
------------------------------------------------------- */

const stats = [
  {
    value: "120+",
    label: "Creative Projects\nDelivered",
    iconSrc: projectsIcon,
  },
  {
    value: "98%",
    label: "Client\nSatisfaction Rate",
    iconSrc: satisfactionIcon,
  },
  {
    value: "50+",
    label: "Brands Scaled\nDigitally",
    iconSrc: brandsIcon,
  },
  {
    value: "24/7",
    label: "Creative & Tech\nSupport",
    iconSrc: supportIcon,
  },
];

const VISIBLE_COUNT = 4;

/* -------------------------------------------------------
   useTilt
   Shared mouse-tracking hook. It sets CSS variables
   (--mx, --my, --rx, --ry) that the CSS uses for the
   3D tilt and the spotlight that follows the cursor.
------------------------------------------------------- */

function useTilt(strength = 12) {
  const ref = useRef(null);

  const onMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    el.style.setProperty("--ry", `${(x / rect.width - 0.5) * strength}deg`);
    el.style.setProperty("--rx", `${(y / rect.height - 0.5) * -strength}deg`);
  };

  const onMouseLeave = () => {
    const el = ref.current;
    if (!el) return;

    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return { ref, onMouseMove, onMouseLeave };
}

/* -------------------------------------------------------
   Service Card
   - Tilts toward the mouse (3D)
   - Gold spotlight follows the cursor
   - Icon pops, arrow becomes a gold circle
------------------------------------------------------- */

function ServiceCard({ service, index, isNew }) {
  const tilt = useTilt(12);

  return (
    <Link
      // eslint-disable-next-line react-hooks/refs
      ref={tilt.ref}
      // eslint-disable-next-line react-hooks/refs
      onMouseMove={tilt.onMouseMove}
      // eslint-disable-next-line react-hooks/refs
      onMouseLeave={tilt.onMouseLeave}
      to={`/services/${service.slug}`}
      aria-label={`Learn more about ${service.title}`}
      className="
        zx-card group relative rounded-2xl border border-black/10 bg-white p-6
        shadow-sm flex flex-col justify-between
        min-h-57.5 sm:min-h-65
        cursor-pointer overflow-hidden
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-[#E7B24C]
        focus-visible:ring-offset-2
      "
      style={
        isNew
          ? {
              // "backwards" (not "both") so the animation does not
              // lock the transform and block the hover tilt
              animation: "fadeSlideIn 0.45s ease-out backwards",
              animationDelay: `${(index % VISIBLE_COUNT) * 70}ms`,
            }
          : undefined
      }
    >
      {/* Top row: icon + arrow */}
      <div className="relative z-10 flex items-start justify-between">
        {service.iconSrc ? (
          <img
            src={service.iconSrc}
            alt=""
            aria-hidden="true"
            width="56"
            height="56"
            loading="lazy"
            decoding="async"
            className="zx-card-icon w-14 h-14 object-contain shrink-0"
          />
        ) : (
          <div
            className="w-14 h-14 rounded-full bg-gray-100 shrink-0"
            aria-hidden="true"
          />
        )}

        <span className="zx-card-arrow" aria-hidden="true">
          <ArrowUpRight size={18} strokeWidth={2} />
        </span>
      </div>

      {/* Service text */}
      <div className="relative z-10 mt-6">
        <h3
          className="zx-card-title text-black font-bold text-lg md:text-xl mb-2"
          style={{
            fontFamily: "var(--font-sans)",
          }}
        >
          {service.title}
        </h3>

        <p
          className="text-gray-500 leading-relaxed line-clamp-3"
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: BODY_PX,
          }}
        >
          {service.description}
        </p>
      </div>
    </Link>
  );
}

/* -------------------------------------------------------
   Stat Item
   - Same tilt + spotlight hover as the service cards
   - Number counts up from 0 every time you hover it
   - Number turns gold and grows
------------------------------------------------------- */

function StatItem({ stat }) {
  const tilt = useTilt(10);
  const frameRef = useRef(null);
  const [display, setDisplay] = useState(stat.value);

  // Splits "120+" -> 120 and "+", "98%" -> 98 and "%", "24/7" -> 24 and "/7"
  const match = String(stat.value).match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : null;
  const suffix = match ? match[2] : "";

  // Stop any running animation when the component unmounts
  useEffect(() => {
    return () => cancelAnimationFrame(frameRef.current);
  }, []);

  const startCountUp = () => {
    if (target === null) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    cancelAnimationFrame(frameRef.current);

    const duration = 900; // ms
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out

      setDisplay(`${Math.round(target * eased)}${suffix}`);

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(tick);
      }
    };

    frameRef.current = requestAnimationFrame(tick);
  };

  const handleMouseLeave = () => {
    cancelAnimationFrame(frameRef.current);
    setDisplay(stat.value);
    tilt.onMouseLeave();
  };

  return (
    <div
      // eslint-disable-next-line react-hooks/refs
      ref={tilt.ref}
      // eslint-disable-next-line react-hooks/refs
      onMouseMove={tilt.onMouseMove}
      onMouseEnter={startCountUp}
      onMouseLeave={handleMouseLeave}
      className="
        zx-stat
        flex
        flex-col
        items-center
        text-center
      "
    >
      {stat.iconSrc ? (
        <img
          src={stat.iconSrc}
          alt=""
          aria-hidden="true"
          width="44"
          height="44"
          loading="lazy"
          decoding="async"
          className="
            zx-stat-icon
            w-10 h-10
            sm:w-11 sm:h-11
            object-contain
            mb-3
          "
        />
      ) : (
        <div
          className="
            zx-stat-icon
            w-10 h-10
            rounded-full
            bg-gray-100
            mb-3
          "
          aria-hidden="true"
        />
      )}

      {/* The hidden copy keeps the width fixed so the layout
          does not jump while the number is counting */}
      <span
        className="zx-stat-value relative inline-block text-black font-medium mb-1"
        aria-label={stat.value}
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: "clamp(26px, 5vw, 44px)",
          lineHeight: 1,
        }}
      >
        <span className="invisible" aria-hidden="true">
          {stat.value}
        </span>

        <span
          className="absolute inset-0 flex items-center justify-center"
          aria-hidden="true"
        >
          {display}
        </span>
      </span>

      <span
        className="
          text-[#676767]
          text-center
          leading-relaxed
          whitespace-pre-line
        "
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: BODY_PX,
        }}
      >
        {stat.label}
      </span>
    </div>
  );
}

/* -------------------------------------------------------
   Services Section
------------------------------------------------------- */

export default function ServicesSection({ defaultExpanded = false }) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  const visibleServices = expanded
    ? services
    : services.slice(0, VISIBLE_COUNT);

  return (
    <>
      <style>{`
        @keyframes fadeSlideIn {
          from {
            opacity: 0;
            transform: translateY(16px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* ---------- Service card hover ---------- */

        .zx-card {
          --mx: 50%;
          --my: 50%;
          --rx: 0deg;
          --ry: 0deg;

          transform: perspective(900px) rotateX(var(--rx)) rotateY(var(--ry));
          transition:
            transform 0.25s ease-out,
            box-shadow 0.35s ease,
            border-color 0.35s ease;
          will-change: transform;
        }

        /* Golden spotlight that follows the mouse */
        .zx-card::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.35s ease;
         
        }

        .zx-card-icon {
          transition:
            transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1),
            filter 0.4s ease;
        }

        .zx-card-arrow {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 9999px;
          color: #000;
          transition:
            background 0.3s ease,
            color 0.3s ease,
            transform 0.3s ease;
        }

        .zx-card-title {
          transition: color 0.3s ease;
        }

        /* ---------- Stat hover (base) ---------- */

        .zx-stat {
          --mx: 50%;
          --my: 50%;
          --rx: 0deg;
          --ry: 0deg;

          position: relative;
          cursor: default;
          overflow: hidden;
          padding: 22px 12px;
          border-radius: 20px;
          border: 1px solid transparent;

          /* Solid background is needed so the icon's white box
             can blend away (mix-blend-mode on the icon) */
          background: #fff;

          transform: perspective(900px) rotateX(var(--rx)) rotateY(var(--ry));
          transition:
            transform 0.25s ease-out,
            box-shadow 0.35s ease,
            border-color 0.35s ease;
          will-change: transform;
        }

        /* Keep all content above the spotlight */
        .zx-stat > * {
          position: relative;
          z-index: 1;
        }

        .zx-stat::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.35s ease;
        }

        .zx-stat-icon {
          /* Hides the white/off-white box around the icon images.
             Delete this line if you do not want it. */
          mix-blend-mode: multiply;

          transition:
            transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1),
            filter 0.4s ease;
          will-change: transform;
        }

        .zx-stat-value {
          font-variant-numeric: tabular-nums;
          transition:
            color 0.3s ease,
            transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1),
            text-shadow 0.3s ease;
        }

        /* ---------- Hover effects (mouse devices only) ---------- */

        @media (hover: hover) and (pointer: fine) {
          /* Service cards */
          .zx-card:hover {
            transform:
              perspective(900px)
              rotateX(var(--rx))
              rotateY(var(--ry))
              translateY(-12px)
              scale(1.04);

            border-color: rgba(231, 178, 76, 0.7);
            box-shadow:
              0 28px 55px -12px rgba(231, 178, 76, 0.35),
              0 18px 30px -18px rgba(0, 0, 0, 0.25);
            z-index: 5;
          }

          .zx-card:hover::before {
            opacity: 1;
          }

          .zx-card:hover .zx-card-icon {
            transform: translateY(-6px) scale(1.18) rotate(-5deg);
            filter: drop-shadow(0 10px 14px rgba(231, 178, 76, 0.45));
          }

          .zx-card:hover .zx-card-arrow {
            background: linear-gradient(135deg, #F4D79A, #cbb894);
            color: #2A1E05;
            transform: translate(3px, -3px) scale(1.1);
          }

          .zx-card:hover .zx-card-title {
            color: #B8801A;
          }

          /* Stats */
          .zx-stat:hover {
            transform:
              perspective(900px)
              rotateX(var(--rx))
              rotateY(var(--ry))
              translateY(-10px)
              scale(1.05);

            border-color: rgba(231, 178, 76, 0.6);
            // box-shadow:
            //   0 24px 45px -14px rgba(231, 178, 76, 0.4),
            //   0 14px 26px -18px rgba(0, 0, 0, 0.22);
            z-index: 5;
          }

          .zx-stat:hover::before {
            opacity: 1;
          }

          .zx-stat:hover .zx-stat-icon {
            transform: translateY(-8px) scale(1.2) rotate(-5deg);
            filter: drop-shadow(0 10px 14px rgba(231, 178, 76, 0.45));
          }

          .zx-stat:hover .zx-stat-value {
            color: #bda780;
            transform: scale(1.12);
            text-shadow: 0 6px 22px rgba(231, 178, 76, 0.45);
          }
        }

        /* ---------- Start project button ---------- */

        .zx-start-btn {
          box-shadow:
            0 6px 20px rgba(231, 178, 76, 0.28);
        }

        .zx-start-btn:hover {
          transform: translateY(-2px);

          box-shadow:
            0 10px 28px rgba(231, 178, 76, 0.5),
            0 0 22px rgba(244, 215, 154, 0.65);
        }

        .zx-start-btn .zx-start-arrow {
          transition:
            transform 0.3s ease-out;
        }

        .zx-start-btn:hover .zx-start-arrow {
          transform: translate(2px, -2px);
        }

        /* ---------- Reduced motion ---------- */

        @media (prefers-reduced-motion: reduce) {
          .zx-service-card {
            animation: none !important;
          }

          .zx-card,
          .zx-card:hover,
          .zx-stat,
          .zx-stat:hover {
            transform: none !important;
          }

          .zx-card-icon,
          .zx-card:hover .zx-card-icon,
          .zx-stat-icon,
          .zx-stat:hover .zx-stat-icon,
          .zx-stat:hover .zx-stat-value {
            transform: none !important;
          }

          .zx-start-btn:hover {
            transform: none;
          }

          .zx-start-btn .zx-start-arrow {
            transition: none;
          }
        }
      `}</style>

      {/* =================================================
          SERVICES
      ================================================== */}

      <section
        className="
          w-full
          px-5 sm:px-8 md:px-14
          py-10 sm:py-12 md:py-14
        "
        aria-labelledby="services-heading"
      >
        <div
          className="
            flex flex-col
            md:flex-row
            md:items-start
            md:justify-between
            gap-4
            mb-8 sm:mb-10
          "
        >
          <div>
            <h2
              id="services-heading"
              className="text-black mb-2"
              style={{
                fontFamily: '"Helvetica Neue", sans-serif',
                fontWeight: 400,
                fontStyle: "normal",
                fontSize: "clamp(24px, 6vw, 40px)",
                lineHeight: "1.1",
                letterSpacing: "0",
              }}
            >
              Explore Our Services
            </h2>

            <p
              className="
                text-[#676767]
                max-w-2xl
                mb-0 md:mb-2
              "
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: BODY_PX,
                lineHeight: "1.7",
              }}
            >
              From technology and software development to design and digital
              marketing, we provide practical solutions that help businesses
              build, improve, and scale.
            </p>
          </div>
        </div>

        {/* Service cards */}
        <div
          id="services-grid"
          className="
            grid
            grid-cols-1
            xs:grid-cols-2
            sm:grid-cols-2
            lg:grid-cols-3
            xl:grid-cols-4
            gap-4
          "
        >
          {visibleServices.map((service, index) => (
            <div key={service.slug} className="zx-service-card">
              <ServiceCard
                service={service}
                index={index}
                isNew={expanded && index >= VISIBLE_COUNT}
              />
            </div>
          ))}
        </div>

        {/* View more / less */}
        <div className="flex justify-center mt-10">
          <button
            type="button"
            onClick={() => setExpanded((previous) => !previous)}
            aria-expanded={expanded}
            aria-controls="services-grid"
            className="
              group
              flex items-center justify-center
              gap-3
              w-35 h-11.25
              font-medium text-black
              border border-black/15
              rounded-full
              hover:bg-black
              hover:text-white
              hover:border-black
              transition-colors duration-300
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
            <span>{expanded ? "View Less" : "View More"}</span>

            <ChevronDown
              size={16}
              strokeWidth={1.5}
              className={`transition-transform duration-300 ${
                expanded ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>
        </div>
      </section>

      {/* =================================================
          BUSINESS STATS
      ================================================== */}

      <section
        className="
          bg-white
          w-full
          px-5 sm:px-8 md:px-14
          py-10 sm:py-12 md:py-14
          border-t border-gray-100
        "
        aria-labelledby="business-results-heading"
      >
        <div
          className="
            flex flex-col
            lg:flex-row
            items-start
            lg:items-center
            gap-8 lg:gap-10
          "
        >
          {/* Intro */}
          <div className="w-full lg:w-[38%]">
            <h2
              id="business-results-heading"
              className="text-black mb-3 sm:mb-4"
              style={{
                fontFamily: '"Helvetica Neue", sans-serif',
                fontWeight: 400,
                fontStyle: "normal",
                fontSize: "clamp(22px, 5vw, 38px)",
                lineHeight: "1.2",
                letterSpacing: "0.5px",
              }}
            >
              ZeGenX – Transforming Businesses with Intelligent Technology &amp;
              Performance-Driven Marketing
            </h2>

            <p
              className="
                text-[#676767]
                max-w-2xl
                mb-5 sm:mb-6
              "
              style={{
                fontFamily: "var(--font-sans)",
                letterSpacing: "0.2px",
                lineHeight: "1.6",
                fontSize: BODY_PX,
              }}
            >
              We build scalable digital products, high-performing websites, and
              growth-focused marketing strategies that help businesses innovate,
              attract customers, and achieve measurable results.
            </p>

            <Link
              to="/contact"
              className="
                zx-start-btn
                inline-flex
                items-center
                gap-2
                font-semibold
                rounded-full
                px-6 py-3
                transition-all duration-300
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-[#E7B24C]
                focus-visible:ring-offset-2
              "
              style={{
                fontFamily: "var(--font-sans)",
                color: "#2A1E05",
                background: "linear-gradient(135deg, #F4D79A, #E7B24C)",
                fontSize: BTN_PX,
              }}
            >
              Start Your Project
              <ArrowUpRight
                size={17}
                strokeWidth={2}
                className="zx-start-arrow"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Statistics */}
          <div
            className="
              w-full
              flex-1
              grid
              grid-cols-2
              sm:grid-cols-4
              gap-4
            "
            aria-label="ZeGenX business results"
          >
            {stats.map((stat) => (
              <StatItem key={stat.value} stat={stat} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
