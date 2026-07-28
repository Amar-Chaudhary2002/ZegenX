import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronDown } from "lucide-react";

const articles = [
  {
    slug: "building-smarter-businesses-with-applied-ai",
    tag: "AI & Innovation",
    date: "Jul 2026",
    read: "6 min",
    title: "Building Smarter Businesses with Applied AI",
    excerpt:
      "How we integrate emerging technology with data-driven strategy to keep clients ahead of the competition—not just automated, but genuinely smarter.",
    featured: true,
  },
  {
    slug: "from-idea-to-scalable-product",
    tag: "Development",
    date: "Jul 2026",
    read: "4 min",
    title: "From Idea to Scalable Product",
    excerpt:
      "Our approach to custom software, web, and mobile—reliable, secure, and built to grow with your business.",
  },
  {
    slug: "performance-marketing-that-compounds",
    tag: "Marketing",
    date: "Jun 2026",
    read: "5 min",
    title: "Performance Marketing That Compounds",
    excerpt:
      "SEO, social, and paid working as one system to strengthen digital presence and generate qualified leads.",
  },
  {
    slug: "branding-for-the-digital-era",
    tag: "Design",
    date: "Jun 2026",
    read: "3 min",
    title: "Branding for the Digital Era",
    excerpt:
      "Turning ambition into identity—creative direction that helps businesses compete and connect.",
  },
  {
    slug: "cloud-solutions-that-scale-with-you",
    tag: "Cloud",
    date: "May 2026",
    read: "5 min",
    title: "Cloud Solutions That Scale With You",
    excerpt:
      "Flexible, secure cloud infrastructure that adapts to demand and keeps operations running smoothly.",
  },
  {
    slug: "cybersecurity-as-a-foundation",
    tag: "Security",
    date: "May 2026",
    read: "4 min",
    title: "Cybersecurity as a Foundation",
    excerpt:
      "Protecting your digital assets with proactive strategies, not reactive fixes—security built in from day one.",
  },
];

const VISIBLE_COUNT = 3; // number of side-list articles shown before "View more"

// ── Palette pulled straight from index.css tokens ──
const INK = "#12224a"; // --ink  (deep navy, primary type)
const INK_MUTED = "#5c6a86"; // muted navy for descriptions (readable on pale bg)
const GOLD = "#e7b24c"; // --gold (accent)

function ArticleCard({ article, index, isNew }) {
  return (
    <Link
      to={`/insights/${article.slug}`}
      className="group relative rounded-2xl border border-[#12224a]/10 bg-white/60 p-6 shadow-sm
                 flex flex-col justify-between min-h-[230px] sm:min-h-[260px]
                 cursor-pointer overflow-hidden backdrop-blur-sm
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
      {/* Top row: tag meta + arrow */}
      <div className="flex items-start justify-between">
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

        <ArrowUpRight
          size={20}
          strokeWidth={1.75}
          className="shrink-0 transition-transform duration-300 ease-out
                     group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          style={{ color: INK }}
        />
      </div>

      {/* Text */}
      <div className="mt-6">
        <h3
          className="font-bold text-lg md:text-xl mb-2"
          style={{ fontFamily: "var(--font-sans)", color: INK }}
        >
          {article.title}
        </h3>
        <p
          className="text-sm leading-relaxed line-clamp-2"
          style={{ fontFamily: "var(--font-sans)", color: INK_MUTED }}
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
        .zx-featured .zx-featured-glow {
          opacity: 0;
          transition: opacity 0.5s ease;
        }
        .zx-featured:hover .zx-featured-glow { opacity: 1; }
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
        className="w-full px-5 sm:px-8 md:px-14 py-10 sm:py-12 md:py-14"
        style={{ color: INK }}
      >
        {/* Header — matches services heading system exactly */}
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
              className="text-sm max-w-2xl mb-0 md:mb-2"
              style={{ fontFamily: "var(--font-sans)", color: INK_MUTED }}
            >
              Read our latest articles, design thoughts, AI updates, development
              tips and digital marketing insights.
            </p>
          </div>
        </div>

        {/* Grid: featured + side list */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          {/* Featured */}
          <Link
            to={`/insights/${featured.slug}`}
            className="zx-featured group relative rounded-2xl border border-[#12224a]/10 bg-white/60 p-6 sm:p-8
                       flex flex-col justify-end overflow-hidden backdrop-blur-sm shadow-sm
                       min-h-[300px] sm:min-h-[360px] lg:col-span-3
                       cursor-pointer transition-all duration-300 ease-out
                       hover:-translate-y-1 hover:border-[#e7b24c]/50 hover:bg-white/80 hover:shadow-md"
          >
            <div
              aria-hidden
              className="zx-featured-glow pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(120% 90% at 100% 0%, rgba(231,178,76,0.28), transparent 60%)",
              }}
            />
            <div className="relative">
              <div
                className="mb-4 flex items-center gap-3 text-xs font-medium uppercase tracking-wider"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                <span
                  className="rounded-full px-3 py-1"
                  style={{
                    background: "rgba(231,178,76,0.18)",
                    color: "#8a6414",
                  }}
                >
                  {featured.tag}
                </span>
                <span style={{ color: INK_MUTED }}>{featured.date}</span>
                <span
                  className="h-1 w-1 rounded-full"
                  style={{ background: "rgba(18,34,74,0.3)" }}
                />
                <span style={{ color: INK_MUTED }}>{featured.read} read</span>
              </div>

              <h3
                className="font-bold max-w-lg mb-3"
                style={{
                  fontFamily: '"Helvetica Neue", sans-serif',
                  fontWeight: 400,
                  fontSize: "clamp(22px, 4vw, 34px)",
                  lineHeight: "1.15",
                  color: INK,
                }}
              >
                {featured.title}
              </h3>

              <p
                className="max-w-md text-sm sm:text-base leading-relaxed"
                style={{ fontFamily: "var(--font-sans)", color: INK_MUTED }}
              >
                {featured.excerpt}
              </p>

              <div
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold"
                style={{ fontFamily: "var(--font-sans)", color: "#8a6414" }}
              >
                Read article
                <ArrowUpRight
                  size={17}
                  strokeWidth={2}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </div>
            </div>
          </Link>

          {/* Side list — always the first 3 */}
          <div className="flex flex-col gap-4 lg:col-span-2">
            {rest.slice(0, VISIBLE_COUNT).map((a, i) => (
              <ArticleCard key={a.slug} article={a} index={i} isNew={false} />
            ))}
          </div>
        </div>

        {/* Expanded rows — full-width responsive grid matching the services grid */}
        {expanded && rest.length > VISIBLE_COUNT && (
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-4">
            {rest.slice(VISIBLE_COUNT).map((a, i) => (
              <ArticleCard key={a.slug} article={a} index={i} isNew={true} />
            ))}
          </div>
        )}

        {/* View more / less — matches services button, gold hover */}
        {rest.length > VISIBLE_COUNT && (
          <div className="flex justify-center mt-10">
            <button
              onClick={() => setExpanded((prev) => !prev)}
              className="zx-view-btn group flex items-center gap-2 text-sm font-medium
                         border rounded-full px-6 py-2.5"
              style={{
                fontFamily: "var(--font-sans)",
                color: INK,
                borderColor: "rgba(18,34,74,0.2)",
              }}
            >
              {expanded ? "View less" : "View more"}
              <ChevronDown
                size={16}
                strokeWidth={1.5}
                className={`transition-transform duration-300 ${
                  expanded ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>
        )}
      </section>
    </>
  );
}
