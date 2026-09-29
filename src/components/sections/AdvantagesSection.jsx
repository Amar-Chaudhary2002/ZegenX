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

/* -------------------------------------------------------
   Animation helpers
------------------------------------------------------- */

// Splits text into words so each word can animate in with a
// stagger. The text itself is unchanged.
function SplitWords({ text, start = 0, step = 40 }) {
  const words = text.split(" ");

  return words.map((word, i) => (
    <span key={`${word}-${i}`}>
      <span className="adv-word" style={{ "--wd": `${start + i * step}ms` }}>
        {word}
      </span>
      {i < words.length - 1 ? " " : null}
    </span>
  ));
}

// Mouse-follow tilt: sets CSS variables that the CSS turns
// into a small 3D tilt and a parallax shift.
function applyTilt(el, event, strength) {
  if (!el) return;

  const rect = el.getBoundingClientRect();
  const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2; // -1 .. 1
  const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

  el.style.setProperty("--ry", `${nx * strength}deg`);
  el.style.setProperty("--rx", `${ny * -strength}deg`);
  el.style.setProperty("--px", String(nx));
  el.style.setProperty("--py", String(ny));
}

function resetTilt(el) {
  if (!el) return;

  el.style.setProperty("--ry", "0deg");
  el.style.setProperty("--rx", "0deg");
  el.style.setProperty("--px", "0");
  el.style.setProperty("--py", "0");
}

export default function AdvantagesSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const timerRef = useRef(null);
  const rootRef = useRef(null);
  const imageRef = useRef(null);
  const cardRef = useRef(null);

  // Remembers which way the carousel moved (1 = forward, -1 = back)
  // so the image and text can slide in from the right direction.
  const dirRef = useRef(1);
  const activeRef = useRef(0);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  /* -------------------------------------------------------
     Scroll reveal
  ------------------------------------------------------- */

  useEffect(() => {
    const el = rootRef.current;

    if (!el || typeof IntersectionObserver === "undefined") {
      setRevealed(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  /* -------------------------------------------------------
     Carousel controls
  ------------------------------------------------------- */

  const go = useCallback((index) => {
    dirRef.current = index > activeRef.current ? 1 : -1;
    setActive((index + features.length) % features.length);
  }, []);

  const next = useCallback(() => {
    dirRef.current = 1;
    setActive((previous) => (previous + 1) % features.length);
  }, []);

  const prev = useCallback(() => {
    dirRef.current = -1;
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
      dirRef.current = 1;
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
      ref={rootRef}
      className={`adv-root w-full px-5 sm:px-8 md:px-14 py-14 ${
        revealed ? "is-revealed" : ""
      }`}
      // "clip" (unlike "hidden") stops sideways scrolling during the
      // slide-in animations without clipping shadows vertically
      style={{ overflowX: "clip" }}
      aria-labelledby="advantages-heading"
    >
      <style>{`
        /* ---------- Existing animations ---------- */

        @keyframes advBarFill {
          from {
            width: 0%;
          }

          to {
            width: 100%;
          }
        }

        .adv-bar-fill {
          animation:
            advBarFill ${AUTO_MS}ms linear both;
        }

        .adv-control:focus-visible {
          outline: 2px solid #E7B24C;
          outline-offset: 3px;
        }

        /* ---------- Scroll reveal ---------- */

        .adv-reveal {
          opacity: 0;
          translate: 0 28px;
          transition:
            opacity 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) var(--d, 0ms),
            translate 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) var(--d, 0ms);
        }

        /* Phones / tablets: rise up (no sideways movement) */
        .adv-reveal-left,
        .adv-reveal-right {
          translate: 0 36px;
        }

        .is-revealed .adv-reveal {
          opacity: 1;
          translate: 0 0;
        }

        /* ---------- Word-by-word text reveal ---------- */

        .adv-word {
          display: inline-block;
          opacity: 0;
        }

        .is-revealed .adv-word {
          animation: advWord 0.75s cubic-bezier(0.2, 0.75, 0.2, 1) both;
          animation-delay: var(--wd, 0ms);
        }

        @keyframes advWord {
          from {
            opacity: 0;
            transform: translateY(0.55em);
            filter: blur(6px);
          }

          to {
            opacity: 1;
            transform: none;
            filter: blur(0);
          }
        }

        /* ---------- Left image: tilt + parallax + slow zoom ---------- */

        .adv-visual {
          --rx: 0deg;
          --ry: 0deg;
          --px: 0;
          --py: 0;
          transform: perspective(1100px) rotateX(var(--rx)) rotateY(var(--ry));
          transition:
            transform 0.3s ease-out,
            opacity 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) var(--d, 0ms),
            translate 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) var(--d, 0ms);
        }

        .adv-visual-img {
          transform: translate(
            calc(var(--px) * -8px),
            calc(var(--py) * -8px)
          );
          transition: transform 0.3s ease-out;
          animation: advKen 16s ease-in-out infinite alternate;
        }

        @keyframes advKen {
          from {
            scale: 1.08;
          }

          to {
            scale: 1.16;
          }
        }

        /* ---------- Right card: lift + gentle tilt ---------- */

        .adv-card {
          --rx: 0deg;
          --ry: 0deg;
          transform: perspective(1200px) rotateX(var(--rx)) rotateY(var(--ry));
          transition:
            transform 0.3s ease-out,
            translate 0.4s cubic-bezier(0.2, 0.7, 0.2, 1);
        }

        /* ---------- Feature image: directional entrance + breathing ---------- */

        .adv-img-in {
          animation: advImgIn 0.7s cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }

        .adv-img-in img {
          animation: advBreath 6s ease-in-out infinite alternate;
        }

        @keyframes advImgIn {
          from {
            opacity: 0;
            transform: translateX(var(--dx, 28px)) scale(0.8) rotate(-6deg);
          }

          to {
            opacity: 1;
            transform: none;
          }
        }

        @keyframes advBreath {
          from {
            scale: 1;
          }

          to {
            scale: 1.1;
          }
        }

        /* ---------- Buttons + dots ---------- */

        .adv-btn {
          transition:
            transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1),
            background-color 0.25s ease;
        }

        .adv-btn:active {
          transform: scale(0.9);
        }

        .adv-dot {
          transition:
            width 0.4s cubic-bezier(0.34, 1.56, 0.64, 1),
            background-color 0.3s ease,
            transform 0.25s ease;
        }

        /* ---------- Hover effects (mouse devices only) ---------- */

        @media (hover: hover) and (pointer: fine) {
          .adv-card:hover {
            translate: 0 -5px;
          }

          .adv-btn:hover {
            transform: scale(1.12);
          }

          .adv-dot:hover {
            transform: scale(1.35);
          }
        }

        /* Touch devices: no tilt */
        @media (hover: none), (pointer: coarse) {
          .adv-visual,
          .adv-card {
            transform: none !important;
          }
        }

        /* ---------- Desktop: slide in from the sides ---------- */

        @media (min-width: 1024px) {
          .adv-reveal-left {
            translate: -48px 0;
          }

          .adv-reveal-right {
            translate: 48px 0;
          }
        }

        /* ---------- Reduced motion ---------- */

        @media (prefers-reduced-motion: reduce) {
          .adv-reveal {
            opacity: 1 !important;
            translate: none !important;
            transition: none !important;
          }

          .adv-word {
            opacity: 1 !important;
            animation: none !important;
          }

          .adv-visual,
          .adv-card {
            transform: none !important;
          }

          .adv-visual-img,
          .adv-img-in,
          .adv-img-in img,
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
          <SplitWords
            text="Why Businesses Choose ZeGenX"
            start={100}
            step={90}
          />
        </h2>

        <p
          className="adv-reveal text-[#676767] max-w-2xl mx-auto"
          style={{
            "--d": "450ms",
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

        <div
          ref={imageRef}
          className="adv-reveal adv-reveal-left adv-visual relative w-full lg:w-1/2 aspect-[18/10] rounded-2xl overflow-hidden bg-gray-100 shadow-sm"
          style={{ "--d": "200ms" }}
          onMouseMove={(event) => applyTilt(imageRef.current, event, 6)}
          onMouseLeave={() => resetTilt(imageRef.current)}
        >
          <img
            src={casaImg}
            alt="ZeGenX technology and digital solutions"
            width="900"
            height="500"
            loading="lazy"
            decoding="async"
            className="
              adv-visual-img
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
          className="adv-reveal adv-reveal-right w-full lg:w-1/2 flex flex-col justify-center"
          style={{ "--d": "350ms" }}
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
            ref={cardRef}
            className="
              adv-card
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
            onMouseMove={(event) => applyTilt(cardRef.current, event, 2.5)}
            onMouseLeave={() => resetTilt(cardRef.current)}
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
                      adv-btn
                      w-9 h-9
                      rounded-full
                      flex
                      items-center
                      justify-center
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
                      adv-btn
                      w-9 h-9
                      rounded-full
                      flex
                      items-center
                      justify-center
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
                    "--dx": `${dirRef.current * 28}px`,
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
                    text-black
                    text-2xl
                    md:text-3xl
                    font-semibold
                  "
                  style={{
                    fontFamily: '"Helvetica Neue", sans-serif',
                  }}
                >
                  <SplitWords text={current.title} start={80} step={70} />
                </h3>
              </div>

              <p
                key={`desc-${active}`}
                className="
                  text-[#676767]
                  leading-relaxed
                "
                style={{
                  fontFamily: '"Helvetica Neue", sans-serif',
                  fontSize: BODY_PX,
                }}
              >
                <SplitWords text={current.description} start={260} step={22} />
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
                    adv-dot
                    rounded-full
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
