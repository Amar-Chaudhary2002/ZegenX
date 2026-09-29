import { useRef, useState, useCallback, useEffect } from "react";

// Shared type scale — fixed size on every screen.
const QUOTE_PX = "16px";

/* -------------------------------------------------------
   Testimonials

   Client identities have not been supplied in the
   original content, so no names or companies are invented.
------------------------------------------------------- */

const base = [
  {
    body: "We came to Zegenx with a rough idea for our website, and they turned it into something our customers genuinely enjoy using. The communication was clear, deadlines were met, and the final product exceeded what we had envisioned.",
  },
  {
    body: "The team didn't just build what we asked for—they suggested improvements we hadn't even considered. Their attention to detail and willingness to solve problems made the entire process smooth.",
  },
  {
    body: "Within weeks of launching our new digital campaigns, we noticed better-quality inquiries and stronger online engagement. Zegenx focused on results instead of just delivering reports.",
  },
  {
    body: "What stood out was their responsiveness. Whenever we had questions or needed changes, the team was quick to respond and always offered practical solutions instead of complicated explanations.",
  },
  {
    body: "Working with Zegenx felt like having an extension of our own team. From branding to development, every decision was made with our business goals in mind, and that made a real difference.",
  },
];

const LEN = base.length;

const CARD_W = 340;
const GAP = 24;
const AUTOPLAY_MS = 4800;

/*
 * The carousel position is an ever-increasing number, and the
 * testimonial shown at each position is base[position % LEN].
 * Only the cards around the center are rendered (WINDOW on each
 * side), so the loop is endless and needs no "jump back" trick.
 */
const WINDOW = 3;
const BASE_POS = LEN * 20;

const mod = (n) => ((n % LEN) + LEN) % LEN;
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

/* -------------------------------------------------------
   SplitWords
   Splits text into words so each word can animate in with
   a stagger. The text itself is unchanged.
------------------------------------------------------- */

function SplitWords({ text, start = 0, step = 18 }) {
  const words = text.split(" ");

  return words.map((word, i) => (
    <span key={`${word}-${i}`}>
      <span className="zx-word" style={{ "--wd": `${start + i * step}ms` }}>
        {word}
      </span>
      {i < words.length - 1 ? " " : null}
    </span>
  ));
}

/* -------------------------------------------------------
   Star rating icon
------------------------------------------------------- */

const Stars = ({ isActive }) => (
  <div className="flex gap-1 mb-4" aria-label="5 out of 5 stars" role="img">
    {[...Array(5)].map((_, index) => (
      <svg
        key={index}
        width="16"
        height="16"
        viewBox="0 0 20 20"
        fill={isActive ? "#facc15" : "#c4b5fd"}
        className={isActive ? "zx-star-on" : ""}
        style={{
          "--i": index,
          transition: "transform 0.3s ease, fill 0.3s ease",
          transitionDelay: `${index * 40}ms`,
        }}
        aria-hidden="true"
        focusable="false"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

/* -------------------------------------------------------
   Quote mark
------------------------------------------------------- */

const QuoteMark = ({ isActive }) => (
  <svg
    width="40"
    height="30"
    viewBox="0 0 32 24"
    fill="none"
    className={`mb-3 ${isActive ? "zx-quote-on" : ""}`}
    style={{
      opacity: isActive ? 0.9 : 0.25,
      transition: "opacity 0.4s ease",
    }}
    aria-hidden="true"
    focusable="false"
  >
    <path
      d="M13.6 0C6.4 3.2 2 9.2 2 15.6 2 20.4 5.2 24 9.6 24c4 0 7.2-3.2 7.2-7.2 0-3.6-2.4-6-5.6-6.4C12 6.4 14.8 3.6 18.4 2L13.6 0zm18 0c-7.2 3.2-11.6 9.2-11.6 15.6 0 4.8 3.2 8.4 7.6 8.4 4 0 7.2-3.2 7.2-7.2 0-3.6-2.4-6-5.6-6.4C30 6.4 32.8 3.6 36.4 2L31.6 0z"
      fill={isActive ? "#ffffff" : "#a78bfa"}
    />
  </svg>
);

/* -------------------------------------------------------
   Testimonials Section
------------------------------------------------------- */

export default function TestimonialsSection() {
  const [pos, setPos] = useState(BASE_POS + 2);

  const [hoverPaused, setHoverPaused] = useState(false);
  const [focusPaused, setFocusPaused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [dragX, setDragX] = useState(0);

  const [vw, setVw] = useState(1200);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const rootRef = useRef(null);
  const viewportRef = useRef(null);
  const dragRef = useRef(null);
  const suppressClickRef = useRef(false);

  const paused = hoverPaused || focusPaused || dragging;

  // Card width shrinks on very small phones so it never overflows
  const cardW = Math.min(CARD_W, Math.max(240, vw - 56));
  const step = cardW + GAP;

  /* -----------------------------------------------------
     Navigation
  ----------------------------------------------------- */

  const goTo = useCallback((target) => {
    setPos(target);
  }, []);

  const next = useCallback(() => {
    setPos((p) => p + 1);
  }, []);

  const previous = useCallback(() => {
    setPos((p) => p - 1);
  }, []);

  // Dots: move along the shortest path to the chosen testimonial
  const goToDot = useCallback((index) => {
    setPos((p) => {
      let delta = mod(index - p);
      if (delta > LEN / 2) delta -= LEN;
      return p + delta;
    });
  }, []);

  /* -----------------------------------------------------
     Measure the slider (keeps the active card centered)
  ----------------------------------------------------- */

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return undefined;

    const update = () => {
      setVw(el.clientWidth || window.innerWidth);
    };

    update();

    // Enable transitions only after the first measurement
    const frame = requestAnimationFrame(() => setReady(true));

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", update);
      return () => {
        cancelAnimationFrame(frame);
        window.removeEventListener("resize", update);
      };
    }

    const observer = new ResizeObserver(update);
    observer.observe(el);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  /* -----------------------------------------------------
     Scroll reveal + on-screen detection
  ----------------------------------------------------- */

  useEffect(() => {
    const el = rootRef.current;

    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      setRevealed(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setRevealed(true);
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  /* -----------------------------------------------------
     Autoplay

     The carousel automatically advances every 4.8 seconds
     (same as the original). It now also pauses while the
     section is off-screen.
  ----------------------------------------------------- */

  useEffect(() => {
    if (paused || !visible) {
      return undefined;
    }

    const id = window.setInterval(() => {
      setPos((p) => p + 1);
    }, AUTOPLAY_MS);

    return () => window.clearInterval(id);
  }, [paused, visible]);

  /* -----------------------------------------------------
     Drag / swipe with live follow + momentum
  ----------------------------------------------------- */

  const onPointerDown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    const now = performance.now();

    dragRef.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      lastX: event.clientX,
      lastT: now,
      v: 0,
      active: false,
    };
  };

  const onPointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;

    const dx = event.clientX - drag.x;

    if (!drag.active) {
      if (Math.abs(dx) < 6) return;

      // Mostly vertical movement: let the page scroll instead
      if (Math.abs(event.clientY - drag.y) > Math.abs(dx)) {
        dragRef.current = null;
        return;
      }

      drag.active = true;
      setDragging(true);

      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        // Pointer capture is optional
      }
    }

    const now = performance.now();
    drag.v = (event.clientX - drag.lastX) / Math.max(now - drag.lastT, 1);
    drag.lastX = event.clientX;
    drag.lastT = now;

    setDragX(dx);
  };

  const finishDrag = (event, cancelled) => {
    const drag = dragRef.current;
    dragRef.current = null;

    if (!drag || !drag.active) return;

    suppressClickRef.current = true;
    window.setTimeout(() => {
      suppressClickRef.current = false;
    }, 0);

    const dx = event.clientX - drag.x;
    const projected = dx + drag.v * 140; // add a little momentum
    const steps = cancelled ? 0 : clamp(Math.round(-projected / step), -3, 3);

    setDragging(false);
    setDragX(0);

    if (steps !== 0) {
      setPos((p) => p + steps);
    }
  };

  /* -----------------------------------------------------
     Keyboard navigation
  ----------------------------------------------------- */

  const onKeyDown = (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      previous();
      return;
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    }
  };

  /* -----------------------------------------------------
     Active card: parallax + spotlight following the mouse
  ----------------------------------------------------- */

  const onCardMove = (event) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    el.style.setProperty("--px", String((x / rect.width - 0.5) * 2));
    el.style.setProperty("--py", String((y / rect.height - 0.5) * 2));
    el.style.setProperty("--sx", `${x}px`);
    el.style.setProperty("--sy", `${y}px`);
  };

  const onCardLeave = (event) => {
    const el = event.currentTarget;
    el.style.setProperty("--px", "0");
    el.style.setProperty("--py", "0");
  };

  /* -----------------------------------------------------
     Layout numbers
  ----------------------------------------------------- */

  const startPos = pos - WINDOW;
  const positions = Array.from(
    { length: WINDOW * 2 + 1 },
    (_, i) => startPos + i,
  );

  const trackX = vw / 2 - (pos * step + cardW / 2) + dragX;

  const dotActive = mod(pos);

  return (
    <section
      ref={rootRef}
      className={`zx-t-root w-full py-10 overflow-hidden ${
        revealed ? "is-revealed" : ""
      }`}
      aria-labelledby="testimonials-heading"
    >
      <style>{`
        .zx-testimonial-control:focus-visible {
          outline: 2px solid #6d28d9;
          outline-offset: 3px;
        }

        /* ---------- Scroll reveal ---------- */

        .zx-rv {
          opacity: 0;
          translate: 0 28px;
          transition:
            opacity 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) var(--d, 0ms),
            translate 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) var(--d, 0ms);
        }

        .is-revealed .zx-rv {
          opacity: 1;
          translate: 0 0;
        }

        /* Small label: letters glide from wide to normal spacing */
        .zx-track-in {
          opacity: 0;
        }

        .is-revealed .zx-track-in {
          animation: zxTrackIn 1.2s cubic-bezier(0.2, 0.7, 0.2, 1) both;
        }

        /* Heading: letter-by-letter rise */
        .zx-letter {
          display: inline-block;
          opacity: 0;
        }

        .is-revealed .zx-letter {
          animation: zxLetter 0.8s cubic-bezier(0.2, 0.75, 0.2, 1) both;
          animation-delay: var(--wd, 0ms);
        }

        /* Testimonial text: word-by-word reveal (active card only) */
        .zx-word {
          display: inline-block;
          opacity: 0;
        }

        .is-revealed .zx-word {
          animation: zxWord 0.7s cubic-bezier(0.2, 0.75, 0.2, 1) both;
          animation-delay: var(--wd, 0ms);
        }

        /* ---------- Active card effects ---------- */

        .zx-active-card {
          animation: zxFloat 5.5s ease-in-out infinite;
        }

        .zx-glow {
          translate: calc(var(--px, 0) * -16px) calc(var(--py, 0) * -12px);
          transition: translate 0.3s ease-out;
          animation: zxGlow 6s ease-in-out infinite alternate;
        }

        .zx-sweep {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: linear-gradient(
            105deg,
            transparent 35%,
            rgba(255, 255, 255, 0.22) 50%,
            transparent 65%
          );
          transform: translateX(-120%);
          animation: zxSweep 1.2s 0.25s ease-out both;
        }

        .zx-spot {
          position: absolute;
          inset: 0;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.3s ease;
          background: radial-gradient(
            220px circle at var(--sx, 50%) var(--sy, 30%),
            rgba(255, 255, 255, 0.14),
            transparent 70%
          );
        }

        .zx-quote-on {
          translate: calc(var(--px, 0) * 10px) calc(var(--py, 0) * 8px);
          transition: translate 0.3s ease-out;
          animation: zxQuoteIn 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) both;
        }

        .zx-star-on {
          transform-box: fill-box;
          transform-origin: center;
          animation:
            zxStarPop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) both,
            zxTwinkle 3.6s ease-in-out infinite;
          animation-delay:
            calc(var(--i) * 80ms + 150ms),
            calc(var(--i) * 180ms + 1500ms);
        }

        /* ---------- Arrows + dots ---------- */

        .zx-arrow-icon {
          transition: transform 0.3s ease;
        }

        .zx-dot-on {
          animation: zxDotPop 0.55s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        /* ---------- Hover effects (mouse devices only) ---------- */

        @media (hover: hover) and (pointer: fine) {
          .zx-t-root article:hover .zx-spot {
            opacity: 1;
          }

          .zx-arrow-prev:hover .zx-arrow-icon {
            transform: translateX(-3px);
          }

          .zx-arrow-next:hover .zx-arrow-icon {
            transform: translateX(3px);
          }

          .zx-dot:hover {
            transform: scaleY(1.5);
          }
        }

        /* ---------- Keyframes ---------- */

        @keyframes zxTrackIn {
          from {
            opacity: 0;
            letter-spacing: 0.7em;
          }
          to {
            opacity: 1;
            letter-spacing: 0.2em;
          }
        }

        @keyframes zxLetter {
          from {
            opacity: 0;
            transform: translateY(0.6em) scale(0.9);
            filter: blur(8px);
          }
          to {
            opacity: 1;
            transform: none;
            filter: blur(0);
          }
        }

        @keyframes zxWord {
          from {
            opacity: 0;
            transform: translateY(0.5em);
            filter: blur(5px);
          }
          to {
            opacity: 1;
            transform: none;
            filter: blur(0);
          }
        }

        @keyframes zxFloat {
          0%, 100% {
            translate: 0 0;
          }
          50% {
            translate: 0 -6px;
          }
        }

        @keyframes zxGlow {
          from {
            transform: scale(1);
            opacity: 0.8;
          }
          to {
            transform: scale(1.3);
            opacity: 1;
          }
        }

        @keyframes zxSweep {
          from {
            transform: translateX(-120%);
          }
          to {
            transform: translateX(120%);
          }
        }

        @keyframes zxQuoteIn {
          from {
            transform: scale(0.4) rotate(-20deg);
            opacity: 0;
          }
          to {
            transform: none;
            opacity: 0.9;
          }
        }

        @keyframes zxStarPop {
          from {
            transform: scale(0) rotate(-40deg);
          }
          to {
            transform: none;
          }
        }

        @keyframes zxTwinkle {
          0%, 70%, 100% {
            transform: scale(1);
          }
          85% {
            transform: scale(1.3);
          }
        }

        @keyframes zxDotPop {
          0% {
            transform: scaleY(1);
          }
          40% {
            transform: scaleY(1.8);
          }
          100% {
            transform: scaleY(1);
          }
        }

        /* ---------- Reduced motion ---------- */

        @media (prefers-reduced-motion: reduce) {
          .zx-testimonial-motion {
            transition: none !important;
            animation: none !important;
          }

          .zx-rv {
            opacity: 1 !important;
            translate: none !important;
            transition: none !important;
          }

          .zx-track-in,
          .zx-letter,
          .zx-word {
            opacity: 1 !important;
            animation: none !important;
          }

          .zx-active-card,
          .zx-glow,
          .zx-sweep,
          .zx-quote-on,
          .zx-star-on,
          .zx-dot-on {
            animation: none !important;
          }

          .zx-sweep {
            display: none;
          }
        }
      `}</style>

      {/* =================================================
          Heading
      ================================================== */}

      <div className="text-center mb-3">
        <span
          className="
            zx-track-in
            inline-block
            text-[#6d28d9]
            text-xs
            font-semibold
            uppercase
            tracking-[0.2em]
            mb-3
          "
          style={{
            fontFamily: "var(--font-sans)",
          }}
        >
          What clients say
        </span>
      </div>

      <div className="text-center mb-10">
        <h2
          id="testimonials-heading"
          aria-label="Testimonials"
          className="text-black mb-3"
          style={{
            fontFamily: '"Helvetica Neue", sans-serif',
            fontWeight: 400,
            fontStyle: "normal",
            fontSize: "clamp(28px, 4vw, 40px)",
            lineHeight: "1",
            letterSpacing: "0",
          }}
        >
          <span aria-hidden="true">
            {"Testimonials".split("").map((letter, i) => (
              <span
                key={`${letter}-${i}`}
                className="zx-letter"
                style={{ "--wd": `${150 + i * 45}ms` }}
              >
                {letter}
              </span>
            ))}
          </span>
        </h2>
      </div>

      {/* =================================================
          Slider
      ================================================== */}

      <div
        className="zx-rv relative w-full"
        style={{ "--d": "250ms" }}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setHoverPaused(true);
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") setHoverPaused(false);
        }}
        onFocusCapture={(event) => {
          if (event.target.matches?.(":focus-visible")) setFocusPaused(true);
        }}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setFocusPaused(false);
          }
        }}
        onKeyDown={onKeyDown}
        tabIndex={0}
        aria-label="Client testimonials carousel"
      >
        {/* Edge fade masks */}
        <div
          className="
            pointer-events-none
            absolute
            left-0
            top-0
            bottom-0
            w-16
            sm:w-40
            z-10
            bg-gradient-to-r
            from-white
            to-transparent
          "
          aria-hidden="true"
        />

        <div
          className="
            pointer-events-none
            absolute
            right-0
            top-0
            bottom-0
            w-16
            sm:w-40
            z-10
            bg-gradient-to-l
            from-white
            to-transparent
          "
          aria-hidden="true"
        />

        <div
          ref={viewportRef}
          className="
            w-full
            overflow-hidden
            cursor-grab
            active:cursor-grabbing
            select-none
          "
          style={{ touchAction: "pan-y" }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={(event) => finishDrag(event, false)}
          onPointerCancel={(event) => finishDrag(event, true)}
        >
          <div
            className="
              zx-testimonial-motion
              flex
              items-stretch
            "
            style={{
              gap: `${GAP}px`,
              transform: `translateX(${trackX}px)`,
              transition:
                dragging || !ready
                  ? "none"
                  : "transform 0.55s cubic-bezier(0.22,1,0.36,1)",
              paddingBlock: "28px",
              willChange: "transform",
            }}
          >
            {/* Keeps every rendered card at its true position */}
            <div
              aria-hidden="true"
              style={{
                flex: "0 0 auto",
                width: `${Math.max(startPos * step - GAP, 0)}px`,
              }}
            />

            {positions.map((p) => {
              const testimonial = base[mod(p)];

              const diff = p - pos;

              const absDiff = Math.abs(diff);

              const isActive = p === pos;

              // Side cards turn slightly toward the center
              const rotate = clamp(-diff * 8, -16, 16);

              const drop = Math.min(absDiff, 2) * 8;

              return (
                <article
                  key={p}
                  className={`
                      zx-testimonial-motion
                      ${isActive ? "zx-active-card" : ""}
                      flex-shrink-0
                      rounded-3xl
                      p-7
                      flex
                      flex-col
                      cursor-pointer
                      relative
                      overflow-hidden
                    `}
                  onClick={() => {
                    if (!suppressClickRef.current) goTo(p);
                  }}
                  onMouseMove={isActive ? onCardMove : undefined}
                  onMouseLeave={isActive ? onCardLeave : undefined}
                  aria-hidden={absDiff > 2}
                  style={{
                    width: `${cardW}px`,
                    minHeight: "300px",

                    background: isActive
                      ? "linear-gradient(150deg, #6d28d9 0%, #7c3aed 55%, #8b5cf6 100%)"
                      : "#ffffff",

                    opacity: absDiff > 2 ? 0 : absDiff === 2 ? 0.5 : 1,

                    transform: `perspective(1200px) translateY(${drop}px) rotateY(${rotate}deg) scale(${
                      isActive ? 1.04 : 0.92
                    })`,

                    transformOrigin: "center",

                    transition:
                      "transform 0.55s cubic-bezier(0.22,1,0.36,1), opacity 0.55s ease, box-shadow 0.4s ease, background 0.4s ease",

                    boxShadow: isActive
                      ? "0 24px 50px -16px rgba(109,40,217,0.45)"
                      : "0 6px 20px rgba(17,34,74,0.06)",

                    border: isActive
                      ? "1px solid rgba(255,255,255,0.18)"
                      : "1px solid rgba(109,40,217,0.10)",
                  }}
                >
                  {/* Active card accent glow */}
                  {isActive && (
                    <div
                      aria-hidden="true"
                      className="
                          zx-glow
                          pointer-events-none
                          absolute
                          -top-16
                          -right-16
                          w-52
                          h-52
                          rounded-full
                        "
                      style={{
                        background:
                          "radial-gradient(circle, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 70%)",
                      }}
                    />
                  )}

                  {/* Active card light sweep + mouse spotlight */}
                  {isActive && (
                    <>
                      <div className="zx-sweep" aria-hidden="true" />
                      <div className="zx-spot" aria-hidden="true" />
                    </>
                  )}

                  <div className="relative flex flex-col h-full">
                    <QuoteMark isActive={isActive} />

                    <Stars isActive={isActive} />

                    <p
                      className="
                          leading-relaxed
                          flex-1
                        "
                      style={{
                        fontFamily: "var(--font-sans)",

                        color: isActive ? "rgba(255,255,255,0.95)" : "#374151",

                        fontSize: QUOTE_PX,
                      }}
                    >
                      {isActive ? (
                        <SplitWords text={testimonial.body} start={220} />
                      ) : (
                        testimonial.body
                      )}
                    </p>

                    {/* Bottom accent bar */}
                    <span
                      aria-hidden="true"
                      className="
                          mt-6
                          block
                          h-1
                          rounded-full
                        "
                      style={{
                        width: isActive ? "56px" : "32px",

                        background: isActive
                          ? "rgba(255,255,255,0.85)"
                          : "#c4b5fd",

                        transition: "width 0.4s ease, background 0.4s ease",
                      }}
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* =================================================
            Navigation arrows
        ================================================== */}

        <button
          type="button"
          onClick={previous}
          aria-label="Previous testimonial"
          className="
            zx-testimonial-control
            zx-arrow-prev
            hidden
            sm:flex
            absolute
            left-4
            md:left-10
            top-1/2
            -translate-y-1/2
            z-20
            w-11
            h-11
            rounded-full
            bg-white
            shadow-md
            items-center
            justify-center
            text-[#6d28d9]
            hover:bg-[#6d28d9]
            hover:text-white
            hover:scale-110
            active:scale-95
            transition-all
            duration-300
          "
        >
          <svg
            className="zx-arrow-icon"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        <button
          type="button"
          onClick={next}
          aria-label="Next testimonial"
          className="
            zx-testimonial-control
            zx-arrow-next
            hidden
            sm:flex
            absolute
            right-4
            md:right-10
            top-1/2
            -translate-y-1/2
            z-20
            w-11
            h-11
            rounded-full
            bg-white
            shadow-md
            items-center
            justify-center
            text-[#6d28d9]
            hover:bg-[#6d28d9]
            hover:text-white
            hover:scale-110
            active:scale-95
            transition-all
            duration-300
          "
        >
          <svg
            className="zx-arrow-icon"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>

      {/* =================================================
          Pagination dots
      ================================================== */}

      <div
        className="zx-rv flex justify-center gap-2 mt-8"
        style={{ "--d": "500ms" }}
        role="tablist"
        aria-label="Select a testimonial"
      >
        {base.map((testimonial, index) => {
          const isActive = dotActive === index;

          return (
            <button
              key={`dot-${index}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Show testimonial ${index + 1}`}
              onClick={() => goToDot(index)}
              className={`
                zx-testimonial-control
                zx-dot
                ${isActive ? "zx-dot-on" : ""}
                rounded-full
                transition-all
                duration-500
                ease-out
              `}
              style={{
                width: isActive ? "26px" : "8px",

                height: "8px",

                background: isActive ? "#6d28d9" : "#d1d5db",
              }}
            />
          );
        })}
      </div>
    </section>
  );
}
