import { useParams, Link } from "react-router-dom";
import servicesData from "../data/servicesData";
import { pageSeo } from "../data/pageSeo";
import ServiceHero from "../components/ServiceHero";
import SEO from "../components/SEO";
import Breadcrumbs from "../components/layout/Breadcrumbs";

export default function ServiceDetailPage() {
  const { slug } = useParams();

  // Find the requested service.
  const service = servicesData.find((item) => item.slug === slug);

  // Handle invalid service URLs.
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

  // Derive the canonical path from the existing service slug.
  const canonicalPath = `/services/${service.slug}`;

  // Read page-specific SEO configuration.
  const seo = pageSeo?.[service.slug] || {};

  const completeServiceName = [service.title, service.highlight]
    .filter(Boolean)
    .join(" ");

  const seoTitle = seo.title || `${completeServiceName} | ZeGenX Solutions`;

  const seoDescription =
    seo.description ||
    service.description ||
    `Explore ${completeServiceName} from ZeGenX Solutions.`;

  const serviceType = seo.serviceType || service.highlight || service.title;

  // Keep breadcrumbs consistent with the actual routes.
  const breadcrumbs = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: completeServiceName,
      path: canonicalPath,
    },
  ];

  // Select related services from existing service data.
  const relatedServices = servicesData
    .filter((item) => item.slug !== service.slug)
    .slice(0, 3);

  return (
    <>
      <SEO
        title={seoTitle}
        description={seoDescription}
        path={canonicalPath}
        breadcrumbs={breadcrumbs}
        serviceSchema={{
          name: completeServiceName,
          serviceType,
          description: seoDescription,
          serviceId: service.slug,
        }}
      />

      <main>
        <Breadcrumbs items={breadcrumbs} />

        {/* Existing service hero */}
        <ServiceHero
          title={service.title}
          highlight={service.highlight}
          description={service.description}
          features={service.features}
          heroImage={service.heroImage}
        />

        {/* Service benefits and deliverables */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-6">
            <div className="max-w-3xl">
              <h2 className="mb-4 text-3xl font-semibold">
                What Our {serviceType} Include
              </h2>

              <p className="mb-8 leading-7 text-gray-600">
                Explore the key capabilities of our {serviceType.toLowerCase()}{" "}
                services. The scope and deliverables are aligned with your
                business objectives, project requirements, and technical needs.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {service.features.map((feature) => (
                <div
                  key={feature}
                  className="rounded-xl border border-gray-200 p-6"
                >
                  <h3 className="text-lg font-semibold">{feature}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Project enquiry CTA */}
        <section className="py-16">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <h2 className="mb-4 text-3xl font-semibold">
              Discuss Your Project With ZeGenX
            </h2>

            <p className="mb-6 leading-7 text-gray-600">
              Tell us about your business requirements and the solution you want
              to build. Our team can discuss the scope and suitable next steps
              for your project.
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center rounded-lg bg-[#2E7BEE] px-6 py-3 font-medium text-white transition hover:opacity-90"
            >
              Discuss Your Project
            </Link>
          </div>
        </section>

        {/* Links to existing service pages */}
        <section className="bg-gray-50 py-16">
          <div className="mx-auto max-w-7xl px-6">
            <h2 className="mb-8 text-3xl font-semibold">
              Explore Related Services
            </h2>

            <div className="grid gap-6 md:grid-cols-3">
              {relatedServices.map((item) => (
                <Link
                  key={item.slug}
                  to={`/services/${item.slug}`}
                  className="rounded-xl border border-gray-200 bg-white p-6 transition hover:shadow-md"
                >
                  <h3 className="mb-2 text-lg font-semibold">
                    {item.highlight || item.title}
                  </h3>

                  <p className="text-sm leading-6 text-gray-600">
                    {item.description}
                  </p>

                  <span className="mt-4 inline-block text-sm font-medium text-[#2E7BEE]">
                    Explore Service →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
