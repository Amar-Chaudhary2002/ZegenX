import { useState, useEffect, useRef, useCallback } from "react";

import casaImg from "../../assets/advantages.webp";

// Feature thumbnails
import aitechnology from "../../assets/ai-technology.webp";
import appdevelopmentImg from "../../assets/app-development-next.webp";
import multiskilledfrom from "../../assets/multi-skilled.webp";
import consultantImg from "../../assets/consultant.webp";
import constructImg from "../../assets/construct.webp";

// Shared type scale
const BODY_PX = "16px";

/* -------------------------------------------------------
   ZeGenX advantages

   Keep the copy focused on actual business benefits.
   Avoid keyword-only descriptions.
------------------------------------------------------- */

const features = [
  {
    image: appdevelopmentImg,
    title: "Software Development",
    description:
      "We build scalable websites, applications, and digital products around your business goals, combining reliable technology with practical user experiences.",
    accent: "#4F46E5",
  },
  {
    image: constructImg,
    title: "Reliable Technology",
    description:
      "Our solutions are built with a focus on performance, maintainability, and dependable technology so your digital products can support long-term growth.",
    accent: "#0D9488",
  },
  {
    image: consultantImg,
    title: "IT Consulting",
    description:
      "Get practical technology guidance to choose the right tools, improve digital workflows, and turn business requirements into effective technology solutions.",
    accent: "#D97706",
  },
  {
    image: multiskilledfrom,
    title: "Multi-Industry Expertise",
    description:
      "We work across different business domains and adapt our technology, design, and digital strategies to the specific needs of each organization.",
    accent: "#DB2777",
  },
  {
    image: aitechnology,
    title: "AI-Powered Solutions",
    description:
      "We help businesses use AI and intelligent automation to streamline processes, improve productivity, and create smarter digital experiences.",
    accent: "#7C3AED",
  },
];

const AUTO_MS = 5000;

export default function AdvantagesSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const timerRef = useRef(null);

  /* -------------------------------------------------------
     Carousel controls
  ------------------------------------------------------- */

  const go = useCallback((index) => {
    setActive((index + features.length) % features.length);
  }, []);

  const next = useCallback(() => {
    setActive((previous) => (previous + 1) % features.length);
  }, []);

  const prev = useCallback(() => {
    setActive((previous) => (previous - 1 + features.length) % features.length);
  }, []);

  /* -------------------------------------------------------
     Auto advance

     Pause while the user is interacting with the
     carousel.
  ------------------------------------------------------- */

  useEffect(() => {
    if (paused) {
      return undefined;
    }

    timerRef.current = window.setTimeout(() => {
      setActive((previous) => (previous + 1) % features.length);
    }, AUTO_MS);

    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, [active, paused]);

  /* -------------------------------------------------------
     Keyboard support
  ------------------------------------------------------- */

  const handleKeyDown = useCallback(
    (event) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        next();
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        prev();
      }
    },
    [next, prev],
  );

  const current = features[active];

  return (
    <section
      className="w-full px-5 sm:px-8 md:px-14 py-14"
      aria-labelledby="advantages-heading"
    >
      <style>{`
        @keyframes advTextIn {
          from {
            opacity: 0;
            transform: translateY(12px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes advImgIn {
          from {
            opacity: 0;
            transform: scale(1.06);
          }

          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes advBarFill {
          from {
            width: 0%;
          }

          to {
            width: 100%;
          }
        }

        .adv-text-in {
          animation:
            advTextIn 0.55s ease both;
        }

        .adv-img-in {
          animation:
            advImgIn 0.6s ease both;
        }

        .adv-bar-fill {
          animation:
            advBarFill ${AUTO_MS}ms linear both;
        }

        .adv-control:focus-visible {
          outline: 2px solid #E7B24C;
          outline-offset: 3px;
        }

        @media (prefers-reduced-motion: reduce) {
          .adv-text-in,
          .adv-img-in,
          .adv-bar-fill {
            animation: none !important;
          }
        }
      `}</style>

      {/* =================================================
          TITLE + INTRODUCTION
      ================================================== */}

      <div className="text-center mb-10 max-w-2xl mx-auto">
        <h2
          id="advantages-heading"
          className="text-black mb-3"
          style={{
            fontFamily: '"Helvetica Neue", sans-serif',
            fontWeight: 400,
            fontSize: "clamp(26px, 5vw, 40px)",
            lineHeight: "1.1",
          }}
        >
          Why Businesses Choose ZeGenX
        </h2>

        <p
          className="text-[#676767] max-w-2xl mx-auto"
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: BODY_PX,
            lineHeight: "1.7",
          }}
        >
          At ZeGenX, we combine creativity, technology, and strategy to build
          digital solutions that help businesses grow, improve customer
          experiences, and scale with confidence.
        </p>
      </div>

      {/* =================================================
          TWO-COLUMN ADVANTAGES AREA
      ================================================== */}

      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-stretch max-w-6xl mx-auto">
        {/* -------------------------------------------------
            Fixed image — left
        -------------------------------------------------- */}

        <div className="relative w-full lg:w-1/2 aspect-[18/10] rounded-2xl overflow-hidden bg-gray-100 shadow-sm">
          <img
            src={casaImg}
            alt="ZeGenX technology and digital solutions"
            width="900"
            height="500"
            loading="lazy"
            decoding="async"
            className="
              w-full
              h-full
              object-cover
              select-none
            "
            draggable={false}
          />
        </div>

        {/* -------------------------------------------------
            Advantages carousel — right
        -------------------------------------------------- */}

        <div
          className="w-full lg:w-1/2 flex flex-col justify-center"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setPaused(false);
            }
          }}
          onKeyDown={handleKeyDown}
          tabIndex={0}
          aria-label="ZeGenX advantages carousel"
        >
          {/* -------------------------------------------------
              Card
          -------------------------------------------------- */}

          <div
            className="
              relative
              rounded-3xl
              overflow-hidden
              bg-white
              flex
              flex-col
            "
            style={{
              minHeight: 300,
              boxShadow: "0 18px 50px -20px rgba(35,0,79,0.25)",
              border: "1px solid #ECEEF4",
            }}
          >
            {/* Progress bar */}
            <div className="h-1 w-full bg-[#F0F1F6]" aria-hidden="true">
              <div
                key={`${active}-${paused}`}
                className={paused ? "" : "adv-bar-fill"}
                style={{
                  height: "100%",
                  width: paused ? "100%" : undefined,
                  backgroundColor: current.accent,
                  opacity: paused ? 0.4 : 1,
                }}
              />
            </div>

            <div className="p-7 md:p-9 flex-1 flex flex-col">
              {/* -------------------------------------------------
                  Index + controls
              -------------------------------------------------- */}

              <div className="flex items-center justify-between mb-6">
                <span
                  className="text-xs font-semibold tracking-widest"
                  style={{
                    color: current.accent,
                  }}
                  aria-hidden="true"
                >
                  {String(active + 1).padStart(2, "0")}{" "}
                  <span className="text-[#B7BCCB]">
                    / {String(features.length).padStart(2, "0")}
                  </span>
                </span>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous advantage"
                    className="
                      adv-control
                      w-9 h-9
                      rounded-full
                      flex
                      items-center
                      justify-center
                      transition-all
                      hover:bg-[#F4F5F9]
                    "
                    style={{
                      border: "1px solid #E4E8F0",
                      color: "#23004F",
                    }}
                  >
                    <span aria-hidden="true">‹</span>
                  </button>

                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next advantage"
                    className="
                      adv-control
                      w-9 h-9
                      rounded-full
                      flex
                      items-center
                      justify-center
                      transition-all
                      hover:bg-[#F4F5F9]
                    "
                    style={{
                      border: "1px solid #E4E8F0",
                      color: "#23004F",
                    }}
                  >
                    <span aria-hidden="true">›</span>
                  </button>
                </div>
              </div>

              {/* -------------------------------------------------
                  Dynamic content
              -------------------------------------------------- */}

              <div
                className="flex items-center gap-5 mb-5"
                aria-live="polite"
                aria-atomic="true"
              >
                <div
                  key={`img-${active}`}
                  className="
                    adv-img-in
                    overflow-hidden
                    shrink-0
                    rounded-2xl
                  "
                  style={{
                    width: 96,
                    height: 96,
                    boxShadow: `0 10px 24px -10px ${current.accent}80`,
                  }}
                >
                  <img
                    src={current.image}
                    alt=""
                    aria-hidden="true"
                    width="96"
                    height="96"
                    loading="lazy"
                    decoding="async"
                    className="
                      w-full
                      h-full
                      object-cover
                    "
                    draggable={false}
                  />
                </div>

                <h3
                  key={`title-${active}`}
                  className="
                    adv-text-in
                    text-black
                    text-2xl
                    md:text-3xl
                    font-semibold
                  "
                  style={{
                    fontFamily: '"Helvetica Neue", sans-serif',
                  }}
                >
                  {current.title}
                </h3>
              </div>

              <p
                key={`desc-${active}`}
                className="
                  adv-text-in
                  text-[#676767]
                  leading-relaxed
                "
                style={{
                  fontFamily: '"Helvetica Neue", sans-serif',
                  fontSize: BODY_PX,
                }}
              >
                {current.description}
              </p>
            </div>
          </div>

          {/* -------------------------------------------------
              Carousel dots
          -------------------------------------------------- */}

          <div
            className="flex items-center justify-center gap-2 mt-6"
            role="tablist"
            aria-label="Select an advantage"
          >
            {features.map((feature, index) => {
              const isActive = index === active;

              return (
                <button
                  key={feature.title}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show ${feature.title}`}
                  onClick={() => go(index)}
                  className="
                    adv-control
                    rounded-full
                    transition-all
                    duration-300
                  "
                  style={{
                    height: 8,
                    width: isActive ? 28 : 8,
                    backgroundColor: isActive ? feature.accent : "#CFD5E3",
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
