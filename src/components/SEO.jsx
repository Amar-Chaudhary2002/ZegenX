import { Helmet } from "react-helmet-async";

const SITE_URL = "https://www.zegenx.com";
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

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
  // Normalize the path so canonical URLs stay consistent.
  const normalizedPath =
    path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}`;

  const canonical = `${SITE_URL}${normalizedPath}`;

  const breadcrumbSchema =
    breadcrumbs.length > 0
      ? {
          "@type": "BreadcrumbList",
          "@id": `${canonical}#breadcrumb`,
          itemListElement: breadcrumbs.map((breadcrumb, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: breadcrumb.name,
            item: `${SITE_URL}${
              breadcrumb.path === "/"
                ? "/"
                : `/${breadcrumb.path.replace(/^\/+|\/+$/g, "")}`
            }`,
          })),
        }
      : null;

  const serviceSchemaBlock = serviceSchema
    ? {
        "@type": "Service",
        "@id": `${canonical}#service`,
        name: serviceSchema.name,
        serviceType: serviceSchema.serviceType,
        provider: {
          "@id": `${SITE_URL}/#organization`,
        },
        areaServed: {
          "@type": "Country",
          name: "India",
        },
        url: canonical,
      }
    : null;

  const articleSchemaBlock = articleSchema
    ? {
        "@type": "BlogPosting",
        "@id": `${canonical}#article`,
        headline: articleSchema.headline,
        datePublished: articleSchema.datePublished,
        dateModified: articleSchema.dateModified || articleSchema.datePublished,
        author: {
          "@type": "Person",
          name: articleSchema.authorName,
        },
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": canonical,
        },
      }
    : null;

  const graph = [
    breadcrumbSchema,
    serviceSchemaBlock,
    articleSchemaBlock,
  ].filter(Boolean);

  return (
    <Helmet>
      {/* Basic SEO */}
      <title>{title}</title>

      <meta name="description" content={description} />

      <meta
        name="robots"
        content={
          noindex
            ? "noindex, nofollow"
            : "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
        }
      />

      {/* Canonical */}
      <link rel="canonical" href={canonical} />

      {/* Open Graph */}
      <meta
        property="og:type"
        content={articleSchema ? "article" : "website"}
      />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content="ZeGenX" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Page-specific structured data */}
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
