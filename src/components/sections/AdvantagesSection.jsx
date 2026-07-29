import { useState, useEffect, useRef, useCallback } from "react";
import casaImg from "../../assets/casaImg.webp";

// feature thumbnails
import aitechnology from "../../assets/ai-technology.webp";
import appdevelopmentImg from "../../assets/app-development-next.webp";
import multiskilledfrom from "../../assets/multi-skilled.webp";
import consultantImg from "../../assets/consultant.webp";
import constructImg from "../../assets/construct.webp";

// Shared type scale — fixed size on every screen. Font families untouched.
const BODY_PX = "16px"; // subtitle + card description

const features = [
  {
    image: appdevelopmentImg,
    title: "Software Development",
    description:
      "You get insights from millions of respondents, including consumers and B2B.",
    accent: "#4F46E5",
  },
  {
    image: constructImg,
    title: "Validated Accuracy",
    description:
      "100% verified data that ensures every decision is taken on facts and not guesswork.",
    accent: "#0D9488",
  },
  {
    image: consultantImg,
    title: "IT Consulting",
    description: "Strategic technology guidance to support business growth.",
    accent: "#D97706",
  },
  {
    image: multiskilledfrom,
    title: "Multi-Industry Expertise",
    description:
      "From automotive to healthcare and retail to finance, you get insights specifically tailored.",
    accent: "#DB2777",
  },
  {
    image: aitechnology,
    title: "AI-Powered Analytics",
    description:
      "Identify trends before they peak with real-time AI-powered analytics that give you.",
    accent: "#7C3AED",
  },
];

const AUTO_MS = 5000;

export default function AdvantagesSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef(null);

  const go = useCallback((i) => {
    setActive((i + features.length) % features.length);
  }, []);

  const next = useCallback(
    () => setActive((p) => (p + 1) % features.length),
    [],
  );
  const prev = useCallback(
    () => setActive((p) => (p - 1 + features.length) % features.length),
    [],
  );

  // auto-advance (skips while paused)
  useEffect(() => {
    if (paused) return;
    timerRef.current = setTimeout(() => {
      setActive((p) => (p + 1) % features.length);
    }, AUTO_MS);
    return () => clearTimeout(timerRef.current);
  }, [active, paused]);

  const current = features[active];

  return (
    <section className="w-full px-5 sm:px-8 md:px-14 py-14">
      <style>{`
        @keyframes advTextIn {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes advImgIn {
          from { opacity: 0; transform: scale(1.06); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes advBarFill {
          from { width: 0%; }
          to   { width: 100%; }
        }
        .adv-text-in { animation: advTextIn 0.55s ease both; }
        .adv-img-in  { animation: advImgIn 0.6s ease both; }
        .adv-bar-fill { animation: advBarFill ${AUTO_MS}ms linear both; }
        @media (prefers-reduced-motion: reduce) {
          .adv-text-in, .adv-img-in, .adv-bar-fill { animation: none; }
        }
      `}</style>

      {/* ── Title + subtitle ── */}
      <div className="text-center mb-10 max-w-2xl mx-auto">
        <h2
          className="text-black mb-3"
          style={{
            fontFamily: '"Helvetica Neue", sans-serif',
            fontWeight: 400,
            fontSize: "clamp(26px, 5vw, 40px)",
            lineHeight: "1.1",
          }}
        >
          Advantages at ZeGenX
        </h2>
        <p
          className="text-[#676767] max-w-2xl mx-auto"
          style={{ fontFamily: "var(--font-sans)", fontSize: BODY_PX }}
        >
          At ZeGenX, we merge creativity, technology, and strategy to build
          futuristic brand experiences that help businesses grow, stand out, and
          scale in the modern digital world.
        </p>
      </div>

      {/* ── Two-column: fixed image left / carousel right ── */}
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-stretch max-w-6xl mx-auto">
        {/* Fixed image — left */}
        <div className="relative w-full lg:w-1/2 h-[320px] md:h-[500px] rounded-3xl overflow-hidden bg-gray-100 shadow-sm">
          <img
            src={casaImg}
            alt="Advantages at ZeGenX"
            className="w-full h-full object-cover select-none"
            draggable={false}
          />
        </div>

        {/* Auto-slide carousel — right */}
        <div
          className="w-full lg:w-1/2 flex flex-col justify-center"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Card */}
          <div
            className="relative rounded-3xl overflow-hidden bg-white flex flex-col"
            style={{
              minHeight: 300,
              boxShadow: "0 18px 50px -20px rgba(35,0,79,0.25)",
              border: "1px solid #ECEEF4",
            }}
          >
            {/* Progress bar — visualises the auto-timer */}
            <div className="h-1 w-full bg-[#F0F1F6]">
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
              {/* Top row: index + controls */}
              <div className="flex items-center justify-between mb-6">
                <span
                  className="text-xs font-semibold tracking-widest"
                  style={{ color: current.accent }}
                >
                  {String(active + 1).padStart(2, "0")}{" "}
                  <span className="text-[#B7BCCB]">
                    / {String(features.length).padStart(2, "0")}
                  </span>
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={prev}
                    aria-label="Previous advantage"
                    className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:bg-[#F4F5F9]"
                    style={{ border: "1px solid #E4E8F0", color: "#23004F" }}
                  >
                    ‹
                  </button>
                  <button
                    onClick={next}
                    aria-label="Next advantage"
                    className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:bg-[#F4F5F9]"
                    style={{ border: "1px solid #E4E8F0", color: "#23004F" }}
                  >
                    ›
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="flex items-center gap-5 mb-5">
                <div
                  key={`img-${active}`}
                  className="adv-img-in overflow-hidden shrink-0 rounded-2xl"
                  style={{
                    width: 96,
                    height: 96,
                    boxShadow: `0 10px 24px -10px ${current.accent}80`,
                  }}
                >
                  <img
                    src={current.image}
                    alt={current.title}
                    className="w-full h-full object-cover"
                    draggable={false}
                  />
                </div>
                <h3
                  key={`title-${active}`}
                  className="adv-text-in text-black text-2xl md:text-3xl font-semibold"
                  style={{ fontFamily: '"Helvetica Neue", sans-serif' }}
                >
                  {current.title}
                </h3>
              </div>
              <p
                key={`desc-${active}`}
                className="adv-text-in text-[#676767] leading-relaxed"
                style={{
                  fontFamily: '"Helvetica Neue", sans-serif',
                  fontSize: BODY_PX,
                }}
              >
                {current.description}
              </p>
            </div>
          </div>

          {/* Dots */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {features.map((f, i) => (
              <button
                key={i}
                onClick={() => go(i)}
                aria-label={`Go to advantage ${i + 1}`}
                className="rounded-full transition-all duration-300"
                style={{
                  height: 8,
                  width: i === active ? 28 : 8,
                  backgroundColor: i === active ? f.accent : "#CFD5E3",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
