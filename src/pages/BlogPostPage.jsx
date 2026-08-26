import { useEffect } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { articles } from "../data/articles";

const INK = "#12224a";
const INK_MUTED = "#5c6a86";
const GOLD = "#e7b24c";
const BODY_PX = "16px";

function Block({ block }) {
  switch (block.type) {
    case "h2":
      return (
        <h2
          className="font-bold mt-10 mb-4 first:mt-0"
          style={{
            fontFamily: '"Helvetica Neue", sans-serif',
            fontSize: "clamp(20px, 3.2vw, 28px)",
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
          className="font-semibold mt-6 mb-2"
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
          className="leading-relaxed mb-5"
          style={{
            fontFamily: "var(--font-sans)",
            color: INK_MUTED,
            fontSize: BODY_PX,
          }}
        >
          {block.text}
        </p>
      );
    case "ul":
      return (
        <ul className="mb-5 pl-5 space-y-2" style={{ listStyleType: "disc" }}>
          {block.items.map((item, i) => (
            <li
              key={i}
              className="leading-relaxed"
              style={{
                fontFamily: "var(--font-sans)",
                color: INK_MUTED,
                fontSize: BODY_PX,
              }}
            >
              {item}
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol
          className="mb-5 pl-5 space-y-2"
          style={{ listStyleType: "decimal" }}
        >
          {block.items.map((item, i) => (
            <li
              key={i}
              className="leading-relaxed"
              style={{
                fontFamily: "var(--font-sans)",
                color: INK_MUTED,
                fontSize: BODY_PX,
              }}
            >
              {item}
            </li>
          ))}
        </ol>
      );
    case "quote":
      return (
        <blockquote
          className="my-6 rounded-xl px-5 py-4 sm:px-6 sm:py-5"
          style={{
            background: "rgba(231,178,76,0.10)",
            borderLeft: `3px solid ${GOLD}`,
          }}
        >
          <p
            className="leading-relaxed italic"
            style={{
              fontFamily: "var(--font-sans)",
              color: INK,
              fontSize: BODY_PX,
            }}
          >
            {block.text}
          </p>
        </blockquote>
      );
    case "image":
      return (
        <div className="my-8 rounded-2xl overflow-hidden">
          <img
            src={block.src}
            alt={block.alt}
            loading="lazy"
            className="w-full h-auto object-cover"
          />
        </div>
      );
    case "faq":
      return (
        <div className="mt-10">
          <h2
            className="font-bold mb-5"
            style={{
              fontFamily: '"Helvetica Neue", sans-serif',
              fontSize: "clamp(20px, 3.2vw, 28px)",
              color: INK,
            }}
          >
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {block.items.map((item, i) => (
              <div
                key={i}
                className="rounded-xl border border-[#12224a]/10 bg-white/60 p-4 sm:p-5"
              >
                <p
                  className="font-semibold mb-1.5"
                  style={{
                    fontFamily: "var(--font-sans)",
                    color: INK,
                    fontSize: BODY_PX,
                  }}
                >
                  {item.q}
                </p>
                <p
                  className="leading-relaxed"
                  style={{
                    fontFamily: "var(--font-sans)",
                    color: INK_MUTED,
                    fontSize: BODY_PX,
                  }}
                >
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      );
    case "cta":
      return (
        <div
          className="mt-12 rounded-2xl p-6 sm:p-8 text-center"
          style={{ background: INK }}
        >
          <h3
            className="font-bold mb-2 text-white"
            style={{
              fontFamily: '"Helvetica Neue", sans-serif',
              fontSize: "clamp(20px, 3vw, 26px)",
            }}
          >
            {block.heading}
          </h3>
          <p
            className="max-w-xl mx-auto mb-6 text-white/80 leading-relaxed"
            style={{ fontFamily: "var(--font-sans)", fontSize: BODY_PX }}
          >
            {block.text}
          </p>
          <Link
            to={block.buttonLink}
            className="inline-flex items-center gap-2 rounded-full px-6 py-2.5 font-medium"
            style={{
              background: GOLD,
              color: "#2A1E05",
              fontFamily: "var(--font-sans)",
              fontSize: "15px",
            }}
          >
            {block.buttonText}
            <ArrowUpRight size={16} />
          </Link>
        </div>
      );
    default:
      return null;
  }
}

export default function BlogPostPage() {
  const { slug } = useParams();
  const article = articles.find((a) => a.slug === slug);

  useEffect(() => {
    if (!article) return;
    const prevTitle = document.title;
    document.title = article.metaTitle || article.title;

    let metaDesc = document.querySelector('meta[name="description"]');
    const created = !metaDesc;
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    const prevContent = metaDesc.getAttribute("content");
    metaDesc.setAttribute(
      "content",
      article.metaDescription || article.excerpt,
    );

    return () => {
      document.title = prevTitle;
      if (created) metaDesc.remove();
      else if (prevContent !== null)
        metaDesc.setAttribute("content", prevContent);
    };
  }, [article]);

  if (!article) return <Navigate to="/insights" replace />;

  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <article className="w-full px-5 sm:px-8 md:px-14 pt-28 sm:pt-32 md:pt-14 pb-16 sm:pb-20">
      <div className="max-w-3xl mx-auto">
        <Link
          to="/insights"
          className="inline-flex items-center gap-2 text-sm font-medium mb-6 sm:mb-8"
          style={{ color: INK_MUTED, fontFamily: "var(--font-sans)" }}
        >
          <ArrowLeft size={16} /> Back to Insights
        </Link>

        <div
          className="flex flex-wrap items-center gap-3 text-xs font-medium uppercase tracking-wider mb-4"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          <span
            className="rounded-full px-3 py-1"
            style={{ background: "rgba(231,178,76,0.9)", color: "#2A1E05" }}
          >
            {article.tag}
          </span>
          <span style={{ color: INK_MUTED }}>{article.date}</span>
          <span
            className="h-1 w-1 rounded-full"
            style={{ background: "rgba(18,34,74,0.3)" }}
          />
          <span style={{ color: INK_MUTED }}>{article.read} read</span>
        </div>

        <h1
          className="font-bold mb-6"
          style={{
            fontFamily: '"Helvetica Neue", sans-serif',
            fontWeight: 400,
            fontSize: "clamp(28px, 5.5vw, 44px)",
            lineHeight: 1.15,
            color: INK,
          }}
        >
          {article.title}
        </h1>

        <div className="rounded-2xl overflow-hidden mb-8 sm:mb-10 max-h-[280px] sm:max-h-[420px]">
          <img
            src={article.img}
            alt={article.imgAlt || article.title}
            className="w-full h-full object-cover"
          />
        </div>

        {article.content ? (
          <div>
            {article.content.map((block, i) => (
              <Block key={i} block={block} />
            ))}
          </div>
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

        {related.length > 0 && (
          <div className="mt-16 pt-10 border-t border-[#12224a]/10">
            <h3
              className="font-bold mb-5"
              style={{
                fontFamily: '"Helvetica Neue", sans-serif',
                fontSize: "22px",
                color: INK,
              }}
            >
              More insights
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((a) => (
                <Link
                  key={a.slug}
                  to={`/insights/${a.slug}`}
                  className="group rounded-xl overflow-hidden border border-[#12224a]/10 bg-white/60 transition-all duration-300 hover:-translate-y-1 hover:border-[#e7b24c]/50"
                >
                  <div className="h-24 overflow-hidden">
                    <img
                      src={a.img}
                      alt={a.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3">
                    <p
                      className="text-sm font-semibold leading-snug"
                      style={{ fontFamily: "var(--font-sans)", color: INK }}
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
    </article>
  );
}
