import { Link } from "react-router-dom";

import casaImg from "../../assets/casaImg.webp";
import techImg from "../../assets/tech.webp";
import img1 from "../../assets/img-1.webp";
import img2 from "../../assets/img-2.webp";
import img3 from "../../assets/img-3.webp";

// Logos
import vnk from "../../assets/vnk.webp";
import flowrich from "../../assets/flowrich.webp";
import taviar from "../../assets/taviar.webp";
import qrchats from "../../assets/qrchats.webp";
import redeemfly from "../../assets/redeemfly.webp";

// Shared type scale — fixed size on every screen.
const BODY_PX = "16px";
const BTN_PX = "15px";

const logos = [
  {
    name: "VNK",
    logo: vnk,
  },
  {
    name: "FlowRich",
    logo: flowrich,
  },
  {
    name: "Taviar",
    logo: taviar,
  },
  {
    name: "QRChats",
    logo: qrchats,
  },
  {
    name: "RedeemFly",
    logo: redeemfly,
  },
];

const projectImages = [
  {
    src: img1,
    alt: "ZeGenX project showcase",
  },
  {
    src: img3,
    alt: "ZeGenX digital project showcase",
  },
  {
    src: img2,
    alt: "ZeGenX technology project showcase",
  },
];

export default function BrandSection() {
  return (
    <section
      className="w-full overflow-hidden"
      aria-labelledby="brand-section-title"
    >
      {/* -------------------------------------------------
          1. Collaboration heading
      -------------------------------------------------- */}
      <div className="px-4 sm:px-6 pt-12 sm:pt-16 pb-6 sm:pb-8">
        <h2
          id="brand-section-title"
          className="text-black mb-0 text-center"
          style={{
            fontFamily: '"Helvetica Neue", sans-serif',
            fontWeight: 400,
            fontStyle: "normal",
            fontSize: "clamp(24px, 6vw, 40px)",
            lineHeight: "1.1",
            letterSpacing: "0",
          }}
        >
          Collaborating with global industry leaders
        </h2>
      </div>

      {/* -------------------------------------------------
          2. Client / brand marquee

          The duplicated logo set creates a seamless loop.
          aria-hidden prevents duplicated animated content
          from being repeatedly announced by screen readers.
      -------------------------------------------------- */}
      <div
        className="relative w-full overflow-hidden border-y border-gray-200 py-4 sm:py-5"
        aria-label="Brands and businesses ZeGenX has collaborated with"
      >
        <div
          className="flex gap-10 sm:gap-14 md:gap-16 w-max"
          style={{
            animation: "marquee 20s linear infinite",
          }}
          aria-hidden="true"
        >
          {[...logos, ...logos, ...logos, ...logos].map((brand, index) => (
            <div
              key={`${brand.name}-${index}`}
              className="flex items-center gap-2.5 shrink-0"
            >
              <img
                src={brand.logo}
                alt=""
                width="40"
                height="36"
                loading="lazy"
                decoding="async"
                className="h-7 sm:h-8 md:h-9 w-auto max-w-10 object-contain shrink-0"
              />

              <span
                className="text-black font-medium whitespace-nowrap shrink-0"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: BODY_PX,
                }}
              >
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* -------------------------------------------------
          3. Brand growth headline + technology image
      -------------------------------------------------- */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-16 lg:px-20 py-12 sm:py-16 flex flex-col md:flex-row items-center gap-8 sm:gap-10">
        <div className="flex-1 w-full min-w-0">
          <h3
            className="text-[#23004F] leading-none text-center md:text-left"
            style={{
              fontFamily: "var(--font-garamond)",
              fontWeight: 500,
              fontSize: "clamp(38px, 7vw, 100px)",
              letterSpacing: "-0.03em",
              lineHeight: "1.2",
            }}
          >
            Building your brand&apos;s future
          </h3>
        </div>

        <div className="flex-1 w-full min-w-0">
          <img
            src={techImg}
            alt="Digital technology solutions supporting business growth"
            width="760"
            height="300"
            loading="lazy"
            decoding="async"
            className="w-full h-42.5 sm:h-57.5 md:h-75 object-cover rounded-sm"
          />
        </div>
      </div>

      {/* -------------------------------------------------
          4. Brand story + project imagery
      -------------------------------------------------- */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-16 lg:px-20 pb-16 sm:pb-20 flex flex-col md:flex-row items-stretch gap-8 sm:gap-10">
        {/* Left: supporting image */}
        <div className="flex-1 md:flex-[1.3] min-w-0">
          <img
            src={casaImg}
            alt="ZeGenX digital experience and business project"
            width="760"
            height="500"
            loading="lazy"
            decoding="async"
            className="w-full h-50 sm:h-65 md:h-full object-cover rounded-xs"
          />
        </div>

        {/* Center: company description + CTA */}
        <div className="flex-[1.2] min-w-0 flex flex-col justify-between gap-5 py-0">
          <p
            className="text-[#676767] max-w-2xl mb-0"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: BODY_PX,
              lineHeight: "1.7",
            }}
          >
            At ZeGenX, we transform ideas into impactful digital experiences
            through creative design, intelligent technology, and strategic
            solutions that help businesses grow, connect with customers, and
            stay ahead.
          </p>

          <Link
            to="/our-story"
            className="mt-auto bg-[#0a0a0a] text-white font-medium
                       px-5 py-2.5 rounded-full hover:bg-black/80
                       transition-colors duration-200 whitespace-nowrap
                       self-start inline-flex items-center justify-center"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: BTN_PX,
            }}
          >
            Know More About Us
          </Link>
        </div>

        {/* Right: project thumbnails */}
        <div className="flex-1 min-w-0 flex flex-col justify-end items-start md:items-end">
          <div
            className="flex flex-row gap-1 sm:gap-2 flex-nowrap"
            aria-label="Selected ZeGenX project examples"
          >
            {projectImages.map((image, index) => (
              <img
                key={`${image.alt}-${index}`}
                src={image.src}
                alt={image.alt}
                width="105"
                height="125"
                loading="lazy"
                decoding="async"
                className="w-16 h-19 xs:w-[80px] xs:h-[92px] sm:w-22.5 sm:h-25 md:w-26.25 md:h-31.25 object-cover rounded-xs shrink-0"
              />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }

          100% {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .brand-marquee {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}

// import { useRef } from "react";
// import { Link } from "react-router-dom";

// // Client logos (kept: these are your partner brands, not decorative images)
// import vnk from "../../assets/vnk.webp";
// import flowrich from "../../assets/flowrich.webp";
// import taviar from "../../assets/taviar.webp";
// import qrchats from "../../assets/qrchats.webp";
// import redeemfly from "../../assets/redeemfly.webp";

// // Shared type scale — fixed size on every screen.
// const BODY_PX = "16px";
// const BTN_PX = "15px";

// // Wider content area: less empty space at the left/right screen edges.
// const CONTAINER =
//   "w-full max-w-400 mx-auto px-4 sm:px-5 md:px-8 lg:px-10 xl:px-12";

// const logos = [
//   { name: "VNK", logo: vnk },
//   { name: "FlowRich", logo: flowrich },
//   { name: "Taviar", logo: taviar },
//   { name: "QRChats", logo: qrchats },
//   { name: "RedeemFly", logo: redeemfly },
// ];

// const icons = {
//   design: (
//     <path
//       d="M12 3l2.4 5.6L20 11l-5.6 2.4L12 19l-2.4-5.6L4 11l5.6-2.4L12 3z"
//       strokeLinejoin="round"
//     />
//   ),
//   tech: (
//     <path
//       d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//     />
//   ),
//   strategy: (
//     <>
//       <path d="M4 19V5M4 19h16" strokeLinecap="round" />
//       <path d="M8 15l4-4 3 3 5-6" strokeLinecap="round" strokeLinejoin="round" />
//     </>
//   ),
// };

// const pillars = [
//   {
//     no: "01",
//     title: "Creative Design",
//     text: "Clean, memorable brand and interface design.",
//     icon: icons.design,
//   },
//   {
//     no: "02",
//     title: "Smart Technology",
//     text: "Fast, secure and scalable web and apps.",
//     icon: icons.tech,
//   },
//   {
//     no: "03",
//     title: "Strategic Solutions",
//     text: "Clear plans that help your business grow.",
//     icon: icons.strategy,
//   },
// ];

// /* Floating chip around the mockup */
// function Chip({ children, icon, className, delay = "0s" }) {
//   return (
//     <div
//       className={`zg-chip absolute z-10 inline-flex items-center gap-2 rounded-full border border-white bg-white/90 px-3.5 py-2 text-[#23004F] font-medium shadow-lg ${className}`}
//       style={{
//         fontFamily: "var(--font-sans)",
//         fontSize: BTN_PX,
//         animationDelay: delay,
//       }}
//     >
//       <svg
//         width="16"
//         height="16"
//         viewBox="0 0 24 24"
//         fill="none"
//         stroke="#7c3aed"
//         strokeWidth="2"
//         aria-hidden="true"
//       >
//         {icon}
//       </svg>
//       {children}
//     </div>
//   );
// }

// /* Animated browser mockup — replaces the old photos (pure CSS/SVG, no image download) */
// function BrowserMockup() {
//   const wrapRef = useRef(null);

//   const onMove = (e) => {
//     if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
//     const el = wrapRef.current;
//     if (!el) return;
//     const r = el.getBoundingClientRect();
//     const x = (e.clientX - r.left) / r.width - 0.5;
//     const y = (e.clientY - r.top) / r.height - 0.5;
//     el.style.transform = `perspective(1000px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
//   };
//   const onLeave = () => {
//     if (wrapRef.current) wrapRef.current.style.transform = "";
//   };

//   return (
//     <div
//       className="relative mx-auto w-full max-w-160 px-2 sm:px-4 py-8"
//       onMouseMove={onMove}
//       onMouseLeave={onLeave}
//     >
//       {/* soft glow behind (gradient only — no heavy blur filter) */}
//       <div
//         className="pointer-events-none absolute inset-x-4 inset-y-4 rounded-full"
//         style={{
//           background:
//             "radial-gradient(circle, rgba(124,58,237,.22), rgba(124,58,237,0) 70%)",
//         }}
//         aria-hidden="true"
//       />

//       <div
//         ref={wrapRef}
//         className="zg-tilt relative"
//         role="img"
//         aria-label="Animated preview of a ZeGenX website with a growing chart"
//       >
//         <div className="overflow-hidden rounded-2xl border border-white/80 bg-white/70 shadow-[0_30px_80px_-30px_rgba(35,0,79,0.4)]">
//           {/* Window bar */}
//           <div className="flex items-center gap-2 border-b border-[#23004F]/10 px-4 py-3">
//             <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
//             <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
//             <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
//             <span
//               className="mx-auto rounded-full bg-white/80 px-4 py-1 text-[#676767]"
//               style={{ fontFamily: "var(--font-sans)", fontSize: "13px" }}
//             >
//               zegenx.com
//             </span>
//             <span className="w-10 sm:w-12" />
//           </div>

//           {/* Window body */}
//           <div className="grid grid-cols-[auto_1fr] gap-4 p-4 sm:p-5">
//             <div className="flex w-9 sm:w-12 flex-col gap-3">
//               <span className="zg-shimmer h-9 sm:h-12 rounded-xl" />
//               <span className="zg-shimmer h-3 rounded-full" />
//               <span className="zg-shimmer h-3 w-2/3 rounded-full" />
//               <span className="zg-shimmer h-3 rounded-full" />
//               <span className="zg-shimmer h-3 w-3/4 rounded-full" />
//             </div>

//             <div className="min-w-0">
//               <div className="mb-4 flex items-center justify-between gap-3">
//                 <span className="zg-shimmer h-4 w-1/2 rounded-full" />
//                 <span className="h-7 w-16 rounded-full bg-[#23004F]" />
//               </div>

//               {/* chart */}
//               <div className="rounded-xl bg-white/70 p-3 sm:p-4">
//                 <svg viewBox="0 0 300 120" className="block h-auto w-full" aria-hidden="true">
//                   <defs>
//                     <linearGradient id="zgArea" x1="0" y1="0" x2="0" y2="1">
//                       <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.28" />
//                       <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
//                     </linearGradient>
//                     <linearGradient id="zgLine" x1="0" y1="0" x2="1" y2="0">
//                       <stop offset="0%" stopColor="#23004F" />
//                       <stop offset="100%" stopColor="#7c3aed" />
//                     </linearGradient>
//                   </defs>
//                   {[30, 60, 90].map((y) => (
//                     <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="#23004F" strokeOpacity="0.08" />
//                   ))}
//                   <path
//                     className="zg-area"
//                     d="M0 95 C30 90 50 70 80 75 S130 45 160 50 S220 25 250 30 S285 12 296 9 L296 120 L0 120 Z"
//                     fill="url(#zgArea)"
//                   />
//                   <path
//                     className="zg-draw"
//                     pathLength="400"
//                     d="M0 95 C30 90 50 70 80 75 S130 45 160 50 S220 25 250 30 S285 12 296 9"
//                     fill="none"
//                     stroke="url(#zgLine)"
//                     strokeWidth="3"
//                     strokeLinecap="round"
//                   />
//                   <circle className="zg-dot" cx="296" cy="9" r="5" fill="#7c3aed" />
//                 </svg>
//               </div>

//               {/* mini bars */}
//               <div className="mt-4 grid grid-cols-3 gap-3">
//                 {[0, 0.4, 0.8].map((d, i) => (
//                   <div
//                     key={i}
//                     className="flex h-14 sm:h-16 items-end gap-1 rounded-xl bg-white/70 p-2"
//                   >
//                     {[55, 85, 40, 70].map((h, j) => (
//                       <span
//                         key={j}
//                         className="zg-bar w-full rounded-sm"
//                         style={{
//                           height: `${h}%`,
//                           background: "linear-gradient(to top, #23004F, #a78bfa)",
//                           animationDelay: `${d + j * 0.15}s`,
//                         }}
//                       />
//                     ))}
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <Chip className="top-2 left-0 sm:left-1" icon={icons.design}>
//         Design
//       </Chip>
//       <Chip className="top-[38%] right-0 sm:right-1" icon={icons.tech} delay="-2s">
//         Technology
//       </Chip>
//       <Chip className="bottom-3 left-2 sm:left-5" icon={icons.strategy} delay="-4s">
//         Growth
//       </Chip>
//     </div>
//   );
// }

// /* Card with cursor spotlight */
// function PillarCard({ item }) {
//   const onMove = (e) => {
//     const r = e.currentTarget.getBoundingClientRect();
//     e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
//     e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
//   };

//   return (
//     <article
//       onMouseMove={onMove}
//       className="zg-card group relative h-full overflow-hidden rounded-2xl border border-white/80 bg-white/65 p-5 sm:p-6"
//     >
//       <div className="relative z-10 flex h-full flex-col">
//         <div className="mb-6 flex items-center justify-between">
//           <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#23004F] text-white transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
//             <svg
//               width="22"
//               height="22"
//               viewBox="0 0 24 24"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="1.7"
//               aria-hidden="true"
//             >
//               {item.icon}
//             </svg>
//           </span>
//           <span
//             className="text-[#23004F]/40"
//             style={{ fontFamily: "var(--font-sans)", fontSize: BODY_PX }}
//           >
//             {item.no}
//           </span>
//         </div>

//         <h4
//           className="mb-1.5 text-[#23004F] font-medium"
//           style={{
//             fontFamily: "var(--font-sans)",
//             fontSize: "18px",
//             lineHeight: "1.3",
//           }}
//         >
//           {item.title}
//         </h4>
//         <p
//           className="mb-0 text-[#676767]"
//           style={{
//             fontFamily: "var(--font-sans)",
//             fontSize: BODY_PX,
//             lineHeight: "1.6",
//           }}
//         >
//           {item.text}
//         </p>

//         <span
//           className="zg-line mt-5 block h-0.5 w-full origin-left rounded-full"
//           style={{ background: "linear-gradient(90deg, #7c3aed, transparent)" }}
//         />
//       </div>
//     </article>
//   );
// }

// export default function BrandSection() {
//   return (
//     <section
//       className="w-full overflow-hidden"
//       aria-labelledby="brand-section-title"
//     >
//       {/* 1. Collaboration heading */}
//       <div className="px-4 sm:px-6 pt-12 sm:pt-16 pb-6 sm:pb-8">
//         <h2
//           id="brand-section-title"
//           className="text-black mb-0 text-center"
//           style={{
//             fontFamily: '"Helvetica Neue", sans-serif',
//             fontWeight: 400,
//             fontStyle: "normal",
//             fontSize: "clamp(24px, 6vw, 40px)",
//             lineHeight: "1.1",
//             letterSpacing: "0",
//           }}
//         >
//           Collaborating with global industry leaders
//         </h2>
//       </div>

//       {/* 2. Client / brand marquee
//           The duplicated logo set creates a seamless loop.
//           aria-hidden prevents duplicated animated content
//           from being repeatedly announced by screen readers.
//           Logos load eagerly (no lazy delay) since they are near the top. */}
//       <div
//         className="zg-marquee-wrap relative w-full overflow-hidden border-y border-gray-200 py-4 sm:py-5"
//         aria-label="Brands and businesses ZeGenX has collaborated with"
//       >
//         <div
//           className="zg-marquee flex gap-10 sm:gap-14 md:gap-16 w-max"
//           aria-hidden="true"
//         >
//           {[...logos, ...logos, ...logos, ...logos].map((brand, index) => (
//             <div
//               key={`${brand.name}-${index}`}
//               className="flex items-center gap-2.5 shrink-0"
//             >
//               <img
//                 src={brand.logo}
//                 alt=""
//                 width="40"
//                 height="36"
//                 decoding="async"
//                 className="h-7 sm:h-8 md:h-9 w-auto max-w-10 object-contain shrink-0"
//               />
//               <span
//                 className="text-black font-medium whitespace-nowrap shrink-0"
//                 style={{ fontFamily: "var(--font-sans)", fontSize: BODY_PX }}
//               >
//                 {brand.name}
//               </span>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* 3. Headline + animated mockup */}
//       <div
//         className={`${CONTAINER} py-10 sm:py-14 flex flex-col md:flex-row items-center gap-6 sm:gap-8 lg:gap-12`}
//       >
//         <div className="flex-1 w-full min-w-0">
//           <h3
//             className="text-[#23004F] leading-none text-center md:text-left"
//             style={{
//               fontFamily: "var(--font-garamond)",
//               fontWeight: 500,
//               fontSize: "clamp(38px, 7vw, 100px)",
//               letterSpacing: "-0.03em",
//               lineHeight: "1.2",
//             }}
//           >
//             Building your brand&apos;s{" "}
//             <span className="zg-gradient-text">future</span>
//           </h3>
//         </div>

//         <div className="flex-1 w-full min-w-0">
//           <BrowserMockup />
//         </div>
//       </div>

//       {/* 4. Story + pillars */}
//       <div
//         className={`${CONTAINER} pb-14 sm:pb-20 grid grid-cols-1 lg:grid-cols-[1fr_1.7fr] items-stretch gap-8 lg:gap-10`}
//       >
//         <div className="min-w-0 flex flex-col justify-between gap-6 text-center lg:text-left">
//           <p
//             className="text-[#676767] max-w-2xl mx-auto lg:mx-0 mb-0"
//             style={{
//               fontFamily: "var(--font-sans)",
//               fontSize: BODY_PX,
//               lineHeight: "1.7",
//             }}
//           >
//             At ZeGenX, we transform ideas into impactful digital experiences
//             through creative design, intelligent technology, and strategic
//             solutions that help businesses grow, connect with customers, and
//             stay ahead.
//           </p>

//           <div>
//             <Link
//               to="/our-story"
//               className="group bg-[#0a0a0a] text-white font-medium px-5 py-2.5 rounded-full
//                          hover:bg-[#23004F] transition-colors duration-300 whitespace-nowrap
//                          inline-flex items-center justify-center gap-2"
//               style={{ fontFamily: "var(--font-sans)", fontSize: BTN_PX }}
//             >
//               Know More About Us
//               <svg
//                 width="16"
//                 height="16"
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 className="transition-transform duration-300 group-hover:translate-x-1"
//                 aria-hidden="true"
//               >
//                 <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
//               </svg>
//             </Link>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//           {pillars.map((p) => (
//             <PillarCard key={p.no} item={p} />
//           ))}
//         </div>
//       </div>

//       <style>{`
//         /* Marquee */
//         .zg-marquee { animation: zg-marquee 20s linear infinite; }
//         .zg-marquee-wrap:hover .zg-marquee { animation-play-state: paused; }
//         .zg-marquee-wrap {
//           -webkit-mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent);
//                   mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent);
//         }
//         @keyframes zg-marquee {
//           from { transform: translateX(0); }
//           to   { transform: translateX(-50%); }
//         }

//         /* Headline accent word */
//         .zg-gradient-text {
//           background: linear-gradient(90deg, #23004F, #7c3aed, #a78bfa, #23004F);
//           background-size: 250% 100%;
//           -webkit-background-clip: text;
//                   background-clip: text;
//           -webkit-text-fill-color: transparent;
//                   color: transparent;
//           animation: zg-shine 6s ease-in-out infinite;
//         }
//         @keyframes zg-shine {
//           0%, 100% { background-position: 0% 50%; }
//           50%      { background-position: 100% 50%; }
//         }

//         /* Mockup */
//         .zg-tilt { transition: transform .25s ease-out; }
//         .zg-chip { animation: zg-bob 6s ease-in-out infinite; }
//         @keyframes zg-bob {
//           0%, 100% { transform: translateY(0); }
//           50%      { transform: translateY(-10px); }
//         }
//         .zg-shimmer {
//           display: block;
//           background: linear-gradient(90deg, rgba(35,0,79,.07) 25%, rgba(124,58,237,.18) 50%, rgba(35,0,79,.07) 75%);
//           background-size: 200% 100%;
//           animation: zg-shimmer 2.4s linear infinite;
//         }
//         @keyframes zg-shimmer { to { background-position: -200% 0; } }

//         .zg-draw { stroke-dasharray: 400; animation: zg-draw 5s ease-in-out infinite; }
//         @keyframes zg-draw {
//           0%       { stroke-dashoffset: 400; }
//           55%,100% { stroke-dashoffset: 0; }
//         }
//         .zg-area { animation: zg-area 5s ease-in-out infinite; }
//         @keyframes zg-area {
//           0%, 20%  { opacity: 0; }
//           60%,100% { opacity: 1; }
//         }
//         .zg-dot { transform-box: fill-box; transform-origin: center; animation: zg-dot 5s ease-in-out infinite; }
//         @keyframes zg-dot {
//           0%, 50%  { opacity: 0; transform: scale(.4); }
//           65%      { opacity: 1; transform: scale(1.4); }
//           80%,100% { opacity: 1; transform: scale(1); }
//         }
//         .zg-bar { transform-origin: bottom; animation: zg-bar 3.6s ease-in-out infinite; }
//         @keyframes zg-bar {
//           0%, 100% { transform: scaleY(.45); }
//           50%      { transform: scaleY(1); }
//         }

//         /* Cards with spotlight */
//         .zg-card {
//           --mx: 50%; --my: 50%;
//           transition: transform .3s ease, border-color .3s ease, box-shadow .3s ease;
//         }
//         .zg-card::before {
//           content: "";
//           position: absolute; inset: 0;
//           background: radial-gradient(300px circle at var(--mx) var(--my), rgba(124,58,237,.16), transparent 60%);
//           opacity: 0;
//           transition: opacity .3s ease;
//         }
//         .zg-card:hover {
//           transform: translateY(-6px);
//           border-color: rgba(124,58,237,.4);
//           box-shadow: 0 20px 40px -20px rgba(35,0,79,.3);
//         }
//         .zg-card:hover::before { opacity: 1; }
//         .zg-line { transform: scaleX(.25); transition: transform .4s ease; }
//         .zg-card:hover .zg-line { transform: scaleX(1); }

//         /* Accessibility: respect reduced motion */
//         @media (prefers-reduced-motion: reduce) {
//           .zg-marquee, .zg-gradient-text, .zg-chip, .zg-shimmer,
//           .zg-draw, .zg-area, .zg-dot, .zg-bar { animation: none !important; }
//           .zg-draw { stroke-dashoffset: 0; }
//           .zg-tilt, .zg-card, .zg-card:hover, .zg-line { transition: none; transform: none; }
//         }
//       `}</style>
//     </section>
//   );
// }
