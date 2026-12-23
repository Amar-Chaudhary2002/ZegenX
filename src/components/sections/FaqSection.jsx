import { useState, useRef, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";

// Shared type scale — fixed size on every screen.
const BODY_PX = "16px";
const BTN_PX = "15px";

const faqs = [
  {
    q: "What services does ZeGenX offer?",
    a: "ZeGenX provides web development, custom application development, AI solutions, automated testing, UI/UX design, ERP software development, LMS solutions, cloud and IT consulting, maintenance and support, SEO, and digital marketing.",
  },
  {
    q: "Do you work with startups and established businesses?",
    a: "Yes. We work with early-stage startups as well as established businesses, tailoring our technology, design, and digital marketing solutions to their goals, requirements, and stage of growth.",
  },
  {
    q: "Can ZeGenX handle both branding and development?",
    a: "Yes. We can support the digital journey from design and branding through website or application development, launch, and ongoing optimization, depending on the project's requirements.",
  },
  {
    q: "How long does it take to complete a project?",
    a: "Project timelines depend on the scope, features, complexity, and required integrations. Before development begins, we define the project requirements and share an expected timeline with the client.",
  },
  {
    q: "Do you provide ongoing support after project completion?",
    a: "Yes. We can provide ongoing maintenance, updates, technical assistance, optimization, and growth support after a project has been launched.",
  },
  {
    q: "Why choose ZeGenX?",
    a: [
      "Client-first approach tailored to your business goals.",
      "Creative design focused on clear and engaging digital experiences.",
      "Scalable technology built around your requirements.",
      "Transparent communication throughout the project.",
      "Technology and digital strategies focused on practical business outcomes.",
    ],
  },
];

/* -------------------------------------------------------
   SplitWords
   Splits text into words so each word can animate in with
   a stagger. The text itself is unchanged.
------------------------------------------------------- */

function SplitWords({ text, start = 0, step = 70 }) {
  const words = text.split(" ");

  return words.map((word, i) => (
    <span key={`${word}-${i}`}>
      <span className="faq-word" style={{ "--wd": `${start + i * step}ms` }}>
        {word}
      </span>
      {i < words.length - 1 ? " " : null}
    </span>
  ));
}

export default function FaqSection() {
  const [openFaq, setOpenFaq] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const rootRef = useRef(null);
  const leftRef = useRef(null);
  const listRef = useRef(null);
  const highlightRef = useRef(null);
  const btnRefs = useRef([]);
  const hoverIndexRef = useRef(-1);

  const toggleFaq = (index) => {
    setOpenFaq((current) => (current === index ? -1 : index));
  };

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
     Left card: 3D tilt + spotlight + parallax (mouse only)
  ------------------------------------------------------- */

  const onLeftMove = (event) => {
    if (event.pointerType && event.pointerType !== "mouse") return;

    const el = leftRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const nx = (x / rect.width - 0.5) * 2; // -1 .. 1
    const ny = (y / rect.height - 0.5) * 2;

    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    el.style.setProperty("--ry", `${nx * 5}deg`);
    el.style.setProperty("--rx", `${ny * -5}deg`);
    el.style.setProperty("--px", String(nx));
    el.style.setProperty("--py", String(ny));
  };

  const onLeftLeave = () => {
    const el = leftRef.current;
    if (!el) return;

    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--px", "0");
    el.style.setProperty("--py", "0");
  };

  // "Magnetic" contact button: leans toward the cursor
  const onButtonMove = (event) => {
    if (event.pointerType && event.pointerType !== "mouse") return;

    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();

    el.style.setProperty(
      "--bx",
      `${(event.clientX - (rect.left + rect.width / 2)) * 0.25}px`,
    );
    el.style.setProperty(
      "--by",
      `${(event.clientY - (rect.top + rect.height / 2)) * 0.35}px`,
    );
  };

  const onButtonLeave = (event) => {
    event.currentTarget.style.setProperty("--bx", "0px");
    event.currentTarget.style.setProperty("--by", "0px");
  };

  /* -------------------------------------------------------
     Right list: sliding highlight that follows the
     hovered / focused question
  ------------------------------------------------------- */

  const placeHighlight = useCallback((index, immediate = false) => {
    const list = listRef.current;
    const button = btnRefs.current[index];
    const highlight = highlightRef.current;

    if (!list || !button || !highlight) return;

    const listRect = list.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();

    if (immediate) highlight.style.transition = "none";

    highlight.style.transform = `translateY(${buttonRect.top - listRect.top}px)`;
    highlight.style.height = `${buttonRect.height}px`;

    if (immediate) {
      // Force a reflow, then hand transitions back to the CSS
      void highlight.offsetHeight;
      highlight.style.transition = "";
    }
  }, []);

  const showHighlight = useCallback(
    (index) => {
      const highlight = highlightRef.current;
      if (!highlight) return;

      const wasHidden = highlight.style.opacity !== "1";

      hoverIndexRef.current = index;
      placeHighlight(index, wasHidden);
      highlight.style.opacity = "1";
    },
    [placeHighlight],
  );

  const hideHighlight = useCallback(() => {
    hoverIndexRef.current = -1;

    if (highlightRef.current) {
      highlightRef.current.style.opacity = "0";
    }
  }, []);

  // While an answer opens / closes, rows below it move. Keep the
  // highlight glued to the hovered row during the animation.
  useEffect(() => {
    if (hoverIndexRef.current < 0) return undefined;

    const highlight = highlightRef.current;
    let frame;
    const startTime = performance.now();

    if (highlight) highlight.style.transition = "opacity 0.25s ease";

    const loop = (now) => {
      if (hoverIndexRef.current >= 0) {
        placeHighlight(hoverIndexRef.current);
      }

      if (now - startTime < 520) {
        frame = requestAnimationFrame(loop);
      } else if (highlight) {
        highlight.style.transition = "";
      }
    };

    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      if (highlight) highlight.style.transition = "";
    };
  }, [openFaq, placeHighlight]);

  /* -------------------------------------------------------
     Keyboard navigation between questions
  ------------------------------------------------------- */

  const onQuestionKeyDown = (event, index) => {
    const last = faqs.length - 1;
    let target = null;

    if (event.key === "ArrowDown") target = index === last ? 0 : index + 1;
    if (event.key === "ArrowUp") target = index === 0 ? last : index - 1;
    if (event.key === "Home") target = 0;
    if (event.key === "End") target = last;

    if (target !== null) {
      event.preventDefault();
      btnRefs.current[target]?.focus();
    }
  };

  return (
    <section
      ref={rootRef}
      className={`faq-root
        px-4
        sm:px-8
        md:px-14
        lg:px-20
        pt-8
        pb-12
        sm:pt-10
        sm:pb-14
        md:pt-12
        md:pb-20
        ${revealed ? "is-revealed" : ""}
      `}
      style={{ overflowX: "clip" }}
      aria-labelledby="faq-heading"
    >
      <style>{`
        /* ---------- Scroll reveal ---------- */

        .faq-rv {
          opacity: 0;
          translate: 0 32px;
          transition:
            opacity 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) var(--d, 0ms),
            translate 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) var(--d, 0ms);
        }

        .is-revealed .faq-rv {
          opacity: 1;
          translate: 0 0;
        }

        .faq-word {
          display: inline-block;
          opacity: 0;
        }

        .is-revealed .faq-word {
          animation: faqWord 0.75s cubic-bezier(0.2, 0.75, 0.2, 1) both;
          animation-delay: var(--wd, 0ms);
        }

        /* ---------- Left card ---------- */

        .faq-left {
          --rx: 0deg;
          --ry: 0deg;
          --px: 0;
          --py: 0;
          --lift: 0px;
          position: relative;
          overflow: hidden;
          isolation: isolate;
          transform:
            perspective(1100px)
            rotateX(var(--rx))
            rotateY(var(--ry))
            translateY(var(--lift));
          transition:
            transform 0.3s ease-out,
            box-shadow 0.4s ease,
            opacity 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) var(--d, 0ms),
            translate 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) var(--d, 0ms);
        }

        /* White spotlight that follows the mouse */
        .faq-left::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 0;
          border-radius: inherit;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.35s ease;
          background: radial-gradient(
            360px circle at var(--mx, 50%) var(--my, 30%),
            rgba(255, 255, 255, 0.55),
            rgba(255, 255, 255, 0) 65%
          );
        }

        .faq-left > * {
          position: relative;
          z-index: 1;
        }

        /* Soft floating orbs (same purple as the card) */
        .faq-left > .faq-orb {
          position: absolute;
          z-index: 0;
          border-radius: 9999px;
          pointer-events: none;
          filter: blur(28px);
          background: rgba(215, 118, 255, 0.45);
          translate:
            calc(var(--px) * var(--k, -20px))
            calc(var(--py) * var(--k, -20px));
          transition: translate 0.4s ease-out;
          animation: faqDrift 9s ease-in-out infinite alternate;
        }

        .faq-orb-a {
          width: 170px;
          height: 170px;
          top: -50px;
          right: -50px;
        }

        .faq-orb-b {
          --k: 26px;
          width: 190px;
          height: 190px;
          bottom: -70px;
          left: -50px;
          animation-duration: 12s;
          animation-delay: -4s;
        }

        .faq-orb-c {
          --k: -34px;
          width: 90px;
          height: 90px;
          top: 42%;
          right: 12%;
          background: rgba(255, 255, 255, 0.55);
          animation-duration: 7s;
          animation-delay: -2s;
        }

        .faq-title {
          translate: calc(var(--px) * 6px) calc(var(--py) * 4px);
          transition: translate 0.3s ease-out;
        }

        /* CTA card: parallax depth + light sweep */
        .faq-cta {
          position: relative;
          overflow: hidden;
          translate: calc(var(--px) * 12px) calc(var(--py) * 8px);
          transition:
            translate 0.3s ease-out,
            box-shadow 0.4s ease;
        }

        .faq-cta::after {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: linear-gradient(
            105deg,
            transparent 35%,
            rgba(255, 255, 255, 0.1) 50%,
            transparent 65%
          );
          transform: translateX(-120%);
        }

        .faq-btn {
          translate: var(--bx, 0px) var(--by, 0px);
          transition:
            translate 0.25s ease-out,
            background-color 0.2s ease,
            box-shadow 0.3s ease;
          animation: faqPulse 3.2s ease-out infinite;
        }

        .faq-btn-arrow {
          width: 0;
          margin-left: 0;
          opacity: 0;
          transition:
            width 0.3s ease,
            margin-left 0.3s ease,
            opacity 0.3s ease,
            transform 0.3s ease;
        }

        /* ---------- Right list ---------- */

        .faq-highlight {
          position: absolute;
          left: -12px;
          right: -12px;
          top: 0;
          height: 0;
          border-radius: 10px;
          background: #D776FF33;
          opacity: 0;
          pointer-events: none;
          z-index: 0;
          transition:
            transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
            height 0.35s cubic-bezier(0.22, 1, 0.36, 1),
            opacity 0.25s ease;
        }

        .faq-item {
          position: relative;
          z-index: 1;
          transition-delay: var(--d, 0ms);
        }

        /* Accent bar that grows on the open item */
        .faq-item::before {
          content: "";
          position: absolute;
          left: -12px;
          top: 14px;
          bottom: 14px;
          width: 3px;
          border-radius: 3px;
          background: #23004F;
          transform: scaleY(0);
          transform-origin: top;
          transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .faq-item.is-open::before {
          transform: scaleY(1);
        }

        .faq-q-text {
          transition:
            transform 0.3s ease,
            color 0.3s ease;
        }

        .faq-item.is-open .faq-q-text {
          color: #23004F;
        }

        /* Plus / minus icon built from two bars */
        .faq-icon {
          position: relative;
          transition:
            rotate 0.5s cubic-bezier(0.34, 1.56, 0.64, 1),
            background-color 0.3s ease,
            color 0.3s ease;
        }

        .faq-icon::before,
        .faq-icon::after {
          content: "";
          position: absolute;
          left: 50%;
          top: 50%;
          translate: -50% -50%;
          border-radius: 2px;
          background: currentColor;
          transition:
            transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1),
            opacity 0.3s ease;
        }

        .faq-icon::before {
          width: 8px;
          height: 1.5px;
        }

        .faq-icon::after {
          width: 1.5px;
          height: 8px;
        }

        .faq-item.is-open .faq-icon {
          rotate: 180deg;
          background: #23004F;
          color: #ffffff;
        }

        .faq-item.is-open .faq-icon::after {
          transform: rotate(90deg);
          opacity: 0;
        }

        /* Smooth height animation (works for any answer length) */
        .faq-answer {
          display: grid;
          grid-template-rows: 0fr;
          visibility: hidden;
          transition:
            grid-template-rows 0.45s cubic-bezier(0.22, 1, 0.36, 1),
            visibility 0s linear 0.45s;
        }

        .faq-answer.is-open {
          grid-template-rows: 1fr;
          visibility: visible;
          transition:
            grid-template-rows 0.45s cubic-bezier(0.22, 1, 0.36, 1),
            visibility 0s;
        }

        .faq-answer-inner {
          overflow: hidden;
          min-height: 0;
        }

        .faq-answer-content {
          opacity: 0;
          transform: translateY(-8px);
          transition:
            opacity 0.3s ease,
            transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .faq-answer.is-open .faq-answer-content {
          opacity: 1;
          transform: none;
          transition-delay: 0.1s;
        }

        .faq-answer.is-open li {
          animation: faqLi 0.55s cubic-bezier(0.2, 0.8, 0.2, 1) both;
          animation-delay: calc(var(--i) * 70ms + 120ms);
        }

        .faq-answer.is-open li > span:first-child {
          animation: faqBullet 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) both;
          animation-delay: calc(var(--i) * 70ms + 160ms);
        }

        /* ---------- Hover effects (mouse devices only) ---------- */

        @media (hover: hover) and (pointer: fine) {
          .faq-left:hover {
            --lift: -6px;
            box-shadow:
              0 30px 60px -30px rgba(35, 0, 79, 0.35),
              inset 0 0 0 1px rgba(35, 0, 79, 0.08);
          }

          .faq-left:hover::before {
            opacity: 1;
          }

          .faq-cta:hover {
            box-shadow: 0 22px 40px -20px rgba(35, 0, 79, 0.7);
          }

          .faq-cta:hover::after {
            transition: transform 1s ease;
            transform: translateX(120%);
          }

          .faq-btn:hover {
            animation-play-state: paused;
            box-shadow: 0 10px 24px -10px rgba(255, 255, 255, 0.7);
          }

          .faq-btn:hover .faq-btn-arrow {
            width: 16px;
            margin-left: 8px;
            opacity: 1;
            transform: translateX(2px);
          }

          .faq-q:hover .faq-q-text {
            transform: translateX(4px);
          }

          .faq-q:hover .faq-icon {
            background: #23004F;
            color: #ffffff;
          }
        }

        /* Touch devices: no tilt */
        @media (hover: none), (pointer: coarse) {
          .faq-left {
            transform: none !important;
          }
        }

        /* Desktop: the left card slides in from the left */
        @media (min-width: 1024px) {
          .faq-left.faq-rv {
            translate: -48px 0;
          }

          .is-revealed .faq-left.faq-rv {
            translate: 0 0;
          }
        }

        /* ---------- Keyframes ---------- */

        @keyframes faqWord {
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

        @keyframes faqDrift {
          from {
            transform: translate(0, 0) scale(1);
          }
          to {
            transform: translate(24px, 18px) scale(1.18);
          }
        }

        @keyframes faqPulse {
          0% {
            box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.45);
          }
          70%, 100% {
            box-shadow: 0 0 0 14px rgba(255, 255, 255, 0);
          }
        }

        @keyframes faqLi {
          from {
            opacity: 0;
            transform: translateX(-14px);
          }
          to {
            opacity: 1;
            transform: none;
          }
        }

        @keyframes faqBullet {
          from {
            transform: scale(0);
          }
          to {
            transform: scale(1);
          }
        }

        /* ---------- Reduced motion ---------- */

        @media (prefers-reduced-motion: reduce) {
          .faq-rv,
          .faq-left.faq-rv {
            opacity: 1 !important;
            translate: none !important;
            transition: none !important;
          }

          .faq-word {
            opacity: 1 !important;
            animation: none !important;
          }

          .faq-left,
          .faq-cta,
          .faq-title {
            transform: none !important;
            translate: none !important;
          }

          .faq-left > .faq-orb,
          .faq-btn,
          .faq-answer.is-open li,
          .faq-answer.is-open li > span:first-child {
            animation: none !important;
          }

          .faq-answer,
          .faq-answer-content,
          .faq-item::before,
          .faq-icon,
          .faq-icon::before,
          .faq-icon::after {
            transition: none !important;
          }
        }
      `}</style>

      <div
        className="
          max-w-7xl
          mx-auto
          grid
          grid-cols-1
          lg:grid-cols-2
          gap-6
          sm:gap-10
          lg:gap-16
          items-start
        "
      >
        {/* =================================================
            LEFT: TITLE + CTA
        ================================================== */}

        <div
          ref={leftRef}
          onPointerMove={onLeftMove}
          onPointerLeave={onLeftLeave}
          className="
            faq-rv
            faq-left
            rounded-[10px]
            bg-[#D776FF33]
            p-7
            sm:p-9
            flex
            flex-col
          "
          style={{ "--d": "0ms" }}
        >
          {/* Decorative floating orbs */}
          <span className="faq-orb faq-orb-a" aria-hidden="true" />
          <span className="faq-orb faq-orb-b" aria-hidden="true" />
          <span className="faq-orb faq-orb-c" aria-hidden="true" />

          <h2
            id="faq-heading"
            className="
              faq-title
              text-black
              text-2xl
              sm:text-3xl
              md:text-4xl
              leading-snug
              mb-8
            "
            style={{
              fontFamily: "var(--font-Helvetica Neue)",
            }}
          >
            <SplitWords text="Frequently Asked Questions" start={150} />
          </h2>

          {/* CTA card */}
          <div
            className="
              faq-cta
              rounded-[10px]
              p-6
              sm:p-7
            "
            style={{
              backgroundColor: "#23004F",
            }}
          >
            <h3
              className="
                text-white
                text-lg
                sm:text-xl
                font-semibold
                mb-2
              "
              style={{
                fontFamily: "var(--font-Helvetica Neue)",
              }}
            >
              Still have a question?
            </h3>

            <p
              className="
                text-white/80
                leading-6
                mb-6
              "
              style={{
                fontFamily: "var(--font-Helvetica Neue)",
                fontSize: BODY_PX,
              }}
            >
              Get in touch with our experts to discuss your requirements, clear
              your questions, and plan your next digital project.
            </p>

            <Link
              to="/contact"
              onPointerMove={onButtonMove}
              onPointerLeave={onButtonLeave}
              className="
                faq-btn
                inline-flex
                items-center
                bg-white
                text-[#23004F]
                font-medium
                px-6
                py-2.5
                rounded-full
                hover:bg-white/90
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-white
                focus-visible:ring-offset-2
                focus-visible:ring-offset-[#23004F]
              "
              style={{
                fontFamily: "var(--font-Helvetica Neue)",
                fontSize: BTN_PX,
              }}
            >
              Contact Us
              <svg
                className="faq-btn-arrow"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>
        </div>

        {/* =================================================
            RIGHT: FAQ ACCORDION
        ================================================== */}

        <div
          ref={listRef}
          className="relative flex flex-col"
          aria-label="Frequently asked questions"
          onPointerLeave={hideHighlight}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              hideHighlight();
            }
          }}
        >
          {/* Sliding highlight (follows the hovered / focused row) */}
          <span
            ref={highlightRef}
            className="faq-highlight"
            aria-hidden="true"
          />

          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;

            const isList = Array.isArray(faq.a);

            const isLast = index === faqs.length - 1;

            const answerId = `faq-answer-${index}`;

            const questionId = `faq-question-${index}`;

            return (
              <div
                key={faq.q}
                className={`faq-rv faq-item ${isOpen ? "is-open" : ""} ${
                  isLast ? "" : "border-b border-gray-200"
                }`}
                style={{ "--d": `${180 + index * 90}ms` }}
              >
                {/* -----------------------------------------
                    Question button
                ------------------------------------------ */}

                <h3 className="m-0">
                  <button
                    ref={(el) => {
                      btnRefs.current[index] = el;
                    }}
                    id={questionId}
                    type="button"
                    onClick={() => toggleFaq(index)}
                    onKeyDown={(event) => onQuestionKeyDown(event, index)}
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse") showHighlight(index);
                    }}
                    onFocus={(event) => {
                      if (event.currentTarget.matches(":focus-visible")) {
                        showHighlight(index);
                      }
                    }}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    className="
                      faq-q
                      w-full
                      flex
                      items-center
                      justify-between
                      gap-4
                      py-5
                      text-left
                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-[#23004F]
                      focus-visible:ring-offset-2
                      rounded-sm
                    "
                  >
                    <span
                      className="
                        faq-q-text
                        text-black
                        font-medium
                        min-w-0
                      "
                      style={{
                        fontFamily: "var(--font-Helvetica Neue)",
                        fontSize: BODY_PX,
                      }}
                    >
                      {faq.q}
                    </span>

                    <span
                      className="
                        faq-icon
                        flex
                        h-5
                        w-5
                        shrink-0
                        items-center
                        justify-center
                        rounded-full
                        border
                        border-[#23004F]
                        text-[#23004F]
                      "
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                {/* -----------------------------------------
                    Answer
                ------------------------------------------ */}

                <div
                  id={answerId}
                  role="region"
                  aria-labelledby={questionId}
                  className={`faq-answer ${isOpen ? "is-open" : ""}`}
                >
                  <div className="faq-answer-inner">
                    <div className="faq-answer-content pb-5">
                      {isList ? (
                        <ul
                          className="
                            pr-4
                            space-y-2
                          "
                        >
                          {faq.a.map((point, pointIndex) => (
                            <li
                              key={point}
                              className="
                                text-[#676767]
                                leading-6
                                flex
                                gap-2
                              "
                              style={{
                                "--i": pointIndex,
                                fontFamily: "var(--font-Helvetica Neue)",
                                fontSize: BODY_PX,
                              }}
                            >
                              <span
                                className="
                                  text-[#23004F]
                                  shrink-0
                                "
                                aria-hidden="true"
                              >
                                •
                              </span>

                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p
                          className="
                            text-[#676767]
                            leading-6
                            pr-4
                          "
                          style={{
                            fontFamily: "var(--font-Helvetica Neue)",
                            fontSize: BODY_PX,
                          }}
                        >
                          {faq.a}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
