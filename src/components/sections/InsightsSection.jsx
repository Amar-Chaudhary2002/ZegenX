// import { useState } from "react";
// import { ArrowUpRight, ChevronDown } from "lucide-react";

// // ── Article images (place these .webp files in ../../assets/) ──
// import buildingImg from "../../assets/Building.webp";
// import scalableProductImg from "../../assets/Scalable-Product.webp";
// import performanceMarketingImg from "../../assets/Performance-Marketing.webp";
// import brandingImg from "../../assets/Branding.webp";
// import cloudSolutionsImg from "../../assets/Cloud-Solutions.webp";
// import cybersecurityImg from "../../assets/cybersecurit.webp";

// // Shared type scale — fixed size on every screen. Font families untouched.
// const BODY_PX = "16px"; // subtitle + excerpts
// const BTN_PX = "15px"; // button

// const articles = [
//   {
//     slug: "building-smarter-businesses-with-applied-ai",
//     tag: "AI & Innovation",
//     date: "Jul 2026",
//     read: "6 min",
//     title: "Building Smarter Businesses with Applied AI",
//     excerpt:
//       "How we integrate emerging technology with data-driven strategy to keep clients ahead of the competition—not just automated, but genuinely smarter.",
//     img: buildingImg,
//     featured: true,
//   },
//   {
//     slug: "from-idea-to-scalable-product",
//     tag: "Development",
//     date: "Jul 2026",
//     read: "4 min",
//     title: "From Idea to Scalable Product",
//     excerpt:
//       "Our approach to custom software, web, and mobile—reliable, secure, and built to grow with your business.",
//     img: scalableProductImg,
//   },
//   {
//     slug: "performance-marketing-that-compounds",
//     tag: "Marketing",
//     date: "Jun 2026",
//     read: "5 min",
//     title: "Performance Marketing That Compounds",
//     excerpt:
//       "SEO, social, and paid working as one system to strengthen digital presence and generate qualified leads.",
//     img: performanceMarketingImg,
//   },
//   {
//     slug: "branding-for-the-digital-era",
//     tag: "Design",
//     date: "Jun 2026",
//     read: "3 min",
//     title: "Branding for the Digital Era",
//     excerpt:
//       "Turning ambition into identity—creative direction that helps businesses compete and connect.",
//     img: brandingImg,
//   },
//   {
//     slug: "cloud-solutions-that-scale-with-you",
//     tag: "Cloud",
//     date: "May 2026",
//     read: "5 min",
//     title: "Cloud Solutions That Scale With You",
//     excerpt:
//       "Flexible, secure cloud infrastructure that adapts to demand and keeps operations running smoothly.",
//     img: cloudSolutionsImg,
//   },
//   {
//     slug: "cybersecurity-as-a-foundation",
//     tag: "Security",
//     date: "May 2026",
//     read: "4 min",
//     title: "Cybersecurity as a Foundation",
//     excerpt:
//       "Protecting your digital assets with proactive strategies, not reactive fixes—security built in from day one.",
//     img: cybersecurityImg,
//   },
// ];

// const VISIBLE_COUNT = 3; // number of side-list articles shown before "View more"

// // ── Palette pulled straight from index.css tokens ──
// const INK = "#12224a"; // --ink  (deep navy, primary type)
// const INK_MUTED = "#5c6a86"; // muted navy for descriptions (readable on pale bg)
// const GOLD = "#e7b24c"; // --gold (accent)

// function ArticleCard({ article, index, isNew }) {
//   return (
//     <article
//       className="group relative rounded-2xl border border-[#12224a]/10 bg-white/60 shadow-sm
//                  flex flex-col overflow-hidden backdrop-blur-sm
//                  transition-all duration-300 ease-out
//                  hover:-translate-y-1 hover:border-[#e7b24c]/50 hover:bg-white/80 hover:shadow-md"
//       style={{
//         ...(isNew
//           ? {
//               animation: `zxFadeSlideIn 0.45s ease-out both`,
//               animationDelay: `${(index % 4) * 70}ms`,
//             }
//           : {}),
//       }}
//     >
//       {/* Image */}
//       <div className="relative h-36 sm:h-40 overflow-hidden">
//         <img
//           src={article.img}
//           alt={article.title}
//           loading="lazy"
//           className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
//         />
//         {/* Arrow badge on the image */}
//         <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/85 backdrop-blur-sm shadow-sm">
//           <ArrowUpRight
//             size={18}
//             strokeWidth={1.75}
//             className="transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
//             style={{ color: INK }}
//           />
//         </span>
//       </div>

//       {/* Body */}
//       <div className="flex flex-1 flex-col p-5">
//         <div
//           className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-wider"
//           style={{ fontFamily: "var(--font-sans)", color: GOLD }}
//         >
//           <span>{article.tag}</span>
//           <span
//             className="h-1 w-1 rounded-full"
//             style={{ background: "rgba(18,34,74,0.3)" }}
//           />
//           <span style={{ color: INK_MUTED }}>{article.read}</span>
//         </div>

//         <h3
//           className="font-bold text-lg md:text-xl mt-3 mb-2"
//           style={{ fontFamily: "var(--font-sans)", color: INK }}
//         >
//           {article.title}
//         </h3>
//         <p
//           className="leading-relaxed line-clamp-2"
//           style={{
//             fontFamily: "var(--font-sans)",
//             color: INK_MUTED,
//             fontSize: BODY_PX,
//           }}
//         >
//           {article.excerpt}
//         </p>
//       </div>
//     </article>
//   );
// }

// export default function InsightsSection() {
//   const [expanded, setExpanded] = useState(false);
//   const [featured, ...rest] = articles;

//   return (
//     <>
//       <style>{`
//         @keyframes zxFadeSlideIn {
//           from { opacity: 0; transform: translateY(16px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
//         .zx-featured .zx-featured-img { transition: transform 0.6s ease; }
//         .zx-featured:hover .zx-featured-img { transform: scale(1.05); }
//         .zx-view-btn {
//           transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;
//         }
//         .zx-view-btn:hover {
//           background: #e7b24c;
//           color: #2A1E05;
//           border-color: #e7b24c;
//         }
//         @media (prefers-reduced-motion: reduce) {
//           .zx-featured:hover { transform: none; }
//         }
//       `}</style>

//       <section
//         className="w-full px-5 sm:px-8 md:px-14 pt-28 sm:pt-32 md:pt-14 pb-10 sm:pb-12 md:pb-14"
//         style={{ color: INK }}
//       >
//         {/* Header */}
//         <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8 sm:mb-10">
//           <div>
//             <h2
//               className="mb-2"
//               style={{
//                 fontFamily: '"Helvetica Neue", sans-serif',
//                 fontWeight: 400,
//                 fontStyle: "normal",
//                 fontSize: "clamp(24px, 6vw, 40px)",
//                 lineHeight: "1.1",
//                 letterSpacing: "0",
//                 color: INK,
//               }}
//             >
//               Insights &amp; ideas
//             </h2>
//             <p
//               className="max-w-2xl mb-0 md:mb-2"
//               style={{
//                 fontFamily: "var(--font-sans)",
//                 color: INK_MUTED,
//                 fontSize: BODY_PX,
//               }}
//             >
//               Read our latest articles, design thoughts, AI updates, development
//               tips and digital marketing insights.
//             </p>
//           </div>
//         </div>

//         {/* Grid: featured + side list */}
//         <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
//           {/* Featured */}
//           <article
//             className="zx-featured group relative rounded-2xl border border-[#12224a]/10 bg-white/60
//                        flex flex-col justify-end overflow-hidden backdrop-blur-sm shadow-sm
//                        min-h-[300px] sm:min-h-[380px] lg:col-span-3
//                        transition-all duration-300 ease-out
//                        hover:-translate-y-1 hover:border-[#e7b24c]/50 hover:shadow-md"
//           >
//             {/* Full-bleed image */}
//             <img
//               src={featured.img}
//               alt={featured.title}
//               loading="lazy"
//               className="zx-featured-img absolute inset-0 h-full w-full object-cover"
//             />
//             {/* Readability gradient */}
//             <div
//               aria-hidden
//               className="pointer-events-none absolute inset-0"
//               style={{
//                 background:
//                   "linear-gradient(180deg, rgba(9,16,35,0) 30%, rgba(9,16,35,0.55) 65%, rgba(9,16,35,0.85) 100%)",
//               }}
//             />
//             {/* Arrow badge */}
//             <span className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/85 backdrop-blur-sm shadow-sm">
//               <ArrowUpRight
//                 size={18}
//                 strokeWidth={2}
//                 className="transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
//                 style={{ color: INK }}
//               />
//             </span>

//             {/* Content */}
//             <div className="relative z-10 p-6 sm:p-8">
//               <div
//                 className="mb-4 flex items-center gap-3 text-xs font-medium uppercase tracking-wider"
//                 style={{ fontFamily: "var(--font-sans)" }}
//               >
//                 <span
//                   className="rounded-full px-3 py-1"
//                   style={{
//                     background: "rgba(231,178,76,0.9)",
//                     color: "#2A1E05",
//                   }}
//                 >
//                   {featured.tag}
//                 </span>
//                 <span className="text-white/80">{featured.date}</span>
//                 <span className="h-1 w-1 rounded-full bg-white/50" />
//                 <span className="text-white/80">{featured.read} read</span>
//               </div>

//               <h3
//                 className="font-bold max-w-lg mb-3 text-white"
//                 style={{
//                   fontFamily: '"Helvetica Neue", sans-serif',
//                   fontWeight: 400,
//                   fontSize: "clamp(22px, 4vw, 34px)",
//                   lineHeight: "1.15",
//                 }}
//               >
//                 {featured.title}
//               </h3>

//               <p
//                 className="max-w-md leading-relaxed text-white/85"
//                 style={{ fontFamily: "var(--font-sans)", fontSize: BODY_PX }}
//               >
//                 {featured.excerpt}
//               </p>
//             </div>
//           </article>

//           {/* Side list — always the first 3 */}
//           <div className="flex flex-col gap-4 lg:col-span-2">
//             {rest.slice(0, VISIBLE_COUNT).map((a, i) => (
//               <ArticleCard key={a.slug} article={a} index={i} isNew={false} />
//             ))}
//           </div>
//         </div>

//         {/* Expanded rows */}
//         {expanded && rest.length > VISIBLE_COUNT && (
//           <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-4">
//             {rest.slice(VISIBLE_COUNT).map((a, i) => (
//               <ArticleCard key={a.slug} article={a} index={i} isNew={true} />
//             ))}
//           </div>
//         )}

//         {/* View more / less */}
//         {rest.length > VISIBLE_COUNT && (
//           <div className="flex justify-center mt-10">
//             <button
//               onClick={() => setExpanded((prev) => !prev)}
//               className="zx-view-btn group flex items-center gap-2 font-medium
//                          border rounded-full px-6 py-2.5"
//               style={{
//                 fontFamily: "var(--font-sans)",
//                 color: INK,
//                 borderColor: "rgba(18,34,74,0.2)",
//                 fontSize: BTN_PX,
//               }}
//             >
//               {expanded ? "View less" : "View more"}
//               <ChevronDown
//                 size={16}
//                 strokeWidth={1.5}
//                 className={`transition-transform duration-300 ${
//                   expanded ? "rotate-180" : ""
//                 }`}
//               />
//             </button>
//           </div>
//         )}
//       </section>
//     </>
//   );
// }

import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { articles } from "../../data/articles";

const BODY_PX = "16px";
const BTN_PX = "15px";
const VISIBLE_COUNT = 3;

const INK = "#12224a";
const INK_MUTED = "#5c6a86";
const GOLD = "#e7b24c";

function ArticleCard({ article, index, isNew }) {
  return (
    <Link
      to={`/insights/${article.slug}`}
      className="group relative rounded-2xl border border-[#12224a]/10 bg-white/60 shadow-sm
                 flex flex-col overflow-hidden backdrop-blur-sm
                 transition-all duration-300 ease-out
                 hover:-translate-y-1 hover:border-[#e7b24c]/50 hover:bg-white/80 hover:shadow-md"
      style={{
        ...(isNew
          ? {
              animation: `zxFadeSlideIn 0.45s ease-out both`,
              animationDelay: `${(index % 4) * 70}ms`,
            }
          : {}),
      }}
    >
      <div className="relative h-36 sm:h-40 overflow-hidden">
        <img
          src={article.img}
          alt={article.imgAlt || article.title}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/85 backdrop-blur-sm shadow-sm">
          <ArrowUpRight
            size={18}
            strokeWidth={1.75}
            className="transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            style={{ color: INK }}
          />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div
          className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-wider"
          style={{ fontFamily: "var(--font-sans)", color: GOLD }}
        >
          <span>{article.tag}</span>
          <span
            className="h-1 w-1 rounded-full"
            style={{ background: "rgba(18,34,74,0.3)" }}
          />
          <span style={{ color: INK_MUTED }}>{article.read}</span>
        </div>

        <h3
          className="font-bold text-lg md:text-xl mt-3 mb-2"
          style={{ fontFamily: "var(--font-sans)", color: INK }}
        >
          {article.title}
        </h3>
        <p
          className="leading-relaxed line-clamp-2"
          style={{
            fontFamily: "var(--font-sans)",
            color: INK_MUTED,
            fontSize: BODY_PX,
          }}
        >
          {article.excerpt}
        </p>
      </div>
    </Link>
  );
}

export default function InsightsSection() {
  const [expanded, setExpanded] = useState(false);
  const [featured, ...rest] = articles;

  return (
    <>
      <style>{`
        @keyframes zxFadeSlideIn {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .zx-featured .zx-featured-img { transition: transform 0.6s ease; }
        .zx-featured:hover .zx-featured-img { transform: scale(1.05); }
        .zx-view-btn {
          transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;
        }
        .zx-view-btn:hover {
          background: #e7b24c;
          color: #2A1E05;
          border-color: #e7b24c;
        }
        @media (prefers-reduced-motion: reduce) {
          .zx-featured:hover { transform: none; }
        }
      `}</style>

      <section
        className="w-full px-5 sm:px-8 md:px-14 pt-28 sm:pt-32 md:pt-14 pb-10 sm:pb-12 md:pb-14"
        style={{ color: INK }}
      >
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <h2
              className="mb-2"
              style={{
                fontFamily: '"Helvetica Neue", sans-serif',
                fontWeight: 400,
                fontStyle: "normal",
                fontSize: "clamp(24px, 6vw, 40px)",
                lineHeight: "1.1",
                letterSpacing: "0",
                color: INK,
              }}
            >
              Insights &amp; ideas
            </h2>
            <p
              className="max-w-2xl mb-0 md:mb-2"
              style={{
                fontFamily: "var(--font-sans)",
                color: INK_MUTED,
                fontSize: BODY_PX,
              }}
            >
              Read our latest articles, design thoughts, AI updates, development
              tips and digital marketing insights.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          <Link
            to={`/insights/${featured.slug}`}
            className="zx-featured group relative rounded-2xl border border-[#12224a]/10 bg-white/60
                       flex flex-col justify-end overflow-hidden backdrop-blur-sm shadow-sm
                       min-h-[300px] sm:min-h-[380px] lg:col-span-3
                       transition-all duration-300 ease-out
                       hover:-translate-y-1 hover:border-[#e7b24c]/50 hover:shadow-md"
          >
            <img
              src={featured.img}
              alt={featured.imgAlt || featured.title}
              loading="lazy"
              className="zx-featured-img absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(9,16,35,0) 30%, rgba(9,16,35,0.55) 65%, rgba(9,16,35,0.85) 100%)",
              }}
            />
            <span className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/85 backdrop-blur-sm shadow-sm">
              <ArrowUpRight
                size={18}
                strokeWidth={2}
                className="transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                style={{ color: INK }}
              />
            </span>

            <div className="relative z-10 p-6 sm:p-8">
              <div
                className="mb-4 flex items-center gap-3 text-xs font-medium uppercase tracking-wider"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                <span
                  className="rounded-full px-3 py-1"
                  style={{
                    background: "rgba(231,178,76,0.9)",
                    color: "#2A1E05",
                  }}
                >
                  {featured.tag}
                </span>
                <span className="text-white/80">{featured.date}</span>
                <span className="h-1 w-1 rounded-full bg-white/50" />
                <span className="text-white/80">{featured.read} read</span>
              </div>

              <h3
                className="font-bold max-w-lg mb-3 text-white"
                style={{
                  fontFamily: '"Helvetica Neue", sans-serif',
                  fontWeight: 400,
                  fontSize: "clamp(22px, 4vw, 34px)",
                  lineHeight: "1.15",
                }}
              >
                {featured.title}
              </h3>

              <p
                className="max-w-md leading-relaxed text-white/85"
                style={{ fontFamily: "var(--font-sans)", fontSize: BODY_PX }}
              >
                {featured.excerpt}
              </p>
            </div>
          </Link>

          <div className="flex flex-col gap-4 lg:col-span-2">
            {rest.slice(0, VISIBLE_COUNT).map((a, i) => (
              <ArticleCard key={a.slug} article={a} index={i} isNew={false} />
            ))}
          </div>
        </div>

        {expanded && rest.length > VISIBLE_COUNT && (
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-4">
            {rest.slice(VISIBLE_COUNT).map((a, i) => (
              <ArticleCard key={a.slug} article={a} index={i} isNew={true} />
            ))}
          </div>
        )}

        {rest.length > VISIBLE_COUNT && (
          <div className="flex justify-center mt-10">
            <button
              onClick={() => setExpanded((prev) => !prev)}
              className="zx-view-btn group flex items-center gap-2 font-medium border rounded-full px-6 py-2.5"
              style={{
                fontFamily: "var(--font-sans)",
                color: INK,
                borderColor: "rgba(18,34,74,0.2)",
                fontSize: BTN_PX,
              }}
            >
              {expanded ? "View less" : "View more"}
              <ChevronDown
                size={16}
                strokeWidth={1.5}
                className={`transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
              />
            </button>
          </div>
        )}
      </section>
    </>
  );
}
