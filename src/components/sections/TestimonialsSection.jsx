// import { useRef, useState, useCallback } from "react";

// const base = [
//   {
//     name: "Tyson",
//     role: "Designer",
//     text: '"Affordable and reliable for small business"',
//     body: "At Zegenx, we are committed to pushing the boundaries.",
//     avatar: "https://i.pravatar.cc/40?img=12",
//   },
//   {
//     name: "Sarah",
//     role: "Developer",
//     text: '"Best agency we have worked with"',
//     body: "At Zegenx, we are committed to pushing the boundaries.",
//     avatar: "https://i.pravatar.cc/40?img=5",
//   },
//   {
//     name: "James",
//     role: "CEO",
//     text: '"Incredible results in just weeks"',
//     body: "At Zegenx, we are committed to pushing the boundaries.",
//     avatar: "https://i.pravatar.cc/40?img=8",
//   },
//   {
//     name: "Mia",
//     role: "Marketer",
//     text: '"Our brand identity transformed completely"',
//     body: "At Zegenx, we are committed to pushing the boundaries.",
//     avatar: "https://i.pravatar.cc/40?img=20",
//   },
//   {
//     name: "Alex",
//     role: "Founder",
//     text: '"Delivered beyond our expectations"',
//     body: "At Zegenx, we are committed to pushing the boundaries.",
//     avatar: "https://i.pravatar.cc/40?img=3",
//   },
// ];

// // Triple for infinite feel
// const testimonials = [...base, ...base, ...base];
// const LEN = base.length;
// const START = LEN; // start in middle set

// const Stars = ({ isActive }) => (
//   <div className="flex gap-1 mb-3">
//     {[...Array(5)].map((_, i) => (
//       <svg
//         key={i}
//         width="16"
//         height="16"
//         viewBox="0 0 20 20"
//         fill={isActive ? "#facc15" : "#f59e0b"}
//       >
//         <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//       </svg>
//     ))}
//   </div>
// );

// const CARD_W = 280;
// const GAP = 16;

// export default function TestimonialsSection() {
//   const [active, setActive] = useState(START + 2);
//   const [animated, setAnimated] = useState(true);
//   const dragStart = useRef(null);

//   const goTo = useCallback((i) => {
//     setAnimated(true);
//     setActive(i);

//     // Silent jump to middle set if near edges
//     setTimeout(() => {
//       setAnimated(false);
//       setActive((prev) => {
//         if (prev >= LEN * 2) return prev - LEN;
//         if (prev < LEN) return prev + LEN;
//         return prev;
//       });
//     }, 450);
//   }, []);

//   const onMouseDown = (e) => {
//     dragStart.current = e.clientX;
//   };
//   const onMouseUp = (e) => {
//     if (dragStart.current === null) return;
//     const diff = dragStart.current - e.clientX;
//     if (diff > 50) goTo(active + 1);
//     else if (diff < -50) goTo(active - 1);
//     dragStart.current = null;
//   };
//   const onTouchStart = (e) => {
//     dragStart.current = e.touches[0].clientX;
//   };
//   const onTouchEnd = (e) => {
//     if (dragStart.current === null) return;
//     const diff = dragStart.current - e.changedTouches[0].clientX;
//     if (diff > 50) goTo(active + 1);
//     else if (diff < -50) goTo(active - 1);
//     dragStart.current = null;
//   };

//   const offset = active * (CARD_W + GAP);
//   const dotActive = active % LEN;

//   return (
//     <section className="bg-white w-full py-40">
//       {/* Transforming Ideas */}
//       <div className="text-center px-6 mb-40">
//         <h2
//           className="text-black mb-3"
//           style={{
//             fontFamily: '"Helvetica Neue", sans-serif',
//             fontWeight: 400,
//             fontStyle: "normal",
//             fontSize: "clamp(28px, 4vw, 40px)",
//             lineHeight: "1",
//             letterSpacing: "0",
//           }}
//         >
//           Transforming Ideas Into Digital Impact
//         </h2>
//         <p
//           className="text-[#676767] text-sm text-center max-w-2xl mx-auto mb-10 px-2"
//           style={{ fontFamily: "var(--font-Helvetica Neue)" }}
//         >
//           At ZeGenX, we merge creativity, technology, and strategy to build
//           futuristic brand experiences that help businesses grow, stand out, and
//           scale in the modern digital world.
//         </p>
//       </div>

//       {/* Testimonials title */}
//       <div className="text-center mb-10">
//         <h2
//           className="text-black mb-3"
//           style={{
//             fontFamily: '"Helvetica Neue", sans-serif',
//             fontWeight: 400,
//             fontStyle: "normal",
//             fontSize: "clamp(28px, 4vw, 40px)",
//             lineHeight: "1",
//             letterSpacing: "0",
//           }}
//         >
//           Testimonials
//         </h2>
//       </div>

//       {/* Slider */}
//       <div
//         className="w-full overflow-hidden cursor-grab active:cursor-grabbing select-none"
//         onMouseDown={onMouseDown}
//         onMouseUp={onMouseUp}
//         onTouchStart={onTouchStart}
//         onTouchEnd={onTouchEnd}
//       >
//         <div
//           className="flex items-center"
//           style={{
//             gap: `${GAP}px`,
//             transform: `translateX(calc(50vw - ${offset + CARD_W / 2}px))`,
//             transition: animated
//               ? "transform 0.45s cubic-bezier(0.4,0,0.2,1)"
//               : "none",
//             paddingBlock: "24px",
//           }}
//         >
//           {testimonials.map((t, i) => {
//             const absDiff = Math.abs(i - active);
//             const isActive = i === active;

//             return (
//               <div
//                 key={i}
//                 onClick={() => goTo(i)}
//                 className="flex-shrink-0 rounded-2xl p-5 flex flex-col justify-between cursor-pointer"
//                 style={{
//                   width: `${CARD_W}px`,
//                   minHeight: "220px",
//                   background: isActive
//                     ? "linear-gradient(135deg, #6d28d9 0%, #7c3aed 100%)"
//                     : "#ede9fe",
//                   opacity: absDiff > 2 ? 0.2 : absDiff === 2 ? 0.6 : 1,
//                   transform: isActive ? "scale(1.05)" : "scale(0.95)",
//                   transition: "all 0.4s cubic-bezier(0.4,0,0.2,1)",
//                   boxShadow: isActive
//                     ? "0 8px 32px rgba(109,40,217,0.25)"
//                     : "none",
//                 }}
//               >
//                 <div>
//                   <Stars isActive={isActive} />
//                   <p
//                     className="font-semibold mb-2 text-sm"
//                     style={{
//                       fontFamily: "var(--font-sans)",
//                       color: isActive ? "#fff" : "#1a1a1a",
//                     }}
//                   >
//                     {t.text}
//                   </p>
//                   <p
//                     className="text-xs leading-relaxed"
//                     style={{
//                       fontFamily: "var(--font-sans)",
//                       color: isActive ? "rgba(255,255,255,0.8)" : "#6b7280",
//                     }}
//                   >
//                     {t.body}
//                   </p>
//                 </div>
//                 <div className="flex items-center gap-2 mt-4">
//                   <img
//                     src={t.avatar}
//                     alt={t.name}
//                     className="w-9 h-9 rounded-full object-cover"
//                   />
//                   <div>
//                     <p
//                       className="text-sm font-medium"
//                       style={{
//                         fontFamily: "var(--font-sans)",
//                         color: isActive ? "#fff" : "#1a1a1a",
//                       }}
//                     >
//                       {t.name}
//                     </p>
//                     <p
//                       className="text-xs"
//                       style={{
//                         fontFamily: "var(--font-sans)",
//                         color: isActive ? "rgba(255,255,255,0.7)" : "#9ca3af",
//                       }}
//                     >
//                       {t.role}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>

//       {/* Dots — based on base array position */}
//       <div className="flex justify-center gap-2 mt-6">
//         {base.map((_, i) => (
//           <button
//             key={i}
//             onClick={() => goTo(LEN + i)}
//             className="rounded-full transition-all duration-300"
//             style={{
//               width: dotActive === i ? "24px" : "8px",
//               height: "8px",
//               background: dotActive === i ? "#6d28d9" : "#d1d5db",
//             }}
//           />
//         ))}
//       </div>
//     </section>
//   );
// }

import { useRef, useState, useCallback, useEffect } from "react";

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
        style={{
          transition: "transform 0.3s ease",
          transitionDelay: `${i * 40}ms`,
        }}
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

const QuoteMark = ({ isActive }) => (
  <svg
    width="28"
    height="22"
    viewBox="0 0 32 24"
    fill="none"
    className="mb-2"
    style={{ opacity: isActive ? 0.35 : 0.15 }}
  >
    <path
      d="M13.6 0C6.4 3.2 2 9.2 2 15.6 2 20.4 5.2 24 9.6 24c4 0 7.2-3.2 7.2-7.2 0-3.6-2.4-6-5.6-6.4C12 6.4 14.8 3.6 18.4 2L13.6 0zm18 0c-7.2 3.2-11.6 9.2-11.6 15.6 0 4.8 3.2 8.4 7.6 8.4 4 0 7.2-3.2 7.2-7.2 0-3.6-2.4-6-5.6-6.4C30 6.4 32.8 3.6 36.4 2L31.6 0z"
      fill={isActive ? "#ffffff" : "#6d28d9"}
    />
  </svg>
);

const CARD_W = 280;
const GAP = 16;
const AUTOPLAY_MS = 4200;

export default function TestimonialsSection() {
  const [active, setActive] = useState(START + 2);
  const [animated, setAnimated] = useState(true);
  const [paused, setPaused] = useState(false);
  const dragStart = useRef(null);

  const goTo = useCallback((i) => {
    setAnimated(true);
    setActive(i);

    setTimeout(() => {
      setAnimated(false);
      setActive((prev) => {
        if (prev >= LEN * 2) return prev - LEN;
        if (prev < LEN) return prev + LEN;
        return prev;
      });
    }, 550);
  }, []);

  // Autoplay
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActive((prev) => {
        const next = prev + 1;
        goTo(next);
        return prev;
      });
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, goTo]);

  const onMouseDown = (e) => {
    dragStart.current = e.clientX;
    setPaused(true);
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
    setPaused(true);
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
    <section className="bg-white w-full py-40 overflow-hidden">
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
        className="relative w-full"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Edge fade masks */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-32 z-10 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-32 z-10 bg-gradient-to-l from-white to-transparent" />

        <div
          className="w-full overflow-hidden cursor-grab active:cursor-grabbing select-none"
          onMouseDown={onMouseDown}
          onMouseUp={onMouseUp}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          style={{ perspective: "1200px" }}
        >
          <div
            className="flex items-center"
            style={{
              gap: `${GAP}px`,
              transform: `translateX(calc(50vw - ${offset + CARD_W / 2}px))`,
              transition: animated
                ? "transform 0.55s cubic-bezier(0.22,1,0.36,1)"
                : "none",
              paddingBlock: "24px",
            }}
          >
            {testimonials.map((t, i) => {
              const diff = i - active;
              const absDiff = Math.abs(diff);
              const isActive = i === active;

              return (
                <div
                  key={i}
                  onClick={() => goTo(i)}
                  className="flex-shrink-0 rounded-2xl p-5 flex flex-col justify-between cursor-pointer relative overflow-hidden"
                  style={{
                    width: `${CARD_W}px`,
                    minHeight: "220px",
                    background: isActive
                      ? "linear-gradient(145deg, #6d28d9 0%, #8b5cf6 50%, #7c3aed 100%)"
                      : "linear-gradient(145deg, #f3f0ff 0%, #ede9fe 100%)",
                    opacity: absDiff > 2 ? 0 : absDiff === 2 ? 0.55 : 1,
                    transform: `scale(${isActive ? 1.06 : 1 - Math.min(absDiff, 2) * 0.06}) rotateY(${
                      diff * -6
                    }deg) translateZ(${isActive ? 0 : -absDiff * 20}px)`,
                    transformStyle: "preserve-3d",
                    transition:
                      "transform 0.55s cubic-bezier(0.22,1,0.36,1), opacity 0.55s ease, box-shadow 0.4s ease",
                    boxShadow: isActive
                      ? "0 20px 40px -12px rgba(109,40,217,0.4)"
                      : "0 4px 12px rgba(0,0,0,0.04)",
                    border: isActive
                      ? "1px solid rgba(255,255,255,0.15)"
                      : "1px solid rgba(109,40,217,0.06)",
                  }}
                >
                  {/* subtle shine sweep on active card */}
                  {isActive && (
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(115deg, transparent 20%, rgba(255,255,255,0.12) 35%, transparent 50%)",
                      }}
                    />
                  )}

                  <div className="relative">
                    <QuoteMark isActive={isActive} />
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

                  <div className="flex items-center gap-2 mt-4 relative">
                    <div
                      className="rounded-full p-[2px]"
                      style={{
                        background: isActive
                          ? "linear-gradient(135deg, #fff, rgba(255,255,255,0.4))"
                          : "transparent",
                      }}
                    >
                      <img
                        src={t.avatar}
                        alt={t.name}
                        className="w-9 h-9 rounded-full object-cover block"
                      />
                    </div>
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

        {/* Nav arrows */}
        <button
          onClick={() => goTo(active - 1)}
          aria-label="Previous testimonial"
          className="hidden sm:flex absolute left-4 md:left-10 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white shadow-md items-center justify-center text-[#6d28d9] hover:bg-[#6d28d9] hover:text-white hover:scale-110 active:scale-95 transition-all duration-300"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <button
          onClick={() => goTo(active + 1)}
          aria-label="Next testimonial"
          className="hidden sm:flex absolute right-4 md:right-10 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white shadow-md items-center justify-center text-[#6d28d9] hover:bg-[#6d28d9] hover:text-white hover:scale-110 active:scale-95 transition-all duration-300"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>

      {/* Dots — based on base array position */}
      <div className="flex justify-center gap-2 mt-6">
        {base.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(LEN + i)}
            aria-label={`Go to testimonial ${i + 1}`}
            className="rounded-full transition-all duration-500 ease-out"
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
