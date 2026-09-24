import { useState } from "react";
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
   Service Card
------------------------------------------------------- */

function ServiceCard({ service, index, isNew }) {
  return (
    <Link
      to={`/services/${service.slug}`}
      aria-label={`Learn more about ${service.title}`}
      className="
        group relative rounded-2xl border border-black/10 bg-white p-6
        shadow-sm flex flex-col justify-between
        min-h-[230px] sm:min-h-[260px]
        cursor-pointer overflow-hidden
        transition-all duration-300 ease-out
        hover:-translate-y-1 hover:shadow-md
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-[#E7B24C]
        focus-visible:ring-offset-2
      "
      style={
        isNew
          ? {
              animation: "fadeSlideIn 0.45s ease-out both",
              animationDelay: `${(index % VISIBLE_COUNT) * 70}ms`,
            }
          : undefined
      }
    >
      {/* Top row: icon + arrow */}
      <div className="flex items-start justify-between">
        {service.iconSrc ? (
          <img
            src={service.iconSrc}
            alt=""
            aria-hidden="true"
            width="56"
            height="56"
            loading="lazy"
            decoding="async"
            className="w-14 h-14 object-contain shrink-0"
          />
        ) : (
          <div
            className="w-14 h-14 rounded-full bg-gray-100 shrink-0"
            aria-hidden="true"
          />
        )}

        <ArrowUpRight
          size={20}
          strokeWidth={1.75}
          className="
            text-black shrink-0
            transition-transform duration-300 ease-out
            group-hover:translate-x-0.5
            group-hover:-translate-y-0.5
          "
          aria-hidden="true"
        />
      </div>

      {/* Service text */}
      <div className="mt-6">
        <h3
          className="text-black font-bold text-lg md:text-xl mb-2"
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

        .zx-stat {
          cursor: default;
        }

        .zx-stat-icon {
          transition:
            transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1),
            filter 0.35s ease;

          will-change: transform;
        }

        .zx-stat:hover .zx-stat-icon {
          transform:
            translateY(-6px)
            scale(1.12)
            rotate(-4deg);

          filter:
            drop-shadow(
              0 8px 14px rgba(231, 178, 76, 0.35)
            );
        }

        .zx-stat:hover .zx-stat-value {
          color: #E7B24C;
        }

        .zx-stat-value {
          transition:
            color 0.3s ease;
        }

        @media (prefers-reduced-motion: reduce) {
          .zx-service-card {
            animation: none !important;
          }

          .zx-start-btn:hover {
            transform: none;
          }

          .zx-stat:hover .zx-stat-icon {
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
            id="services-grid"
            className="
              grid
              grid-cols-1
              group flex items-center gap-2
              font-medium text-black
              border border-black/15
              rounded-full
              px-6 py-2.5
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
            {expanded ? "View Less" : "View More"}

            <ChevronDown
              size={16}
              strokeWidth={1.5}
              className={`
                transition-transform duration-300
                ${expanded ? "rotate-180" : ""}
              `}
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
              gap-6
            "
            aria-label="ZeGenX business results"
          >
            {stats.map((stat) => (
              <div
                key={stat.value}
                className="
                  zx-stat
                  group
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

                <span
                  className="
                    zx-stat-value
                    text-black
                    font-medium
                    mb-1
                  "
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "clamp(26px, 5vw, 44px)",
                    lineHeight: 1,
                  }}
                >
                  {stat.value}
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
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
