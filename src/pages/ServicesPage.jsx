import SEO from "../components/SEO";
import {
  ArrowLink,
  ClosingCta,
  IconBadge,
  PageHero,
  PageSection,
  PrimaryButton,
  StepList,
} from "../components/sections/PageParts";
import { MEASURE, TONES, toneAt } from "../components/sections/pageStyles";
import { processSteps } from "../data/ourStory";
import servicesData from "../data/servicesData";
import useOpenFromTop from "../hooks/useOpenFromTop";

function ServiceCard({ service, tone }) {
  const t = TONES[tone];
  const { slug, name, icon, summary } = service;

  return (
    <li
      className={`zx-reveal relative flex flex-col rounded-2xl border p-6 transition-[translate,border-color] duration-300 hover:border-[#E7B24C] motion-safe:hover:-translate-y-1 ${t.card}`}
    >
      <IconBadge icon={icon} />
      <h3 className={`mt-6 text-xl font-medium ${t.heading}`}>{name}</h3>
      <p className={`mb-4 mt-2 text-base leading-7 ${t.body}`}>{summary}</p>
      {/* The link covers the whole card, so a click anywhere opens the page. */}
      <ArrowLink
        to={`/services/${slug}`}
        tone={tone}
        className="mt-auto self-start after:absolute after:inset-0 after:rounded-2xl"
      >
        <span>
          View details<span className="sr-only"> of {name}</span>
        </span>
      </ArrowLink>
    </li>
  );
}

// The main page at /services. Each service has its own page at /services/:slug.
export default function ServicesPage() {
  useOpenFromTop();

  return (
    <main className="w-full" style={{ fontFamily: "var(--font-sans)" }}>
      <SEO
        title="Our Services | ZeGenX Solutions"
        description="Compare all eight ZeGenX services, from websites, apps and AI to design, testing and digital marketing, and see how we work from first call to support."
        path="/services"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]}
      />

      <PageHero titleId="services-title" compact>
        <h1
          id="services-title"
          className="text-balance text-white"
          style={{
            fontFamily: "var(--font-garamond)",
            fontSize: "clamp(40px, 6vw, 72px)",
            lineHeight: 1.08,
            letterSpacing: "-0.02em",
          }}
        >
          Our Services
        </h1>
        <p
          className={`mb-8 mt-4 text-base leading-7 text-white/85 sm:text-lg ${MEASURE}`}
        >
          We design, build, test and market digital products. Choose a service
          to see what it includes and how we work.
        </p>
        <PrimaryButton to="/contact" tone="dark">
          Schedule a call
        </PrimaryButton>
      </PageHero>

      <PageSection
        id="all-services"
        title="What we can help with"
        tone={toneAt(0)}
      >
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {servicesData.map((service) => (
            <ServiceCard
              key={service.slug}
              service={service}
              tone={toneAt(0)}
            />
          ))}
        </ul>
      </PageSection>

      <PageSection id="process" title="How we work" tone={toneAt(1)}>
        <StepList
          steps={processSteps}
          tone={toneAt(1)}
          columns="lg:grid-cols-3"
        />
      </PageSection>

      <ClosingCta
        title="Not sure which service you need?"
        text="Tell us what you want to do and we will talk through the options."
        button="Contact Us"
        tone={toneAt(2)}
      />
    </main>
  );
}
