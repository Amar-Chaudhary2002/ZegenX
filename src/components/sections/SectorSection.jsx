import { Link } from "react-router-dom";

// What ZeGenX's services can do in each sector. These describe the offer, not
// past clients: add client claims only when they are real and approved.
const sectors = [
  {
    name: "Retail and e-commerce",
    text: "Online stores, checkout and payment integrations, and campaigns that bring in the right shoppers.",
    service: "Web development",
    slug: "web-development-services",
  },
  {
    name: "Healthcare and pharma",
    text: "Clear, accessible websites and apps for product information, enquiries and appointment requests.",
    service: "App development",
    slug: "custom-app-development",
  },
  {
    name: "Finance",
    text: "Workflow automation for document handling, approvals, reporting and routine customer queries.",
    service: "AI and automation",
    slug: "ai-development-services",
  },
  {
    name: "Education and training",
    text: "Learning platforms for courses, learners, assessments and administration.",
    service: "LMS development",
    slug: "lms-solution",
  },
  {
    name: "Manufacturing and distribution",
    text: "ERP systems that connect inventory, orders, operations and reporting in one place.",
    service: "ERP development",
    slug: "erp-software-development",
  },
  {
    name: "Startups and service businesses",
    text: "Product design, a first release and a website that explains what you do and who it is for.",
    service: "UI/UX design",
    slug: "design-services",
  },
];

export default function SectorSection() {
  return (
    <section
      className="px-5 sm:px-8 md:px-14 lg:px-20 pb-16 sm:pb-24"
      aria-labelledby="sectors-heading"
      style={{ fontFamily: "var(--font-sans)" }}
    >
      <div className="max-w-[1180px] mx-auto">
        <h2
          id="sectors-heading"
          className="text-black"
          style={{ fontSize: "clamp(24px, 6vw, 40px)", lineHeight: 1.1 }}
        >
          What we can build for your industry
        </h2>
        <p className="mt-3 mb-10 max-w-2xl text-base leading-7 text-[#676767]">
          Common starting points by sector. Every project is scoped around your
          own workflows and requirements.
        </p>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sectors.map((sector) => (
            <li
              key={sector.name}
              className="flex flex-col rounded-[20px] border border-[#16233a]/10 bg-white p-6"
            >
              <h3 className="text-xl font-bold text-black">{sector.name}</h3>
              <p className="mt-2 mb-5 text-base leading-6 text-[#676767]">
                {sector.text}
              </p>
              <Link
                to={`/services/${sector.slug}`}
                className="mt-auto font-medium text-[#23004F] underline underline-offset-4 hover:no-underline"
              >
                {sector.service}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
