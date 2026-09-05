// "use client";
// import { useParams, Link } from "react-router-dom";
// import servicesData from "../data/servicesData";
// import ServiceHero from "../components/ServiceHero";

// export default function ServiceDetailPage() {
//   const { slug } = useParams();
//   const service = servicesData.find((s) => s.slug === slug);

//   if (!service) {
//     return (
//       <div className="w-full py-24 text-center">
//         <p className="text-gray-500 mb-4">
//           Sorry, we couldn't find that service.
//         </p>
//         <Link to="/" className="text-[#2E7BEE] underline">
//           Back to home
//         </Link>
//       </div>
//     );
//   }

//   return (
//     <main>
//       <ServiceHero
//         title={service.title}
//         highlight={service.highlight}
//         description={service.description}
//         features={service.features}
//         heroImage={service.heroImage}
//       />
//       {/* Add more sections below (e.g. process steps, related work, CTA)
//           as your other service pages grow. */}
//     </main>
//   );
// }

"use client";
import { useParams, Link } from "react-router-dom";
import servicesData from "../data/servicesData";
import { pageSeo } from "../data/pageSeo";
import ServiceHero from "../components/ServiceHero";
import SEO from "../components/SEO";
import Breadcrumbs from "../components/layout/Breadcrumbs";

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = servicesData.find((s) => s.slug === slug);
  const seo = pageSeo[slug];

  if (!service) {
    return (
      <div className="w-full py-24 text-center">
        <p className="text-gray-500 mb-4">
          Sorry, we couldn't find that service.
        </p>
        <Link to="/" className="text-[#2E7BEE] underline">
          Back to home
        </Link>
      </div>
    );
  }

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.highlight, path: `/services/${slug}` },
  ];

  return (
    <main>
      {seo && (
        <SEO
          title={seo.title}
          description={seo.description}
          path={seo.path}
          breadcrumbs={breadcrumbs}
          serviceSchema={{
            name: seo.title.split("|")[0].trim(),
            serviceType: seo.serviceType,
            serviceId: slug,
          }}
        />
      )}

      <Breadcrumbs items={breadcrumbs} />

      <ServiceHero
        title={service.title}
        highlight={service.highlight}
        description={service.description}
        features={service.features}
        heroImage={service.heroImage}
      />
      {/* Add more sections below (e.g. process steps, related work, CTA)
          as your other service pages grow. */}
    </main>
  );
}
