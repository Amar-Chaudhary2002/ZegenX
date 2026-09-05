import { Helmet } from "react-helmet-async";

const SITE_URL = "https://www.zegenx.com";
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

/**
 * Reusable per-page SEO component.
 * Wrap App in <HelmetProvider> once (see main.jsx notes below).
 *
 * Usage:
 *   <SEO
 *     title="Web Development Company in Dhanbad | ZeGenX"
 *     description="..."
 *     path="/services/web-development-services"
 *     breadcrumbs={[{ name: "Home", path: "/" }, { name: "Web Development", path: "/services/web-development-services" }]}
 *     serviceSchema={{
 *       name: "Web Development Company in India",
 *       serviceType: "Web Development",
 *       serviceId: "web-development-services"
 *     }}
 *   />
 */
export default function SEO({
  title,
  description,
  path = "/",
  ogImage = DEFAULT_OG_IMAGE,
  breadcrumbs = [],
  serviceSchema = null,
  articleSchema = null, // { headline, datePublished, dateModified, authorName }
  noindex = false,
}) {
  const canonical = `${SITE_URL}${path}`;

  const breadcrumbSchema =
    breadcrumbs.length > 0
      ? {
          "@type": "BreadcrumbList",
          "@id": `${canonical}#breadcrumb`,
          itemListElement: breadcrumbs.map((b, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: b.name,
            item: `${SITE_URL}${b.path}`,
          })),
        }
      : null;

  const serviceSchemaBlock = serviceSchema
    ? {
        "@type": "Service",
        "@id": `${SITE_URL}/services/${serviceSchema.serviceId}#service`,
        name: serviceSchema.name,
        serviceType: serviceSchema.serviceType,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: { "@type": "Country", name: "India" },
        url: `${SITE_URL}/services/${serviceSchema.serviceId}`,
      }
    : null;

  const articleSchemaBlock = articleSchema
    ? {
        "@type": "BlogPosting",
        "@id": `${canonical}#article`,
        headline: articleSchema.headline,
        datePublished: articleSchema.datePublished,
        dateModified: articleSchema.dateModified || articleSchema.datePublished,
        author: { "@type": "Person", name: articleSchema.authorName },
        publisher: { "@id": `${SITE_URL}/#organization` },
        mainEntityOfPage: canonical,
      }
    : null;

  const graph = [
    breadcrumbSchema,
    serviceSchemaBlock,
    articleSchemaBlock,
  ].filter(Boolean);

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}

      {/* Open Graph */}
      <meta
        property="og:type"
        content={articleSchema ? "article" : "website"}
      />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={ogImage} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Per-page structured data (breadcrumb + service/article only — org/website schema stays global in index.html) */}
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
