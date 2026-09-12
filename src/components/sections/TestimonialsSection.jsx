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

/*
 * Triple the testimonials to preserve the existing
 * infinite-carousel visual effect.
 */
const testimonials = [...base, ...base, ...base];

const LEN = base.length;
const START = LEN;

const CARD_W = 340;
const GAP = 24;
const AUTOPLAY_MS = 4800;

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
        style={{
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
    className="mb-3"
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
  const [active, setActive] = useState(START + 2);

  const [animated, setAnimated] = useState(true);

  const [paused, setPaused] = useState(false);

  const dragStart = useRef(null);

  const resetTimerRef = useRef(null);

  /* -----------------------------------------------------
     Move to a specific testimonial.

     The middle copy of the tripled array is used as
     the stable carousel range. When the carousel moves
     outside that range, it is silently repositioned
     back into the middle copy.
  ----------------------------------------------------- */

  const goTo = useCallback((index) => {
    setAnimated(true);

    setActive((index + testimonials.length) % testimonials.length);

    if (resetTimerRef.current) {
      window.clearTimeout(resetTimerRef.current);
    }

    resetTimerRef.current = window.setTimeout(() => {
      setAnimated(false);

      setActive((previous) => {
        if (previous >= LEN * 2) {
          return previous - LEN;
        }

        if (previous < LEN) {
          return previous + LEN;
        }

        return previous;
      });
    }, 550);
  }, []);

  /* -----------------------------------------------------
     Next / previous
  ----------------------------------------------------- */

  const next = useCallback(() => {
    goTo(active + 1);
  }, [active, goTo]);

  const previous = useCallback(() => {
    goTo(active - 1);
  }, [active, goTo]);

  /* -----------------------------------------------------
     Autoplay

     The original carousel automatically advances every
     4.8 seconds. That visual behavior is preserved.
  ----------------------------------------------------- */

  useEffect(() => {
    if (paused) {
      return undefined;
    }

    const id = window.setInterval(() => {
      setActive((current) => {
        const nextIndex = current + 1;

        if (nextIndex >= testimonials.length) {
          return LEN;
        }

        return nextIndex;
      });

      setAnimated(true);

      if (resetTimerRef.current) {
        window.clearTimeout(resetTimerRef.current);
      }

      resetTimerRef.current = window.setTimeout(() => {
        setAnimated(false);

        setActive((current) => {
          if (current >= LEN * 2) {
            return current - LEN;
          }

          if (current < LEN) {
            return current + LEN;
          }

          return current;
        });
      }, 550);
    }, AUTOPLAY_MS);

    return () => {
      window.clearInterval(id);

      if (resetTimerRef.current) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, [paused]);

  /* -----------------------------------------------------
     Cleanup
  ----------------------------------------------------- */

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  /* -----------------------------------------------------
     Mouse / touch dragging
  ----------------------------------------------------- */

  const onMouseDown = (event) => {
    dragStart.current = event.clientX;

    setPaused(true);
  };

  const onMouseUp = (event) => {
    if (dragStart.current === null) {
      return;
    }

    const diff = dragStart.current - event.clientX;

    if (diff > 50) {
      goTo(active + 1);
    } else if (diff < -50) {
      goTo(active - 1);
    }

    dragStart.current = null;
    setPaused(false);
  };

  const onTouchStart = (event) => {
    dragStart.current = event.touches[0].clientX;

    setPaused(true);
  };

  const onTouchEnd = (event) => {
    if (dragStart.current === null) {
      return;
    }

    const diff = dragStart.current - event.changedTouches[0].clientX;

    if (diff > 50) {
      goTo(active + 1);
    } else if (diff < -50) {
      goTo(active - 1);
    }

    dragStart.current = null;
    setPaused(false);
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

  const offset = active * (CARD_W + GAP);

  const dotActive = active % LEN;

  return (
    <section
      className="w-full py-10 overflow-hidden"
      aria-labelledby="testimonials-heading"
    >
      <style>{`
        .zx-testimonial-control:focus-visible {
          outline: 2px solid #6d28d9;
          outline-offset: 3px;
        }

        @media (prefers-reduced-motion: reduce) {
          .zx-testimonial-motion {
            transition: none !important;
            animation: none !important;
          }
        }
      `}</style>

      {/* =================================================
          Heading
      ================================================== */}

      <div className="text-center mb-3">
        <span
          className="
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
          Testimonials
        </h2>
      </div>

      {/* =================================================
          Slider
      ================================================== */}

      <div
        className="relative w-full"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setPaused(false);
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
          className="
            w-full
            overflow-hidden
            cursor-grab
            active:cursor-grabbing
            select-none
          "
          onMouseDown={onMouseDown}
          onMouseUp={onMouseUp}
          onMouseLeave={() => {
            if (dragStart.current !== null) {
              dragStart.current = null;
              setPaused(false);
            }
          }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div
            className="
              zx-testimonial-motion
              flex
              items-stretch
            "
            style={{
              gap: `${GAP}px`,
              transform: `translateX(calc(50vw - ${offset + CARD_W / 2}px))`,
              transition: animated
                ? "transform 0.55s cubic-bezier(0.22,1,0.36,1)"
                : "none",
              paddingBlock: "28px",
            }}
          >
            {testimonials.map((testimonial, index) => {
              const diff = index - active;

              const absDiff = Math.abs(diff);

              const isActive = index === active;

              return (
                <article
                  key={`${index}-${testimonial.body}`}
                  className="
                      zx-testimonial-motion
                      flex-shrink-0
                      rounded-3xl
                      p-7
                      flex
                      flex-col
                      cursor-pointer
                      relative
                      overflow-hidden
                    "
                  onClick={() => goTo(index)}
                  aria-hidden={absDiff > 2}
                  style={{
                    width: `${CARD_W}px`,
                    minHeight: "300px",

                    background: isActive
                      ? "linear-gradient(150deg, #6d28d9 0%, #7c3aed 55%, #8b5cf6 100%)"
                      : "#ffffff",

                    opacity: absDiff > 2 ? 0 : absDiff === 2 ? 0.5 : 1,

                    transform: `scale(${isActive ? 1.04 : 0.92})`,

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
                      {testimonial.body}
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
          onClick={() => goTo(active - 1)}
          aria-label="Previous testimonial"
          className="
            zx-testimonial-control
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
          onClick={() => goTo(active + 1)}
          aria-label="Next testimonial"
          className="
            zx-testimonial-control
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
        className="flex justify-center gap-2 mt-8"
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
              onClick={() => goTo(LEN + index)}
              className="
                zx-testimonial-control
                rounded-full
                transition-all
                duration-500
                ease-out
              "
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
