import { useRef, useState, useCallback } from "react";

const base = [
  {
    name: "Tyson",
    role: "Designer",
    text: '"Affordable and reliable for small business"',
    body: "At Zegenx, we are committed to pushing the boundaries.",
    avatar: "https://i.pravatar.cc/40?img=12",
  },
  {
    name: "Sarah",
    role: "Developer",
    text: '"Best agency we have worked with"',
    body: "At Zegenx, we are committed to pushing the boundaries.",
    avatar: "https://i.pravatar.cc/40?img=5",
  },
  {
    name: "James",
    role: "CEO",
    text: '"Incredible results in just weeks"',
    body: "At Zegenx, we are committed to pushing the boundaries.",
    avatar: "https://i.pravatar.cc/40?img=8",
  },
  {
    name: "Mia",
    role: "Marketer",
    text: '"Our brand identity transformed completely"',
    body: "At Zegenx, we are committed to pushing the boundaries.",
    avatar: "https://i.pravatar.cc/40?img=20",
  },
  {
    name: "Alex",
    role: "Founder",
    text: '"Delivered beyond our expectations"',
    body: "At Zegenx, we are committed to pushing the boundaries.",
    avatar: "https://i.pravatar.cc/40?img=3",
  },
];

// Triple for infinite feel
const testimonials = [...base, ...base, ...base];
const LEN = base.length;
const START = LEN; // start in middle set

const Stars = ({ isActive }) => (
  <div className="flex gap-1 mb-3">
    {[...Array(5)].map((_, i) => (
      <svg
        key={i}
        width="16"
        height="16"
        viewBox="0 0 20 20"
        fill={isActive ? "#facc15" : "#f59e0b"}
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

const CARD_W = 280;
const GAP = 16;

export default function TestimonialsSection() {
  const [active, setActive] = useState(START + 2);
  const [animated, setAnimated] = useState(true);
  const dragStart = useRef(null);

  const goTo = useCallback((i) => {
    setAnimated(true);
    setActive(i);

    // Silent jump to middle set if near edges
    setTimeout(() => {
      setAnimated(false);
      setActive((prev) => {
        if (prev >= LEN * 2) return prev - LEN;
        if (prev < LEN) return prev + LEN;
        return prev;
      });
    }, 450);
  }, []);

  const onMouseDown = (e) => {
    dragStart.current = e.clientX;
  };
  const onMouseUp = (e) => {
    if (dragStart.current === null) return;
    const diff = dragStart.current - e.clientX;
    if (diff > 50) goTo(active + 1);
    else if (diff < -50) goTo(active - 1);
    dragStart.current = null;
  };
  const onTouchStart = (e) => {
    dragStart.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (dragStart.current === null) return;
    const diff = dragStart.current - e.changedTouches[0].clientX;
    if (diff > 50) goTo(active + 1);
    else if (diff < -50) goTo(active - 1);
    dragStart.current = null;
  };

  const offset = active * (CARD_W + GAP);
  const dotActive = active % LEN;

  return (
    <section className="bg-white w-full py-40">
      {/* Transforming Ideas */}
      <div className="text-center px-6 mb-40">
        <h2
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
          Transforming Ideas Into Digital Impact
        </h2>
        <p
          className="text-[#676767] text-sm text-center max-w-2xl mx-auto mb-10 px-2"
          style={{ fontFamily: "var(--font-Helvetica Neue)" }}
        >
          At ZeGenX, we merge creativity, technology, and strategy to build
          futuristic brand experiences that help businesses grow, stand out, and
          scale in the modern digital world.
        </p>
      </div>

      {/* Testimonials title */}
      <div className="text-center mb-10">
        <h2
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

      {/* Slider */}
      <div
        className="w-full overflow-hidden cursor-grab active:cursor-grabbing select-none"
        onMouseDown={onMouseDown}
        onMouseUp={onMouseUp}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div
          className="flex items-center"
          style={{
            gap: `${GAP}px`,
            transform: `translateX(calc(50vw - ${offset + CARD_W / 2}px))`,
            transition: animated
              ? "transform 0.45s cubic-bezier(0.4,0,0.2,1)"
              : "none",
            paddingBlock: "24px",
          }}
        >
          {testimonials.map((t, i) => {
            const absDiff = Math.abs(i - active);
            const isActive = i === active;

            return (
              <div
                key={i}
                onClick={() => goTo(i)}
                className="flex-shrink-0 rounded-2xl p-5 flex flex-col justify-between cursor-pointer"
                style={{
                  width: `${CARD_W}px`,
                  minHeight: "220px",
                  background: isActive
                    ? "linear-gradient(135deg, #6d28d9 0%, #7c3aed 100%)"
                    : "#ede9fe",
                  opacity: absDiff > 2 ? 0.2 : absDiff === 2 ? 0.6 : 1,
                  transform: isActive ? "scale(1.05)" : "scale(0.95)",
                  transition: "all 0.4s cubic-bezier(0.4,0,0.2,1)",
                  boxShadow: isActive
                    ? "0 8px 32px rgba(109,40,217,0.25)"
                    : "none",
                }}
              >
                <div>
                  <Stars isActive={isActive} />
                  <p
                    className="font-semibold mb-2 text-sm"
                    style={{
                      fontFamily: "var(--font-sans)",
                      color: isActive ? "#fff" : "#1a1a1a",
                    }}
                  >
                    {t.text}
                  </p>
                  <p
                    className="text-xs leading-relaxed"
                    style={{
                      fontFamily: "var(--font-sans)",
                      color: isActive ? "rgba(255,255,255,0.8)" : "#6b7280",
                    }}
                  >
                    {t.body}
                  </p>
                </div>
                <div className="flex items-center gap-2 mt-4">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-9 h-9 rounded-full object-cover"
                  />
                  <div>
                    <p
                      className="text-sm font-medium"
                      style={{
                        fontFamily: "var(--font-sans)",
                        color: isActive ? "#fff" : "#1a1a1a",
                      }}
                    >
                      {t.name}
                    </p>
                    <p
                      className="text-xs"
                      style={{
                        fontFamily: "var(--font-sans)",
                        color: isActive ? "rgba(255,255,255,0.7)" : "#9ca3af",
                      }}
                    >
                      {t.role}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Dots — based on base array position */}
      <div className="flex justify-center gap-2 mt-6">
        {base.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(LEN + i)}
            className="rounded-full transition-all duration-300"
            style={{
              width: dotActive === i ? "24px" : "8px",
              height: "8px",
              background: dotActive === i ? "#6d28d9" : "#d1d5db",
            }}
          />
        ))}
      </div>
    </section>
  );
}
