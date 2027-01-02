import { Fragment, Suspense, use, useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Plus,
  Minus,
  Calendar,
  // Clock,
} from "lucide-react";

import { articles } from "../data/articles";
import { imageUrl } from "../utils/image";
import { linkifyBlocks } from "../utils/linkify";
import SEO from "../components/SEO";
import ImageFit from "../components/ImageFit";

const INK = "#12224a";
const INK_MUTED = "#5c6a86";
const GOLD = "#e7b24c";
const BODY_PX = "16px";

/* ---------------- FAQ Accordion ---------------- */

function FaqAccordion({ items = [] }) {
  const [openIndex, setOpenIndex] = useState(0);

  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  return (
    <div className="mt-14 sm:mt-16">
      <div className="mb-6">
        <span
          className="inline-block text-[11px] font-semibold uppercase tracking-wider mb-2"
          style={{
            fontFamily: "var(--font-sans)",
            color: GOLD,
          }}
        >
          FAQ
        </span>

        <h2
          className="font-bold"
          style={{
            fontFamily: '"Helvetica Neue", sans-serif',
            fontSize: "clamp(22px, 3.4vw, 30px)",
            color: INK,
          }}
        >
          Frequently Asked Questions
        </h2>
      </div>

      <div
        className="rounded-2xl overflow-hidden border border-[#12224a]/10"
        style={{
          background: "rgba(255,255,255,0.55)",
          backdropFilter: "blur(4px)",
        }}
      >
        {items.map((item, i) => {
          const isOpen = openIndex === i;
          const questionId = `faq-question-${i}`;
          const answerId = `faq-answer-${i}`;

          return (
            <div
              key={`${item.q || "faq"}-${i}`}
              className={
                i !== items.length - 1 ? "border-b border-[#12224a]/10" : ""
              }
            >
              <button
                type="button"
                id={questionId}
                onClick={() => setOpenIndex(isOpen ? -1 : i)}
                className="w-full flex items-center justify-between gap-4 text-left px-5 sm:px-7 py-5 sm:py-6 transition-colors duration-200 hover:bg-white/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e7b24c] focus-visible:ring-inset"
                aria-expanded={isOpen}
                aria-controls={answerId}
              >
                <span
                  className="font-semibold"
                  style={{
                    fontFamily: "var(--font-sans)",
                    color: INK,
                    fontSize: "clamp(15px, 2vw, 17px)",
                    lineHeight: 1.4,
                  }}
                >
                  {item.q}
                </span>

                <span
                  className="shrink-0 flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-300"
                  style={{
                    borderColor: isOpen ? GOLD : "rgba(18,34,74,0.2)",
                    background: isOpen ? GOLD : "transparent",
                  }}
                  aria-hidden="true"
                >
                  {isOpen ? (
                    <Minus
                      size={15}
                      strokeWidth={2.25}
                      style={{ color: "#2A1E05" }}
                    />
                  ) : (
                    <Plus size={15} strokeWidth={2.25} style={{ color: INK }} />
                  )}
                </span>
              </button>

              <div
                id={answerId}
                role="region"
                aria-labelledby={questionId}
                className="grid transition-all duration-300 ease-out motion-reduce:transition-none"
                style={{
                  gridTemplateRows: isOpen ? "1fr" : "0fr",
                  opacity: isOpen ? 1 : 0,
                }}
                hidden={!isOpen}
              >
                <div className="overflow-hidden">
                  <p
                    className="leading-relaxed px-5 sm:px-7 pb-5 sm:pb-6"
                    style={{
                      fontFamily: "var(--font-sans)",
                      color: INK_MUTED,
                      fontSize: BODY_PX,
                    }}
                  >
                    {item.a}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------- Rich text (service deep links) ---------------- */

function RichText({ parts, fallback }) {
  if (!parts) return fallback;

  return parts.map((part, i) =>
    typeof part === "string" ? (
      <Fragment key={i}>{part}</Fragment>
    ) : (
      <span key={i} className="relative group inline">
        <Link
          to={`/services/${part.service.slug}`}
          className="font-medium underline decoration-[#e7b24c] decoration-2 underline-offset-4 hover:bg-[#e7b24c]/15 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e7b24c]"
          style={{ color: INK }}
        >
          {part.text}
        </Link>

        {/* Wikipedia-style hover preview (desktop) */}
        <span
          role="tooltip"
          className="pointer-events-none absolute left-0 top-full z-20 mt-2 hidden w-64 rounded-xl border border-[#12224a]/10 bg-white p-4 text-sm leading-relaxed shadow-xl group-hover:block group-focus-within:block"
          style={{ color: INK_MUTED, fontFamily: "var(--font-sans)" }}
        >
          {part.service.description}
        </span>
      </span>
    ),
  );
}

/* ---------------- Content Blocks ---------------- */

function Block({ block }) {
  if (!block) {
    return null;
  }

  switch (block.type) {
    case "h2":
      return (
        <h2
          className="font-bold mt-12 mb-4 first:mt-0"
          style={{
            fontFamily: '"Helvetica Neue", sans-serif',
            fontSize: "clamp(21px, 3.2vw, 28px)",
            lineHeight: 1.25,
            color: INK,
          }}
        >
          {block.text}
        </h2>
      );

    case "h3":
      return (
        <h3
          className="font-semibold mt-7 mb-2.5"
          style={{
            fontFamily: '"Helvetica Neue", sans-serif',
            fontSize: "clamp(17px, 2.4vw, 20px)",
            color: INK,
          }}
        >
          {block.text}
        </h3>
      );

    case "p":
      return (
        <p
          className="leading-[1.75] mb-5"
          style={{
            fontFamily: "var(--font-sans)",
            color: INK_MUTED,
            fontSize: BODY_PX,
          }}
        >
          <RichText parts={block.parts} fallback={block.text} />
        </p>
      );

    case "ul":
      return (
        <ul className="mb-6 space-y-2.5">
          {Array.isArray(block.items) &&
            block.items.map((item, i) => (
              <li
                key={`${item}-${i}`}
                className="flex items-start gap-3 leading-relaxed"
                style={{
                  fontFamily: "var(--font-sans)",
                  color: INK_MUTED,
                  fontSize: BODY_PX,
                }}
              >
                <span
                  className="mt-2.5 h-1.5 w-1.5 rounded-full shrink-0"
                  style={{ background: GOLD }}
                  aria-hidden="true"
                />

                <span>
                  <RichText parts={block.itemParts?.[i]} fallback={item} />
                </span>
              </li>
            ))}
        </ul>
      );

    case "ol":
      return (
        <ol className="mb-6 space-y-3">
          {Array.isArray(block.items) &&
            block.items.map((item, i) => (
              <li
                key={`${item}-${i}`}
                className="flex items-start gap-3.5 leading-relaxed"
                style={{
                  fontFamily: "var(--font-sans)",
                  color: INK_MUTED,
                  fontSize: BODY_PX,
                }}
              >
                <span
                  className="shrink-0 flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold mt-0.5"
                  style={{
                    background: "rgba(231,178,76,0.15)",
                    color: INK,
                  }}
                  aria-hidden="true"
                >
                  {i + 1}
                </span>

                <span>
                  <RichText parts={block.itemParts?.[i]} fallback={item} />
                </span>
              </li>
            ))}
        </ol>
      );

    case "quote":
      return (
        <blockquote
          className="my-7 rounded-xl px-5 py-5 sm:px-7 sm:py-6 relative"
          style={{
            background: "rgba(231,178,76,0.10)",
            borderLeft: `3px solid ${GOLD}`,
          }}
        >
          <p
            className="leading-relaxed italic font-medium"
            style={{
              fontFamily: "var(--font-sans)",
              color: INK,
              fontSize: "17px",
            }}
          >
            <RichText parts={block.parts} fallback={block.text} />
          </p>
        </blockquote>
      );

    case "image":
      // Inline article image: shown in full (no crop) in a 16:10 frame.
      return (
        <figure className="my-9">
          <div className="rounded-2xl overflow-hidden border border-[#12224a]/10 shadow-sm">
            <ImageFit
              src={block.src}
              alt={block.alt || ""}
              sizes="(min-width: 860px) 768px, calc(100vw - 40px)"
              className="w-full aspect-16/10"
            />
          </div>

          {block.alt && (
            <figcaption
              className="text-xs mt-2.5 text-center"
              style={{
                fontFamily: "var(--font-sans)",
                color: INK_MUTED,
              }}
            >
              {block.alt}
            </figcaption>
          )}
        </figure>
      );

    case "faq":
      return <FaqAccordion items={block.items} />;

    case "cta":
      return (
        <div
          className="mt-14 rounded-2xl p-7 sm:p-10 text-center relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${INK} 0%, #1a2f5e 100%)`,
          }}
        >
          <div
            aria-hidden="true"
            className="absolute -right-10 -top-10 h-40 w-40 rounded-full"
            style={{
              background: "rgba(231,178,76,0.15)",
            }}
          />

          <h3
            className="font-bold mb-2.5 text-white relative"
            style={{
              fontFamily: '"Helvetica Neue", sans-serif',
              fontSize: "clamp(20px, 3vw, 27px)",
            }}
          >
            {block.heading}
          </h3>

          <p
            className="max-w-xl mx-auto mb-7 text-white/80 leading-relaxed relative"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: BODY_PX,
            }}
          >
            {block.text}
          </p>

          <Link
            to={block.buttonLink}
            className="inline-flex items-center gap-2 rounded-full px-6 py-2.5 font-medium relative transition-transform duration-200 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e7b24c] focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:scale-100"
            style={{
              background: GOLD,
              color: "#2A1E05",
              fontFamily: "var(--font-sans)",
              fontSize: "15px",
            }}
          >
            {block.buttonText}

            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      );

    default:
      return null;
  }
}

/* ---------------- Page ---------------- */

// Each article's text is its own file, loaded once when the article is opened.
const contentRequests = new Map();

function getContent({ slug, loadContent }) {
  if (!contentRequests.has(slug)) {
    contentRequests.set(
      slug,
      // Adds service deep links (first match per service) to the content.
      loadContent().then((module) => linkifyBlocks(module.default)),
    );
  }
  return contentRequests.get(slug);
}

function ArticleBody({ article }) {
  const blocks = use(getContent(article));

  return (
    <div>
      {blocks.map((block, i) => (
        <Block key={`${block.type || "block"}-${i}`} block={block} />
      ))}
    </div>
  );
}

export default function BlogPostPage() {
  const { slug } = useParams();

  const article = articles.find((a) => a.slug === slug);

  // Unknown blog URLs are redirected back to Insights.
  if (!article) {
    return <Navigate to="/insights" replace />;
  }

  // Start loading the text now, while the top of the page renders.
  if (article.loadContent) getContent(article);

  // An article is indexable only when it has actual content and
  // has not been explicitly marked `indexable: false`.
  const hasArticleContent = Boolean(article.loadContent);

  const isIndexable = article.indexable !== false && hasArticleContent;

  const shouldNoindex = !isIndexable;

  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 3);

  const canonicalPath = `/insights/${article.slug}`;

  const articleDescription =
    article.metaDescription || article.excerpt || article.title;

  // BlogPosting schema only for complete, indexable articles.
  const articleSchema = isIndexable
    ? {
        headline: article.title,

        description: articleDescription,

        image: imageUrl(article.img),

        ...(article.datePublished
          ? { datePublished: article.datePublished }
          : {}),

        ...(article.dateModified ? { dateModified: article.dateModified } : {}),

        authorName: article.author === null ? null : article.author || "ZeGenX Solutions",

        authorType: article.authorType || "Organization",

        ...(article.authorUrl ? { authorUrl: article.authorUrl } : {}),

        ...(article.category ? { articleSection: article.category } : {}),
      }
    : null;

  return (
    <article className="w-full" aria-labelledby="article-title">
      <SEO
        title={article.metaTitle || article.title}
        description={articleDescription}
        path={canonicalPath}
        noindex={shouldNoindex}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
          { name: article.title, path: canonicalPath },
        ]}
        articleSchema={articleSchema}
      />

      {/* ---- Hero ---- */}

      <div className="w-full px-5 sm:px-8 md:px-14 pt-[calc(var(--navbar-height)+2.75rem)] sm:pt-[calc(var(--navbar-height)+3.5rem)]">
        <div className="max-w-3xl mx-auto">
          <Link
            to="/insights"
            className="inline-flex items-center gap-2 text-sm font-medium mb-7 sm:mb-9 transition-colors duration-200 hover:opacity-70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e7b24c] focus-visible:ring-offset-2"
            style={{
              color: INK_MUTED,
              fontFamily: "var(--font-sans)",
            }}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to Insights
          </Link>

          <div
            className="flex flex-wrap items-center gap-3 text-xs font-medium uppercase tracking-wider mb-5"
            style={{
              fontFamily: "var(--font-sans)",
            }}
          >
            {article.tag && <span
              className="rounded-full px-3 py-1"
              style={{
                background: "rgba(231,178,76,0.9)",
                color: "#2A1E05",
              }}
            >
              {article.tag}
            </span>}

            {article.date && <span
              className="flex items-center gap-1.5"
              style={{ color: INK_MUTED }}
            >
              <Calendar size={13} aria-hidden="true" />

              <time dateTime={article.datePublished}>{article.date}</time>
            </span>}

            {/* Read-time (hidden for now)
            <span
              className="flex items-center gap-1.5"
              style={{ color: INK_MUTED }}
            >
              <Clock size={13} aria-hidden="true" />
              {article.read} read
            </span> */}
          </div>

          <h1
            id="article-title"
            className="font-bold mb-6"
            style={{
              fontFamily: '"Helvetica Neue", sans-serif',
              fontWeight: 400,
              fontSize: "clamp(28px, 5.5vw, 46px)",
              lineHeight: 1.15,
              letterSpacing: "-0.01em",
              color: INK,
            }}
          >
            {article.title}
          </h1>

          <p
            className="leading-relaxed mb-8"
            style={{
              fontFamily: "var(--font-sans)",
              color: INK_MUTED,
              fontSize: "18px",
            }}
          >
            {article.excerpt}
          </p>
        </div>
      </div>

      {/* ---- Hero image ----
          Full image is always visible (no crop). The frame is 16:10 on
          phones and 2:1 from tablet up so it never gets too tall. */}

      {article.img && (
        <div className="w-full px-5 sm:px-8 md:px-14 mb-10 sm:mb-14">
          <div className="max-w-4xl mx-auto">
            <div className="rounded-2xl overflow-hidden shadow-md border border-[#12224a]/10">
              <ImageFit
                src={article.img}
                alt={article.imgAlt ?? `Featured image for ${article.title}`}
                sizes="(min-width: 1010px) 896px, calc(100vw - 40px)"
                priority
                className="w-full aspect-16/10 sm:aspect-2/1"
              />
            </div>
          </div>
        </div>
      )}

      {/* ---- Body ---- */}

      <div className="w-full px-5 sm:px-8 md:px-14 pb-20 sm:pb-24">
        <div className="max-w-3xl mx-auto">
          {hasArticleContent ? (
            // The space keeps the footer off screen until the text is here.
            <Suspense fallback={<div className="min-h-screen" />}>
              <ArticleBody key={article.slug} article={article} />
            </Suspense>
          ) : (
            <div className="rounded-2xl border border-[#12224a]/10 bg-white/60 p-6 sm:p-8">
              <p
                className="leading-relaxed mb-4"
                style={{
                  fontFamily: "var(--font-sans)",
                  color: INK_MUTED,
                  fontSize: BODY_PX,
                }}
              >
                {article.excerpt}
              </p>

              <p
                className="leading-relaxed"
                style={{
                  fontFamily: "var(--font-sans)",
                  color: INK_MUTED,
                  fontSize: BODY_PX,
                }}
              >
                Full article coming soon.
              </p>
            </div>
          )}

          {/* ---- Related ---- */}

          {related.length > 0 && (
            <div className="mt-16 sm:mt-20 pt-10 border-t border-[#12224a]/10">
              <h2
                className="font-bold mb-6"
                style={{
                  fontFamily: '"Helvetica Neue", sans-serif',
                  fontSize: "24px",
                  color: INK,
                }}
              >
                More insights
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {related.map((a) => (
                  <Link
                    key={a.slug}
                    to={`/insights/${a.slug}`}
                    className="group rounded-xl overflow-hidden border border-[#12224a]/10 bg-white/60 transition-all duration-300 hover:-translate-y-1 hover:border-[#e7b24c]/50 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e7b24c] focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                  >
                    <ImageFit
                      src={a.img}
                      alt={a.imgAlt ?? `Featured image for ${a.title}`}
                      sizes="(min-width: 860px) 245px, (min-width: 640px) 31vw, calc(100vw - 40px)"
                      className="w-full aspect-16/10"
                      imgClassName="transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />

                    <div className="p-3.5">
                      <span
                        className="text-[10px] font-semibold uppercase tracking-wider"
                        style={{
                          fontFamily: "var(--font-sans)",
                          color: GOLD,
                        }}
                      >
                        {a.tag}
                      </span>

                      <p
                        className="text-sm font-semibold leading-snug mt-1"
                        style={{
                          fontFamily: "var(--font-sans)",
                          color: INK,
                        }}
                      >
                        {a.title}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Reduced-motion support for this page's interactive effects */}

      <style>{`
        @media (prefers-reduced-motion: reduce) {
          .motion-reduce\\:transition-none {
            transition: none !important;
          }

          .motion-reduce\\:hover\\:scale-100:hover {
            transform: none !important;
          }

          .motion-reduce\\:hover\\:translate-y-0:hover {
            transform: none !important;
          }
        }
      `}</style>
    </article>
  );
}
