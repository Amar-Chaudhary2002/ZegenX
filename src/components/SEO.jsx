import { Helmet } from "react-helmet-async";

/*
 * ============================================================
 * ZEGENX — GLOBAL SEO CONFIGURATION
 * ============================================================
 *
 * IMPORTANT:
 * The website uses the non-www version as the preferred
 * canonical hostname.
 *
 * Preferred:
 * https://zegenx.com
 *
 * Avoid:
 * https://www.zegenx.com
 *
 * Keep this hostname consistent with:
 * - canonical URLs
 * - internal links
 * - sitemap.xml
 * - structured data
 * - Open Graph URLs
 * - redirects
 */

const SITE_URL = "https://zegenx.com";

const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

/*
 * ============================================================
 * URL HELPERS
 * ============================================================
 */

/**
 * Normalize a route path.
 *
 * Examples:
 *
 * "/"                         → "/"
 * "about"                     → "/about"
 * "/about/"                   → "/about"
 * "services/web-development"  → "/services/web-development"
 */
function normalizePath(path = "/") {
  if (!path || path === "/") {
    return "/";
  }

  const cleanPath = String(path)
    .trim()
    .replace(/^\/+|\/+$/g, "");

  return cleanPath ? `/${cleanPath}` : "/";
}

/**
 * Convert a relative/absolute image URL into an absolute URL.
 *
 * Examples:
 *
 * "/og-image.jpg"
 * → "https://zegenx.com/og-image.jpg"
 *
 * "https://cdn.example.com/image.jpg"
 * → unchanged
 */
function normalizeImageUrl(image) {
  if (!image) {
    return DEFAULT_OG_IMAGE;
  }

  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }

  return `${SITE_URL}/${image.replace(/^\/+/, "")}`;
}

/**
 * Convert a breadcrumb path into a canonical URL.
 */
function breadcrumbUrl(path = "/") {
  return `${SITE_URL}${normalizePath(path)}`;
}

/*
 * ============================================================
 * SEO COMPONENT
 * ============================================================
 */

export default function SEO({
  title,
  description,
  path = "/",
  ogImage = DEFAULT_OG_IMAGE,
  breadcrumbs = [],
  serviceSchema = null,
  articleSchema = null,
  noindex = false,
}) {
  /*
   * ==========================================================
   * NORMALIZED URLS
   * ==========================================================
   */

  const normalizedPath = normalizePath(path);

  const canonical = `${SITE_URL}${normalizedPath}`;

  const normalizedOgImage = normalizeImageUrl(ogImage);

  /*
   * ==========================================================
   * ROBOTS
   * ==========================================================
   *
   * For normal pages:
   *
   * index, follow
   *
   * For intentionally hidden pages:
   *
   * noindex, follow
   *
   * We keep "follow" on noindex pages so crawlers can still
   * discover links from those pages.
   */

  const robotsContent = noindex
    ? "noindex, follow"
    : "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1";

  /*
   * ==========================================================
   * BREADCRUMB SCHEMA
   * ==========================================================
   */

  const breadcrumbSchema =
    Array.isArray(breadcrumbs) && breadcrumbs.length > 0
      ? {
          "@type": "BreadcrumbList",
          "@id": `${canonical}#breadcrumb`,
          itemListElement: breadcrumbs
            .filter(
              (breadcrumb) => breadcrumb && typeof breadcrumb.name === "string",
            )
            .map((breadcrumb, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: breadcrumb.name.trim(),
              item: breadcrumbUrl(breadcrumb.path || "/"),
            })),
        }
      : null;

  /*
   * ==========================================================
   * WEB PAGE SCHEMA
   * ==========================================================
   *
   * Every indexable page gets a WebPage entity.
   *
   * This connects the page with the site and organization
   * entities defined in index.html.
   */

  const webPageSchema = {
    "@type": "WebPage",
    "@id": `${canonical}#webpage`,
    url: canonical,
    name: title,
    description: description,
    inLanguage: "en-IN",
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };

  /*
   * ==========================================================
   * SERVICE SCHEMA
   * ==========================================================
   */

  const serviceSchemaBlock = serviceSchema
    ? {
        "@type": "Service",
        "@id": `${canonical}#service`,
        name: serviceSchema.name,
        serviceType: serviceSchema.serviceType || serviceSchema.name,
        description: serviceSchema.description || description,
        url: canonical,

        provider: {
          "@id": `${SITE_URL}/#organization`,
        },

        areaServed: {
          "@type": "Country",
          name: "India",
        },
      }
    : null;

  /*
   * ==========================================================
   * ARTICLE / BLOG POST SCHEMA
   * ==========================================================
   */

  const articleSchemaBlock = articleSchema
    ? {
        "@type": "BlogPosting",
        "@id": `${canonical}#article`,

        headline: articleSchema.headline || title,

        description: articleSchema.description || description,

        url: canonical,

        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": canonical,
        },

        image: articleSchema.image || normalizedOgImage,

        datePublished: articleSchema.datePublished,

        dateModified: articleSchema.dateModified || articleSchema.datePublished,

        author: {
          "@type": "Person",
          name: articleSchema.authorName,
        },

        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },

        inLanguage: "en-IN",
      }
    : null;

  /*
   * ==========================================================
   * STRUCTURED DATA GRAPH
   * ==========================================================
   */

  const graph = [
    webPageSchema,
    breadcrumbSchema,
    serviceSchemaBlock,
    articleSchemaBlock,
  ].filter(Boolean);

  /*
   * ==========================================================
   * RENDER SEO
   * ==========================================================
   */

  return (
    <Helmet>
      {/* ======================================================
          BASIC SEO
          ====================================================== */}

      <title>{title}</title>

      <meta name="description" content={description} />

      <meta name="robots" content={robotsContent} />

      {/* ======================================================
          CANONICAL
          ====================================================== */}

      <link rel="canonical" href={canonical} />

      {/* ======================================================
          OPEN GRAPH
          ====================================================== */}

      <meta
        property="og:type"
        content={articleSchema ? "article" : "website"}
      />

      <meta property="og:title" content={title} />

      <meta property="og:description" content={description} />

      <meta property="og:url" content={canonical} />

      <meta property="og:image" content={normalizedOgImage} />

      <meta property="og:image:alt" content={`${title} — ZeGenX Solutions`} />

      <meta property="og:site_name" content="ZeGenX Solutions" />

      <meta property="og:locale" content="en_IN" />

      {/* ======================================================
          ARTICLE OPEN GRAPH
          ====================================================== */}

      {articleSchema && (
        <>
          {articleSchema.datePublished && (
            <meta
              property="article:published_time"
              content={articleSchema.datePublished}
            />
          )}

          {articleSchema.dateModified && (
            <meta
              property="article:modified_time"
              content={articleSchema.dateModified}
            />
          )}

          {articleSchema.authorName && (
            <meta
              property="article:author"
              content={articleSchema.authorName}
            />
          )}
        </>
      )}

      {/* ======================================================
          TWITTER / X
          ====================================================== */}

      <meta name="twitter:card" content="summary_large_image" />

      <meta name="twitter:title" content={title} />

      <meta name="twitter:description" content={description} />

      <meta name="twitter:image" content={normalizedOgImage} />

      <meta name="twitter:image:alt" content={`${title} — ZeGenX Solutions`} />

      {/* ======================================================
          STRUCTURED DATA
          ====================================================== */}

      {graph.length > 0 && (
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@graph": graph,
          })}
        </script>
      )}
    </Helmet>
  );
}
