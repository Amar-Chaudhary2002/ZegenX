import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { articles } from "../../data/articles";
import ImageFit from "../ImageFit";

const BODY_PX = "16px";
const BTN_PX = "15px";
const VISIBLE_COUNT = 3;

// Width of the card images on screen
const RECENT_SIZES = "(min-width: 1024px) 17vw, calc(100vw - 40px)";
const GRID_SIZES =
  "(min-width: 1280px) 24vw, (min-width: 1024px) 31vw, (min-width: 640px) 47vw, calc(100vw - 40px)";

const INK = "#12224a";
const INK_MUTED = "#5c6a86";
const GOLD = "#e7b24c";

// Remembers "View more" while the browser tab is open, so going back
// from a blog post keeps the expanded list.
const EXPANDED_KEY = "zx-insights-expanded";

function readExpanded() {
  try {
    return sessionStorage.getItem(EXPANDED_KEY) === "true";
  } catch {
    return false; // storage blocked (private mode, etc.)
  }
}

function writeExpanded(value) {
  try {
    sessionStorage.setItem(EXPANDED_KEY, String(value));
  } catch {
    /* ignore */
  }
}

function ArticleCard({ article, index, isNew, horizontal = false }) {
  return (
    <Link
      to={`/insights/${article.slug}`}
      className={`
        ${horizontal && article.img ? "zx-card-h" : ""}
        group
        relative
        rounded-2xl
        border
        border-[#12224a]/10
        bg-white/60
        shadow-sm
        flex
        flex-col
        overflow-hidden
        backdrop-blur-sm
        transition-all
        duration-300
        ease-out
        hover:-translate-y-1
        hover:border-[#e7b24c]/50
        hover:bg-white/80
        hover:shadow-md
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-[#12224a]
        focus-visible:ring-offset-2
      `}
      style={
        isNew
          ? {
              animation: "zxFadeSlideIn 0.45s ease-out both",
              animationDelay: `${(index % 4) * 70}ms`,
            }
          : undefined
      }
    >
      {/* Article image: fixed 2:1 frame, object-contain so the full banner
          (including the text inside the image) is always visible. */}

      {article.img && (
        <div className="zx-card-media relative">
          <ImageFit
            src={article.img}
            alt={article.imgAlt ?? `Illustration for ${article.title}`}
            sizes={horizontal ? RECENT_SIZES : GRID_SIZES}
            className="zx-img-frame w-full"
            imgClassName="zx-card-img"
          />

          {/* Decorative arrow */}

          <span
            className="
              absolute
              right-3
              top-3
              flex
              h-8
              w-8
              items-center
              justify-center
              rounded-full
              bg-white/90
              backdrop-blur-sm
              shadow-sm
            "
            aria-hidden="true"
          >
            <ArrowUpRight
              size={18}
              strokeWidth={1.75}
              className="
                transition-transform
                duration-300
                ease-out
                group-hover:translate-x-0.5
                group-hover:-translate-y-0.5
              "
              style={{
                color: INK,
              }}
            />
          </span>
        </div>
      )}

      {/* Article content */}

      <div className="flex flex-1 flex-col p-5">
        {article.tag && <div
          className="
            flex
            items-center
            gap-2
            text-[11px]
            font-medium
            uppercase
            tracking-wider
          "
          style={{
            fontFamily: "var(--font-sans)",
            color: GOLD,
          }}
        >
          <span>{article.tag}</span>
        </div>}

        <h3
          className="
            font-bold
            text-lg
            md:text-xl
            mt-3
            mb-2
          "
          style={{
            fontFamily: "var(--font-sans)",
            color: INK,
          }}
        >
          {article.title}
        </h3>

        <p
          className="
            leading-relaxed
            line-clamp-2
          "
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
  const [expanded, setExpanded] = useState(readExpanded);

  // Only animate cards when the user actually clicks "View more",
  // not when the expanded list is restored after navigating back.
  const [animateNew, setAnimateNew] = useState(false);

  const toggleExpanded = () => {
    const next = !expanded;
    setExpanded(next);
    setAnimateNew(next);
    writeExpanded(next);
  };

  const [featured, ...rest] = articles;

  const hasMoreArticles = rest.length > VISIBLE_COUNT;

  return (
    <>
      <style>{`
        @keyframes zxFadeSlideIn {
          from {
            opacity: 0;
            transform: translateY(16px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Image frames: banners are 2:1, so the frame is 2:1 and nothing
           gets cropped. The tint matches the light-blue banner background,
           so any spare space (if a banner has a different ratio) blends in. */
        /* One consistent frame for every card. ImageFit shows the full
           image inside it and blurs the leftover space. */
        .zx-img-frame {
          aspect-ratio: 16 / 10;
        }

        .zx-card-img,
        .zx-featured-img {
          transition: transform 0.5s ease;
        }

        .group:hover .zx-card-img {
          transform: scale(1.03);
        }

        .zx-featured:hover .zx-featured-img {
          transform: scale(1.02);
        }

        /* On large screens the featured card stretches to match the
           height of the right-hand column. The image area grows with it
           and the image stays centred and fully visible. */
        @media (min-width: 1024px) {
          /* Featured image keeps a fixed shape and a max height, so it
             never balloons when the right column is tall. */
          .zx-featured-frame {
            aspect-ratio: 2 / 1;
            max-height: 440px;
          }

          .zx-featured-body {
            flex: 1 1 auto;
          }

          /* Right-hand recent cards: compact side-by-side layout */
          .zx-card-h {
            flex-direction: row !important;
          }

          .zx-card-h .zx-card-media {
            width: 42%;
            flex-shrink: 0;
          }

          .zx-card-h .zx-img-frame {
            aspect-ratio: auto;
            height: 100%;
            min-height: 170px;
          }
        }

        .zx-view-btn {
          transition:
            background-color 0.3s ease,
            color 0.3s ease,
            border-color 0.3s ease;
        }

        .zx-view-btn:hover {
          background: #e7b24c;
          color: #2A1E05;
          border-color: #e7b24c;
        }

        @media (prefers-reduced-motion: reduce) {
          .zx-card-img,
          .zx-featured-img {
            transition: none !important;
          }

          .group:hover .zx-card-img,
          .zx-featured:hover .zx-featured-img {
            transform: none !important;
          }

          .zx-view-btn,
          .zx-view-btn svg {
            transition: none !important;
          }
        }
      `}</style>

      <section
        className="
          w-full
          px-5
          sm:px-8
          md:px-14
          pt-[calc(var(--navbar-height)+2.75rem)]
          sm:pt-[calc(var(--navbar-height)+3.5rem)]
          pb-10
          sm:pb-12
          md:pb-14
        "
        style={{
          color: INK,
        }}
        aria-labelledby="insights-heading"
      >
        {/* =================================================
            SECTION HEADER
        ================================================== */}

        <div
          className="
            flex
            flex-col
            md:flex-row
            md:items-start
            md:justify-between
            gap-4
            mb-8
            sm:mb-10
          "
        >
          <div>
            <h2
              id="insights-heading"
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
              className="
                max-w-2xl
                mb-0
                md:mb-2
              "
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

        {/* =================================================
            FEATURED + RECENT ARTICLES
        ================================================== */}

        {featured && (
          <div
            className="
              grid
              grid-cols-1
              lg:grid-cols-5
              gap-4
            "
          >
            {/* Featured article: image on top (fully visible), text below.
                The banner already contains its own title, so no overlay. */}

            <Link
              to={`/insights/${featured.slug}`}
              className="
                zx-featured
                group
                relative
                rounded-2xl
                border
                border-[#12224a]/10
                bg-white/60
                flex
                flex-col
                overflow-hidden
                backdrop-blur-sm
                shadow-sm
                lg:col-span-3
                transition-all
                duration-300
                ease-out
                hover:-translate-y-1
                hover:border-[#e7b24c]/50
                hover:shadow-md
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-[#12224a]
                focus-visible:ring-offset-2
              "
            >
              <div className="zx-featured-wrap relative">
                <ImageFit
                  src={featured.img}
                  alt={featured.imgAlt || `Featured article: ${featured.title}`}
                  sizes="(min-width: 1024px) 56vw, calc(100vw - 40px)"
                  priority
                  className="zx-img-frame zx-featured-frame w-full"
                  imgClassName="zx-featured-img"
                />

                {/* Decorative arrow */}

                <span
                  className="
                    absolute
                    right-4
                    top-4
                    z-10
                    flex
                    h-9
                    w-9
                    items-center
                    justify-center
                    rounded-full
                    bg-white/90
                    backdrop-blur-sm
                    shadow-sm
                  "
                  aria-hidden="true"
                >
                  <ArrowUpRight
                    size={18}
                    strokeWidth={2}
                    className="
                      transition-transform
                      duration-300
                      ease-out
                      group-hover:translate-x-0.5
                      group-hover:-translate-y-0.5
                    "
                    style={{
                      color: INK,
                    }}
                  />
                </span>
              </div>

              {/* Featured content */}

              <div className="zx-featured-body p-5 sm:p-7">
                <div
                  className="
                    mb-3
                    flex
                    flex-wrap
                    items-center
                    gap-x-3
                    gap-y-2
                    text-xs
                    font-medium
                    uppercase
                    tracking-wider
                  "
                  style={{
                    fontFamily: "var(--font-sans)",
                  }}
                >
                  <span
                    className="
                      rounded-full
                      px-3
                      py-1
                    "
                    style={{
                      background: "rgba(231,178,76,0.9)",
                      color: "#2A1E05",
                    }}
                  >
                    {featured.tag}
                  </span>

                  <span style={{ color: INK_MUTED }}>{featured.date}</span>

                  <span
                    className="
                      h-1
                      w-1
                      rounded-full
                    "
                    style={{ background: "rgba(18,34,74,0.3)" }}
                    aria-hidden="true"
                  />

                  <span style={{ color: INK_MUTED }}>{featured.read} read</span>
                </div>

                <h3
                  className="mb-2"
                  style={{
                    fontFamily: '"Helvetica Neue", sans-serif',
                    fontWeight: 500,
                    fontSize: "clamp(20px, 3.2vw, 28px)",
                    lineHeight: "1.2",
                    color: INK,
                  }}
                >
                  {featured.title}
                </h3>

                <p
                  className="
                    max-w-xl
                    leading-relaxed
                    line-clamp-3
                  "
                  style={{
                    fontFamily: "var(--font-sans)",
                    color: INK_MUTED,
                    fontSize: BODY_PX,
                  }}
                >
                  {featured.excerpt}
                </p>
              </div>
            </Link>

            {/* Recent articles */}

            <div
              className="
                flex
                flex-col
                gap-4
                lg:col-span-2
              "
            >
              {rest.slice(0, VISIBLE_COUNT).map((article, index) => (
                <ArticleCard
                  key={article.slug}
                  article={article}
                  index={index}
                  isNew={false}
                  horizontal
                />
              ))}
            </div>
          </div>
        )}

        {/* =================================================
            EXPANDED ARTICLES
        ================================================== */}

        {expanded && hasMoreArticles && (
          <div
            id="additional-insights"
            className="
              grid
              grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-3
              xl:grid-cols-4
              gap-4
              mt-4
            "
          >
            {rest.slice(VISIBLE_COUNT).map((article, index) => (
              <ArticleCard
                key={article.slug}
                article={article}
                index={index}
                isNew={animateNew}
              />
            ))}
          </div>
        )}

        {/* =================================================
            VIEW MORE / LESS
        ================================================== */}

        {hasMoreArticles && (
          <div
            className="
              flex
              justify-center
              mt-10
            "
          >
            <button
              type="button"
              onClick={toggleExpanded}
              aria-expanded={expanded}
              aria-controls="additional-insights"
              className="
                zx-view-btn
                group
                flex
                items-center
                gap-2
                font-medium
                border
                rounded-full
                px-6
                py-2.5
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-[#12224a]
                focus-visible:ring-offset-2
              "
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
                aria-hidden="true"
                className={`
                  transition-transform
                  duration-300
                  ${expanded ? "rotate-180" : ""}
                `}
              />
            </button>
          </div>
        )}
      </section>
    </>
  );
}
