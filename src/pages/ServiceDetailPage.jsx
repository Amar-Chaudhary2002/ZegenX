import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Check } from "lucide-react";

import SEO from "../components/SEO";
import FaqList from "../components/sections/FaqList";
import {
  ArrowLink,
  ClosingCta,
  IconBadge,
  PageHero,
  PageSection,
  PrimaryButton,
  ProjectCard,
  SecondaryButton,
  StepList,
} from "../components/sections/PageParts";
import { MEASURE, TONES, toneAt } from "../components/sections/pageStyles";
import { caseStudies } from "../data/clientProof";
import { techStack } from "../data/delivery";
import { headlineScreens } from "../data/homeShowcase";
import servicesData from "../data/servicesData";

/* ---------- Section content. Each one receives its service and tone. ---------- */

function Challenges({ service, tone }) {
  const t = TONES[tone];

  return (
    <ul className="grid gap-x-12 sm:grid-cols-2">
      {service.problems.map((problem) => (
        <li
          key={problem}
          className={`zx-reveal border-t py-5 text-base leading-7 ${t.line} ${t.body}`}
        >
          {problem}
        </li>
      ))}
    </ul>
  );
}

function Offers({ service, tone }) {
  const t = TONES[tone];

  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {service.offers.map(({ title, text }) => (
        <li
          key={title}
          className={`zx-reveal rounded-2xl border p-6 ${t.card}`}
        >
          <h3 className={`text-xl font-medium ${t.heading}`}>{title}</h3>
          <p className={`mt-2 text-base leading-7 ${t.body}`}>{text}</p>
        </li>
      ))}
    </ul>
  );
}

function Process({ service, tone }) {
  return (
    <StepList steps={service.process} tone={tone} columns="lg:grid-cols-4" />
  );
}

// Only tools that are also listed in delivery.js are shown.
const getTechnologies = (service) =>
  techStack
    .map(({ group, items }) => ({
      group,
      items: items.filter((item) => service.technologies.includes(item)),
    }))
    .filter(({ items }) => items.length > 0);

function Technologies({ service, tone }) {
  const t = TONES[tone];

  return (
    <dl className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {getTechnologies(service).map(({ group, items }) => (
        <div
          key={group}
          className={`zx-reveal rounded-2xl border p-6 ${t.card}`}
        >
          <dt className={`text-xl font-medium ${t.heading}`}>{group}</dt>
          <dd className={`mt-3 text-base leading-7 ${t.body}`}>
            <ul>
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  );
}

const getProjects = (service) =>
  caseStudies.filter(({ name }) => service.projects.includes(name));

function Projects({ service, tone }) {
  const projects = getProjects(service);
  const columns = ["", "", "lg:grid-cols-2", "lg:grid-cols-3"][projects.length];

  return (
    <>
      <ul className={`grid gap-5 ${columns}`}>
        {projects.map((project) => {
          // The cropped home page screens leave out customer and account data.
          const screen = headlineScreens.find(
            ({ name }) => name === project.name,
          );

          return (
            <ProjectCard
              key={project.name}
              project={project}
              label={project.caseStudy.label}
              image={screen && { ...screen, width: 540, height: 850 }}
              wide={projects.length === 1}
              tone={tone}
            />
          );
        })}
      </ul>
      <ArrowLink to="/work" tone={tone} className="mt-8">
        {projects.length === 1
          ? "Read the full case study"
          : "Read the full case studies"}
      </ArrowLink>
    </>
  );
}

function Faqs({ service }) {
  return (
    <div className="max-w-4xl">
      <FaqList faqs={service.faqs} />
    </div>
  );
}

function OtherServices({ service, tone }) {
  const t = TONES[tone];

  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {servicesData
        .filter(({ slug }) => slug !== service.slug)
        .map(({ slug, name, icon, tagline }) => (
          <li key={slug}>
            <Link
              to={`/services/${slug}`}
              className={`zx-reveal flex h-full items-start gap-4 rounded-2xl border p-5 transition-[translate,border-color] duration-300 hover:border-[#E7B24C] focus-visible:outline-2 focus-visible:outline-offset-2 motion-safe:hover:-translate-y-1 ${t.card} ${t.focus}`}
            >
              <IconBadge icon={icon} />
              <span>
                <span className={`block text-lg font-medium ${t.heading}`}>
                  {name}
                </span>
                <span className={`mt-1 block text-base leading-6 ${t.body}`}>
                  {tagline}
                </span>
              </span>
            </Link>
          </li>
        ))}
    </ul>
  );
}

/* ---------- Page order ---------- */

const getSections = (service) =>
  [
    {
      id: "challenges",
      title: "Challenges we help solve",
      intro: service.audience,
      Content: Challenges,
    },
    {
      id: "offer",
      title: "What we offer",
      intro:
        "Some examples of what we can do. The exact scope depends on your project.",
      Content: Offers,
    },
    { id: "process", title: "How we work", Content: Process },
    {
      id: "technologies",
      title: "Technologies",
      intro:
        "We choose the tools for each project based on your requirements and the systems you already use.",
      show: getTechnologies(service).length > 0,
      Content: Technologies,
    },
    {
      id: "work",
      title: "Our work",
      show: getProjects(service).length > 0,
      Content: Projects,
    },
    { id: "faqs", title: "Common questions", Content: Faqs },
    { id: "other-services", title: "Other services", Content: OtherServices },
  ].filter(({ show = true }) => show);

function ServiceNotFound({ slug }) {
  return (
    <main style={{ fontFamily: "var(--font-sans)" }}>
      <SEO
        title="Service Not Found | ZeGenX Solutions"
        description="The requested ZeGenX Solutions service could not be found."
        path={`/services/${slug}`}
        noindex
      />
      <PageHero titleId="service-title">
        <h1 id="service-title" className="text-4xl text-white">
          Service not found
        </h1>
        <p className="mb-8 mt-4 text-lg text-white/85">
          Sorry, we couldn&apos;t find the service you&apos;re looking for.
        </p>
        <PrimaryButton to="/" tone="dark">
          Back to Home
        </PrimaryButton>
      </PageHero>
    </main>
  );
}

// The one template for every page at /services/:slug. Its text is in
// src/data/servicesData.js.
export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = servicesData.find((item) => item.slug === slug);

  // Browsers return to the old scroll position after a refresh. These pages
  // should open from the top instead.
  useEffect(() => {
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";

    return () => {
      window.history.scrollRestoration = previous;
    };
  }, []);

  if (!service) return <ServiceNotFound slug={slug} />;

  const { name, intro, image, features, seo } = service;
  const path = `/services/${slug}`;
  const sections = getSections(service);

  return (
    // The key resets the open question when moving between services.
    <main
      key={slug}
      className="w-full"
      style={{ fontFamily: "var(--font-sans)" }}
    >
      <SEO
        title={seo.title}
        description={seo.description}
        path={path}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name, path },
        ]}
        serviceSchema={{
          name,
          serviceType: seo.serviceType,
          description: seo.description,
        }}
      />

      <PageHero titleId="service-title" compact>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <h1
              id="service-title"
              className="text-balance text-white"
              style={{
                fontFamily: "var(--font-garamond)",
                fontSize: "clamp(38px, 4.2vw, 60px)",
                lineHeight: 1.08,
                letterSpacing: "-0.02em",
              }}
            >
              {name}
            </h1>
            <p
              className={`mt-4 text-base leading-7 text-white/85 sm:text-lg ${MEASURE}`}
            >
              {intro}
            </p>
            <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-base leading-6 text-white"
                >
                  <Check
                    size={20}
                    className="mt-0.5 shrink-0 text-[#E7B24C]"
                    aria-hidden="true"
                  />
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-4">
              <PrimaryButton to="/contact" tone="dark">
                Schedule a call
              </PrimaryButton>
              <SecondaryButton to="/work" tone="dark">
                View our work
              </SecondaryButton>
            </div>
          </div>

          <img
            src={image.src}
            alt={image.alt}
            fetchPriority="high"
            className="aspect-3/2 w-full rounded-2xl object-cover"
          />
        </div>
      </PageHero>

      {sections.map(({ id, title, intro: text, Content }, index) => (
        <PageSection
          key={id}
          id={id}
          title={title}
          intro={text}
          tone={toneAt(index)}
        >
          <Content service={service} tone={toneAt(index)} />
        </PageSection>
      ))}

      <ClosingCta
        title="Let's talk about your project"
        text="Tell us what you need and we will talk through the scope and next steps."
        button="Contact Us"
        tone={toneAt(sections.length)}
      />
    </main>
  );
}
