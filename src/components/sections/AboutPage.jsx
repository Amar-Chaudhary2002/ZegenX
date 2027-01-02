import { Link } from "react-router-dom";
import {
  Eye,
  LifeBuoy,
  MessagesSquare,
  Scale,
  SearchCheck,
  Target,
} from "lucide-react";

import { caseStudies, team, testimonials } from "../../data/clientProof";
import { techStack } from "../../data/delivery";
import {
  founded,
  milestones,
  mission,
  processSteps,
  stats,
  values,
  vision,
  whyWeStarted,
} from "../../data/ourStory";
import SEO from "../SEO";
import TeamSection from "./TeamSection";
import { TestimonialCards } from "./TestimonialsSection";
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
import { BUTTON, MEASURE, TONES, toneAt } from "./pageStyles";

const VALUE_ICONS = {
  communication: MessagesSquare,
  quality: SearchCheck,
  honesty: Scale,
  support: LifeBuoy,
};

const approvedTestimonials = testimonials.filter(
  ({ company, permission }) => company && permission === true,
);

const projects = caseStudies.filter(({ caseStudy }) => caseStudy.summary);

/* ---------- Section content. Each one receives its tone. ---------- */

function Story({ tone }) {
  const t = TONES[tone];

  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
      <div className={`space-y-4 text-base leading-7 ${t.body} ${MEASURE}`}>
        {founded && (
          <p className={`text-xl ${t.heading}`}>
            Founded in {founded.year} in {founded.city}.
          </p>
        )}
        {whyWeStarted.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      {milestones.length > 0 && (
        <ol className={`space-y-8 border-l pl-6 ${t.line}`}>
          {milestones.map(({ year, event }) => (
            <li key={`${year}-${event}`} className="relative">
              <span
                className="absolute -left-[30px] top-2 h-3 w-3 rounded-full bg-[#E7B24C]"
                aria-hidden="true"
              />
              <p className={`text-xl font-medium ${t.accent}`}>{year}</p>
              <p className={`mt-1 text-base leading-7 ${t.body} ${MEASURE}`}>
                {event}
              </p>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

function MissionVision({ tone }) {
  const t = TONES[tone];

  return (
    <div className="grid gap-5 md:grid-cols-2">
      {[
        { ...mission, icon: Target },
        { ...vision, icon: Eye },
      ].map(({ title, lead, text, icon }) => (
        <div
          key={title}
          className={`zx-reveal rounded-2xl border p-7 sm:p-9 ${t.card}`}
        >
          <IconBadge icon={icon} />
          <h3 className={`mt-6 text-base font-medium ${t.accent}`}>{title}</h3>
          <p className={`mt-2 text-2xl leading-snug ${t.heading}`}>{lead}</p>
          <p className={`mt-3 text-base leading-7 ${t.body} ${MEASURE}`}>
            {text}
          </p>
        </div>
      ))}
    </div>
  );
}

function Values({ tone }) {
  const t = TONES[tone];

  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {values.map(({ icon, title, text }) => (
        <li
          key={title}
          className={`zx-reveal rounded-2xl border p-6 ${t.card}`}
        >
          <IconBadge icon={VALUE_ICONS[icon]} />
          <h3 className={`mt-5 text-xl font-medium ${t.heading}`}>{title}</h3>
          <p className={`mt-2 text-base leading-7 ${t.body}`}>{text}</p>
        </li>
      ))}
    </ul>
  );
}

function Process({ tone }) {
  return (
    <StepList steps={processSteps} tone={tone} columns="lg:grid-cols-3" />
  );
}

function Stats({ tone }) {
  const t = TONES[tone];

  return (
    <ul className="grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map(({ value, label }) => (
        <li
          key={label}
          className={`zx-reveal rounded-2xl border p-6 ${t.card}`}
        >
          <p className={`text-4xl ${t.heading}`}>{value}</p>
          <p className={`mt-2 text-base leading-7 ${t.body}`}>{label}</p>
        </li>
      ))}
    </ul>
  );
}

function TechStack({ tone }) {
  const t = TONES[tone];

  return (
    <dl className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {techStack.map(({ group, items }) => (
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

function Projects({ tone }) {
  return (
    <>
      <ul className="grid gap-5 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard
            key={project.name}
            project={project}
            label={project.caseStudy.label}
            tone={tone}
          />
        ))}
      </ul>
      <ArrowLink to="/work" tone={tone} className="mt-8">
        Read the full case studies
      </ArrowLink>
    </>
  );
}

/* ---------- Page order. Sections without real content are left out. ---------- */

const sections = [
  {
    id: "story",
    title: "How we started",
    show: Boolean(founded) || whyWeStarted.length > 0 || milestones.length > 0,
    Content: Story,
  },
  {
    id: "mission",
    title: "Mission and vision",
    show: true,
    Content: MissionVision,
  },
  {
    id: "values",
    title: "Our core values",
    intro: "Four principles that guide how we work with you.",
    show: values.length > 0,
    Content: Values,
  },
  {
    id: "process",
    title: "How we work",
    intro: "Six steps take your project from first idea to ongoing support.",
    show: processSteps.length > 0,
    Content: Process,
  },
  {
    id: "impact",
    title: "Our impact",
    show: stats.length > 0,
    Content: Stats,
  },
  {
    id: "team",
    title: "Meet the team",
    show: team.length > 0,
    Content: () => <TeamSection members={team} />,
  },
  {
    id: "tech",
    title: "Technology we work with",
    intro:
      "We choose the stack for each project based on your requirements and the systems you already use.",
    show: techStack.length > 0,
    Content: TechStack,
  },
  {
    id: "projects",
    title: "Selected projects",
    intro: "Apps and platforms we have built for clients and for ourselves.",
    show: projects.length > 0,
    Content: Projects,
  },
  {
    id: "testimonials",
    title: "What our clients say",
    show: approvedTestimonials.length > 0,
    Content: () => <TestimonialCards items={approvedTestimonials} />,
  },
].filter(({ show }) => show);

export default function AboutPage() {
  return (
    <main className="w-full" style={{ fontFamily: "var(--font-sans)" }}>
      <SEO
        title="Our Story | ZeGenX Solutions"
        description="Learn how ZeGenX works: our mission, values, process and technology, plus selected apps and platforms we have designed and built."
        path="/our-story"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Our Story", path: "/our-story" },
        ]}
      />

      <PageHero titleId="our-story-title">
        <h1
          id="our-story-title"
          className="text-white"
          style={{
            fontFamily: "var(--font-garamond)",
            fontSize: "clamp(48px, 8vw, 88px)",
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
          }}
        >
          Our Story
        </h1>
        <p className="mt-5 max-w-2xl text-balance text-2xl leading-snug text-white sm:text-3xl">
          We build software around the way your business works.
        </p>
        <p
          className={`mt-5 text-base leading-7 text-white/85 sm:text-lg ${MEASURE}`}
        >
          ZeGenX designs and builds websites, apps and business software. We
          work with you from the first conversation to launch and support.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <PrimaryButton to="/contact" tone="dark">
            Schedule a call
          </PrimaryButton>
          <Link
            to="/work"
            className={`${BUTTON} border border-white/60 text-white hover:bg-white hover:text-[#23004F] focus-visible:outline-white`}
          >
            View our work
          </Link>
        </div>
      </PageHero>

      {sections.map(({ id, title, intro, Content }, index) => (
        <PageSection
          key={id}
          id={id}
          title={title}
          intro={intro}
          tone={toneAt(index)}
        >
          <Content tone={toneAt(index)} />
        </PageSection>
      ))}

      <ClosingCta
        title="Have a project in mind?"
        text="Tell us what you want to build and we will talk through the next steps."
        button="Schedule a call"
        tone={toneAt(sections.length)}
      />
    </main>
  );
}
