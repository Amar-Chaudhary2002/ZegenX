import {
  Check,
  Factory,
  GraduationCap,
  HeartPulse,
  House,
  ShoppingCart,
  Truck,
} from "lucide-react";

import { caseStudies } from "../../data/clientProof";
import { adaptSteps, industries } from "../../data/industries";
import {
  ArrowLink,
  ClosingCta,
  IconBadge,
  PageHero,
  PageSection,
  PrimaryButton,
  ProjectCard,
  StepList,
} from "./PageParts";
import { MEASURE, TONES, toneAt } from "./pageStyles";

const INDUSTRY_ICONS = {
  healthcare: HeartPulse,
  education: GraduationCap,
  retail: ShoppingCart,
  logistics: Truck,
  realEstate: House,
  manufacturing: Factory,
};

const relatedProjects = industries.flatMap(({ name, project }) => {
  const match = caseStudies.find(
    (item) => item.name === project && item.caseStudy.summary,
  );
  return match ? [{ industry: name, project: match }] : [];
});

function IndustryCard({ industry, tone }) {
  const t = TONES[tone];
  const { id, icon, name, problems, solutions, service } = industry;

  return (
    // The scroll margin makes up for the 20px that zx-reveal moves the card.
    <li
      id={id}
      className={`zx-reveal flex scroll-mt-5 flex-col rounded-2xl border p-6 transition-[translate,box-shadow,border-color] duration-300 hover:border-[#6B3FC0]/50 hover:shadow-[0_16px_32px_-16px_rgba(35,0,79,0.35)] motion-safe:hover:-translate-y-1 sm:p-7 ${t.card}`}
    >
      <IconBadge icon={INDUSTRY_ICONS[icon]} />
      <h3 className={`mt-5 text-2xl ${t.heading}`}>{name}</h3>

      <h4 className={`mt-5 text-base font-medium ${t.accent}`}>
        Common problems
      </h4>
      <ul
        className={`mt-2 list-disc space-y-1 pl-5 text-base leading-7 ${t.body}`}
      >
        {problems.map((problem) => (
          <li key={problem}>{problem}</li>
        ))}
      </ul>

      <h4 className={`mt-5 text-base font-medium ${t.accent}`}>
        What we can build
      </h4>
      <ul className={`mb-5 mt-2 space-y-1 text-base leading-7 ${t.body}`}>
        {solutions.map((solution) => (
          <li key={solution} className="flex gap-2">
            <Check
              size={18}
              className={`mt-1.25 shrink-0 ${t.accent}`}
              aria-hidden="true"
            />
            {solution}
          </li>
        ))}
      </ul>

      <ArrowLink
        to={`/services/${service.slug}`}
        tone={tone}
        className="mt-auto self-start"
      >
        {service.label}
      </ArrowLink>
    </li>
  );
}

// Icon panel beside the headline. Each tile jumps to its card below.
function HeroPanel() {
  return (
    <nav aria-label="Industries on this page">
      <ul className="grid auto-rows-fr grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-2 xl:grid-cols-3">
        {industries.map(({ id, icon, name }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className="flex h-full flex-col gap-4 rounded-2xl border border-white/20 bg-white/8 p-4 text-base leading-6 text-white transition-colors hover:border-[#E7B24C] hover:bg-white/14 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:p-5"
            >
              <IconBadge icon={INDUSTRY_ICONS[icon]} />
              {/* Non-breaking hyphen keeps "E-commerce" on one line */}
              {name.replace("-", "\u2011")}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function IndustrySection() {
  const hasProjects = relatedProjects.length > 0;

  return (
    <main className="w-full" style={{ fontFamily: "var(--font-sans)" }}>
      <PageHero titleId="industry-title">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h1
              id="industry-title"
              className="text-balance text-white"
              style={{
                fontFamily: "var(--font-garamond)",
                fontSize: "clamp(40px, 5.5vw, 68px)",
                lineHeight: 1.08,
                letterSpacing: "-0.02em",
              }}
            >
              Technology solutions for your industry
            </h1>
            <p
              className={`mb-9 mt-5 text-base leading-7 text-white/85 sm:text-lg ${MEASURE}`}
            >
              Every industry works in its own way. We can design and build
              software that fits how your team works.
            </p>
            <PrimaryButton to="/contact" tone="dark">
              Schedule a call
            </PrimaryButton>
          </div>

          <HeroPanel />
        </div>
      </PageHero>

      <PageSection
        id="industries"
        title="Industries we serve"
        intro="Common problems in each industry, and what we can build to help."
        tone={toneAt(0)}
      >
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => (
            <IndustryCard
              key={industry.id}
              industry={industry}
              tone={toneAt(0)}
            />
          ))}
        </ul>
      </PageSection>

      <PageSection
        id="adapt"
        title="How we adapt to your industry"
        intro="Four steps keep the work focused on your business."
        tone={toneAt(1)}
      >
        <StepList
          steps={adaptSteps}
          tone={toneAt(1)}
          columns="lg:grid-cols-4"
        />
      </PageSection>

      {hasProjects && (
        <PageSection
          id="projects"
          title="Related projects"
          intro="Projects we have built in these industries."
          tone={toneAt(2)}
        >
          <ul className="grid gap-5 lg:grid-cols-2">
            {relatedProjects.map(({ industry, project }) => (
              <ProjectCard
                key={project.name}
                project={project}
                label={industry}
                tone={toneAt(2)}
              />
            ))}
          </ul>
          <ArrowLink to="/work" tone={toneAt(2)} className="mt-8">
            Read the full case studies
          </ArrowLink>
        </PageSection>
      )}

      <ClosingCta
        title="Don't see your industry?"
        text="Tell us how your business works and we will talk through what we can build."
        button="Talk to us"
        tone={toneAt(hasProjects ? 3 : 2)}
      />
    </main>
  );
}
