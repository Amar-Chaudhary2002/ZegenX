import { useParams, Link } from "react-router-dom";
import servicesData from "../data/servicesData";
import { pageSeo } from "../data/pageSeo";
import { SERVICE_LINKS } from "../data/serviceLinks";
import ServiceHero from "../components/ServiceHero";
import { caseStudies } from "../data/clientProof";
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

  // Page-specific SEO configuration and page content.
  const seo = pageSeo?.[service.slug] || {};
  const content = service;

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
    { name: "Home", path: "/" },
    { name: completeServiceName, path: canonicalPath },
  ];

  // Related services follow the internal-link map in servicesData.js.
  const mappedServices = (content.related || [])
    .map((relatedSlug) =>
      servicesData.find((item) => item.slug === relatedSlug),
    )
    .filter(Boolean);

  const relatedServices = mappedServices.length
    ? mappedServices
    : servicesData.filter((item) => item.slug !== service.slug).slice(0, 3);

  const shortDescription = (item) =>
    SERVICE_LINKS.find((link) => link.slug === item.slug)?.description ||
    item.description;

  const hasProof = Array.isArray(content.proof) && content.proof.length > 0;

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
          // Remove this line if ZeGenX does not serve clients worldwide.
          areaServed: "Worldwide",
        }}
      />

      <main>
        <Breadcrumbs items={breadcrumbs} />

        {/* Hero */}
        <ServiceHero
          title={service.title}
          highlight={service.highlight}
          description={service.description}
          features={service.features}
          heroImage={service.heroImage}
        />

        {/* Customer problem */}
        {content.problems?.length > 0 && (
          <section className="py-16">
            <div className="mx-auto max-w-7xl px-6">
              <div className="max-w-3xl">
                <h2 className="mb-4 text-3xl font-semibold">
                  Challenges We Help Solve
                </h2>

                {content.audience && (
                  <p className="mb-8 leading-7 text-gray-600">
                    {content.audience}
                  </p>
                )}
              </div>

              <ul className="grid gap-6 sm:grid-cols-2">
                {content.problems.map((problem) => (
                  <li
                    key={problem}
                    className="rounded-xl border border-gray-200 p-6 leading-7 text-gray-700"
                  >
                    {problem}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* Deliverables */}
        <section className="bg-gray-50 py-16">
          <div className="mx-auto max-w-7xl px-6">
            <div className="max-w-3xl">
              <h2 className="mb-4 text-3xl font-semibold">
                What&apos;s Included in Our {serviceType} Services
              </h2>

              <p className="mb-8 leading-7 text-gray-600">
                Explore the key capabilities of our {serviceType} services. The
                scope and deliverables are aligned with your business
                objectives, project requirements, and technical needs.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {service.features.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-xl border border-gray-200 bg-white p-6"
                >
                  <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
                  <p className="text-sm leading-6 text-gray-600">
                    {feature.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        {content.process?.length > 0 && (
          <section className="py-16">
            <div className="mx-auto max-w-7xl px-6">
              <h2 className="mb-8 text-3xl font-semibold">
                How We Work on {serviceType} Projects
              </h2>

              <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {content.process.map((step, index) => (
                  <li
                    key={step.title}
                    className="rounded-xl border border-gray-200 p-6"
                  >
                    <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#2E7BEE] text-sm font-semibold text-white">
                      {index + 1}
                    </span>

                    <h3 className="mb-2 text-lg font-semibold">{step.title}</h3>

                    <p className="text-sm leading-6 text-gray-600">
                      {step.text}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {/* Proof: shows real case studies only; otherwise links to Work */}
        <section className="bg-gray-50 py-16">
          <div className="mx-auto max-w-7xl px-6">
            <h2 className="mb-4 text-3xl font-semibold">Our Work</h2>

            {hasProof ? (
              <div className="grid gap-6 md:grid-cols-3">
                {content.proof.map((item) => (
                  <Link
                    key={item.title}
                    to={item.to}
                    className="rounded-xl border border-gray-200 bg-white p-6 transition hover:shadow-md"
                  >
                    <h3 className="mb-2 text-lg font-semibold">{item.title}</h3>
                    <p className="text-sm leading-6 text-gray-600">
                      {item.text}
                    </p>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="max-w-3xl leading-7 text-gray-600">
                {caseStudies.length > 0
                  ? "Read our case studies on the"
                  : "See the businesses we have worked with and how we run projects on the"}{" "}
                <Link to="/work" className="text-[#2E7BEE] underline">
                  Work page
                </Link>
                .
              </p>
            )}
          </div>
        </section>

        {/* FAQs (plain <details>, so the answers stay in the page HTML) */}
        {content.faqs?.length > 0 && (
          <section className="py-16">
            <div className="mx-auto max-w-4xl px-6">
              <h2 className="mb-8 text-3xl font-semibold">
                {serviceType} FAQs
              </h2>

              <div className="space-y-4">
                {content.faqs.map((faq) => (
                  <details
                    key={faq.q}
                    className="rounded-xl border border-gray-200 p-5"
                  >
                    <summary className="cursor-pointer text-lg font-semibold">
                      {faq.q}
                    </summary>

                    <p className="mt-3 leading-7 text-gray-600">{faq.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Related services and articles */}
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
                    {shortDescription(item)}
                  </p>

                  <span className="mt-4 inline-block text-sm font-medium text-[#2E7BEE]">
                    Explore Service →
                  </span>
                </Link>
              ))}
            </div>

            <p className="mt-8 text-gray-600">
              Want to learn more? Read our{" "}
              <Link to="/insights" className="text-[#2E7BEE] underline">
                latest insights and articles
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Final CTA */}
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
      </main>
    </>
  );
}
