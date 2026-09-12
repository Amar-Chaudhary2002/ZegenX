import { useParams, Link } from "react-router-dom";
import servicesData from "../data/servicesData";
import { pageSeo } from "../data/pageSeo";

import ServiceHero from "../components/ServiceHero";
import SEO from "../components/SEO";
import Breadcrumbs from "../components/layout/Breadcrumbs";

export default function ServiceDetailPage() {
  const { slug } = useParams();

  /*
   * ============================================================
   * FIND SERVICE
   * ============================================================
   */

  const service = servicesData.find((item) => item.slug === slug);

  /*
   * ============================================================
   * HANDLE INVALID SERVICE
   * ============================================================
   */

  if (!service) {
    return (
      <>
        <SEO
          title="Service Not Found | ZeGenX Solutions"
          description="The requested ZeGenX Solutions service could not be found."
          path={`/services/${slug || ""}`}
          noindex
        />

        <main className="w-full py-24 text-center">
          <div className="mx-auto max-w-2xl px-6">
            <h1 className="mb-4 text-3xl font-semibold">Service Not Found</h1>

            <p className="mb-6 text-gray-500">
              Sorry, we couldn't find the service you're looking for.
            </p>

            <Link to="/" className="text-[#2E7BEE] underline">
              Back to Home
            </Link>
          </div>
        </main>
      </>
    );
  }

  /*
   * ============================================================
   * CANONICAL PATH
   * ============================================================
   *
   * Always derive the canonical route from the actual slug.
   *
   * Do NOT rely on pageSeo[slug].path for the canonical URL.
   */

  const canonicalPath = `/services/${service.slug}`;

  /*
   * ============================================================
   * PAGE SEO DATA
   * ============================================================
   *
   * pageSeo provides optimized metadata when available.
   *
   * If a service is missing from pageSeo, we still generate
   * valid SEO metadata from servicesData instead of rendering
   * no SEO tags at all.
   */

  const seo = pageSeo?.[service.slug] || {};

  const seoTitle = seo.title || `${service.title} | ZeGenX Solutions`;

  const seoDescription =
    seo.description ||
    service.description ||
    `Explore ${service.title} services from ZeGenX Solutions.`;

  const serviceType = seo.serviceType || service.highlight || service.title;

  /*
   * ============================================================
   * BREADCRUMBS
   * ============================================================
   *
   * There is currently no /services route in App.jsx.
   *
   * Therefore we don't create a breadcrumb link to /services,
   * because that URL currently doesn't exist as a route.
   */

  const breadcrumbs = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: service.highlight || service.title,
      path: canonicalPath,
    },
  ];

  /*
   * ============================================================
   * PAGE
   * ============================================================
   */

  return (
    <>
      <SEO
        title={seoTitle}
        description={seoDescription}
        path={canonicalPath}
        breadcrumbs={breadcrumbs}
        serviceSchema={{
          name: service.title,
          serviceType,
          description: seoDescription,
          serviceId: service.slug,
        }}
      />

      <main>
        <Breadcrumbs items={breadcrumbs} />

        <ServiceHero
          title={service.title}
          highlight={service.highlight}
          description={service.description}
          features={service.features}
          heroImage={service.heroImage}
        />

        {/*
         * Additional service sections can be added here:
         *
         * - Benefits
         * - Features
         * - Development process
         * - Technologies
         * - FAQs
         * - Related projects
         * - CTA
         *
         * These should contain genuinely useful, unique content
         * for each service rather than duplicated SEO text.
         */}
      </main>
    </>
  );
}
