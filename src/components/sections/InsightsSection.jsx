// import { useState } from "react";
// import { Link } from "react-router-dom";
// import { ArrowUpRight, ChevronDown } from "lucide-react";
// import { articles } from "../../data/articles";

// const BODY_PX = "16px";
// const BTN_PX = "15px";
// const VISIBLE_COUNT = 4;

// const INK = "#12224a";
// const INK_MUTED = "#5c6a86";
// const GOLD = "#e7b24c";

// // Category palette — one accent per content type. Gold stays reserved as the
// // single interactive/action color (buttons, links, hover states); these
// // colors only ever label *what kind* of post this is.
// const TEAL = "#2f6f62"; // Development / Web Development
// const PLUM = "#6b4a7c"; // Design
// const STEEL = "#3d6b8a"; // Cloud
// const BRICK = "#a15239"; // Security
// const INDIGO = "#4a4a8a"; // AI & Innovation

// const TAG_COLORS = {
//   SEO: GOLD,
//   "Web Development": TEAL,
//   Development: TEAL,
//   Design: PLUM,
//   Cloud: STEEL,
//   Security: BRICK,
//   "AI & Innovation": INDIGO,
// };

// function tagColor(tag) {
//   return TAG_COLORS[tag] || GOLD;
// }

// function hexToRgba(hex, alpha) {
//   const h = hex.replace("#", "");
//   const r = parseInt(h.substring(0, 2), 16);
//   const g = parseInt(h.substring(2, 4), 16);
//   const b = parseInt(h.substring(4, 6), 16);
//   return `rgba(${r}, ${g}, ${b}, ${alpha})`;
// }

// function DateBlock({ date }) {
//   const [month, year] = date.split(" ");
//   return (
//     <div
//       className="flex-shrink-0 w-14 sm:w-16 pr-4 sm:pr-5 mr-4 sm:mr-5 border-r"
//       style={{ borderColor: "rgba(18,34,74,0.10)" }}
//     >
//       <div
//         className="font-semibold"
//         style={{ fontFamily: "var(--font-sans)", color: GOLD, fontSize: "13px" }}
//       >
//         {month}
//       </div>
//       <div
//         style={{ fontFamily: "var(--font-sans)", color: INK_MUTED, fontSize: "13px" }}
//       >
//         {year}
//       </div>
//     </div>
//   );
// }

// function IndexRow({ article, index, isNew }) {
//   const accent = tagColor(article.tag);
//   return (
//     <Link
//       to={`/insights/${article.slug}`}
//       className="group flex items-center py-5 sm:py-6 pl-4 sm:pl-5 pr-1 -ml-px border-l-[3px] transition-colors duration-200 hover:bg-[#12224a]/[0.025]"
//       style={{
//         borderColor: "transparent",
//         ...(isNew
//           ? { animation: "zxRowIn 0.4s ease-out both", animationDelay: `${(index % 6) * 60}ms` }
//           : {}),
//       }}
//       onMouseEnter={(e) => (e.currentTarget.style.borderColor = accent)}
//       onMouseLeave={(e) => (e.currentTarget.style.borderColor = "transparent")}
//     >
//       <DateBlock date={article.date} />

//       <div className="min-w-0 flex-1 pr-4 sm:pr-6">
//         <span
//           className="inline-block rounded-full px-2.5 py-0.5 mb-1.5 font-semibold"
//           style={{
//             fontFamily: "var(--font-sans)",
//             color: accent,
//             background: hexToRgba(accent, 0.12),
//             fontSize: "11px",
//           }}
//         >
//           {article.tag}
//         </span>
//         <h3
//           className="block font-semibold truncate sm:whitespace-normal sm:line-clamp-1"
//           style={{ fontFamily: "var(--font-sans)", color: INK, fontSize: "clamp(15px, 2.2vw, 18px)" }}
//         >
//           {article.title}
//         </h3>
//         <p
//           className="hidden md:block mt-1 leading-relaxed line-clamp-1"
//           style={{ fontFamily: "var(--font-sans)", color: INK_MUTED, fontSize: "14px" }}
//         >
//           {article.excerpt}
//         </p>
//       </div>

//       <div
//         className="hidden sm:block flex-shrink-0 h-14 w-14 rounded-lg overflow-hidden border-2"
//         style={{ borderColor: hexToRgba(accent, 0.25) }}
//       >
//         <img
//           src={article.img}
//           alt={article.imgAlt || article.title}
//           loading="lazy"
//           className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
//         />
//       </div>

//       <div
//         className="flex-shrink-0 flex items-center gap-2 pl-4 sm:pl-6"
//         style={{ fontFamily: "var(--font-sans)", color: INK_MUTED, fontSize: "13px" }}
//       >
//         <span className="hidden sm:inline">{article.read}</span>
//         <ArrowUpRight
//           size={17}
//           strokeWidth={1.75}
//           className="transition-all duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
//           style={{ color: INK }}
//         />
//       </div>
//     </Link>
//   );
// }

// export default function InsightsSection() {
//   const [expanded, setExpanded] = useState(false);
//   const [featured, ...rest] = articles;
//   const featuredAccent = tagColor(featured.tag);

//   return (
//     <>
//       <style>{`
//         @keyframes zxRowIn {
//           from { opacity: 0; transform: translateY(10px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
//         .zx-featured .zx-featured-img { transition: transform 0.7s ease; }
//         .zx-featured:hover .zx-featured-img { transform: scale(1.04); }
//         .zx-featured .zx-read-link { transition: gap 0.25s ease; }
//         .zx-featured:hover .zx-read-link { gap: 10px; }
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
//         <div className="mb-8 sm:mb-10">
//           <div
//             className="h-[3px] w-12 rounded-full mb-4"
//             style={{ background: GOLD }}
//           />
//           <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
//             <h2
//               style={{
//                 fontFamily: '"Helvetica Neue", sans-serif',
//                 fontWeight: 400,
//                 fontSize: "clamp(24px, 6vw, 40px)",
//                 lineHeight: "1.1",
//                 color: INK,
//               }}
//             >
//               Insights &amp; ideas
//             </h2>
//             <p
//               className="max-w-md"
//               style={{ fontFamily: "var(--font-sans)", color: INK_MUTED, fontSize: BODY_PX }}
//             >
//               Read our latest articles, design thoughts, AI updates, development
//               tips and digital marketing insights.
//             </p>
//           </div>
//         </div>

//         {/* ---- Featured story ---- */}
//         <Link
//           to={`/insights/${featured.slug}`}
//           className="zx-featured group relative block rounded-2xl overflow-hidden shadow-sm
//                      min-h-[340px] sm:min-h-[440px] md:min-h-[500px]
//                      transition-shadow duration-300 hover:shadow-lg"
//         >
//           <img
//             src={featured.img}
//             alt={featured.imgAlt || featured.title}
//             loading="lazy"
//             className="zx-featured-img absolute inset-0 h-full w-full object-cover"
//           />
//           <div
//             aria-hidden
//             className="pointer-events-none absolute inset-0"
//             style={{
//               background: `linear-gradient(165deg, ${hexToRgba(featuredAccent, 0.38)} 0%, rgba(9,16,35,0.15) 32%, rgba(9,16,35,0.65) 65%, rgba(9,16,35,0.94) 100%)`,
//             }}
//           />

//           <div className="relative z-10 h-full flex flex-col justify-end p-6 sm:p-10 md:p-12">
//             <div
//               className="mb-4 flex items-center gap-3"
//               style={{ fontFamily: "var(--font-sans)", fontSize: "13px" }}
//             >
//               <span
//                 className="rounded-full px-3 py-1 font-semibold text-white"
//                 style={{ background: featuredAccent }}
//               >
//                 {featured.tag}
//               </span>
//               <span className="text-white/75">{featured.date}</span>
//               <span className="h-1 w-1 rounded-full bg-white/40" />
//               <span className="text-white/75">{featured.read} read</span>
//             </div>

//             <h3
//               className="font-bold max-w-2xl mb-3 text-white"
//               style={{
//                 fontFamily: '"Helvetica Neue", sans-serif',
//                 fontWeight: 400,
//                 fontSize: "clamp(24px, 4.6vw, 38px)",
//                 lineHeight: "1.15",
//               }}
//             >
//               {featured.title}
//             </h3>

//             <p
//               className="max-w-lg leading-relaxed mb-6 text-white/85"
//               style={{ fontFamily: "var(--font-sans)", fontSize: "16px" }}
//             >
//               {featured.excerpt}
//             </p>

//             <span
//               className="zx-read-link inline-flex items-center gap-2 font-medium"
//               style={{ fontFamily: "var(--font-sans)", color: GOLD, fontSize: BTN_PX }}
//             >
//               Read the story
//               <ArrowUpRight size={16} />
//             </span>
//           </div>
//         </Link>

//         {/* ---- Editorial index list ---- */}
//         <div
//           className="mt-8 sm:mt-10 rounded-2xl border"
//           style={{ borderColor: "rgba(18,34,74,0.10)" }}
//         >
//           <div className="px-4 sm:px-6">
//             {rest.slice(0, VISIBLE_COUNT).map((a, i) => (
//               <div key={a.slug} className="border-b last:border-b-0" style={{ borderColor: "rgba(18,34,74,0.08)" }}>
//                 <IndexRow article={a} index={i} isNew={false} />
//               </div>
//             ))}
//             {expanded &&
//               rest.slice(VISIBLE_COUNT).map((a, i) => (
//                 <div key={a.slug} className="border-b last:border-b-0" style={{ borderColor: "rgba(18,34,74,0.08)" }}>
//                   <IndexRow article={a} index={i} isNew={true} />
//                 </div>
//               ))}
//           </div>
//         </div>

//         {rest.length > VISIBLE_COUNT && (
//           <div className="flex justify-center mt-8 sm:mt-10">
//             <button
//               onClick={() => setExpanded((prev) => !prev)}
//               className="zx-view-btn group flex items-center gap-2 font-medium border rounded-full px-6 py-2.5"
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
//                 className={`transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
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
