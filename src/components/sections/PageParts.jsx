// Building blocks shared by the home, Our Story and Industry pages.

import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

// Lower quality cannot be seen here: the picture is under a 90% dark layer.
import aboutBg from "../../assets/about-bg.webp?responsive=800;1200;1600;2000;2560&quality=60";
import { imageProps } from "../../utils/image";
import {
  BUTTON,
  CONTAINER,
  GUTTER,
  HEADING_STYLE,
  MEASURE,
  TONES,
} from "./pageStyles";

// Dark hero. Its top padding clears the fixed navbar. `compact` is shorter, for
// heroes with more in them.
export function PageHero({ titleId, compact = false, children }) {
  return (
    <section
      className={`relative overflow-hidden bg-[#23004F] ${
        compact
          ? "pb-12 pt-[calc(var(--navbar-height)+2.25rem)]"
          : "pb-16 pt-[calc(var(--navbar-height)+3.75rem)] sm:pb-20 md:pb-24 md:pt-[calc(var(--navbar-height)+6.25rem)]"
      } ${GUTTER}`}
      aria-labelledby={titleId}
    >
      <img
        {...imageProps(aboutBg)}
        // The picture is cropped to cover the hero, so it is wider than a phone.
        sizes="max(100vw, 1200px)"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        decoding="async"
        draggable={false}
      />
      <div
        className="absolute inset-0 bg-linear-to-b from-[#0D0016]/90 to-[#23004F]/90"
        aria-hidden="true"
      />
      <div className={`relative ${CONTAINER}`}>{children}</div>
    </section>
  );
}

export function PrimaryButton({ to, tone, children }) {
  return (
    <Link
      to={to}
      className={`${BUTTON} ${TONES[tone].focus} ${
        tone === "dark"
          ? "bg-[#E7B24C] text-black hover:bg-[#F4D79A]"
          : "bg-[#23004F] text-white hover:bg-[#3A0B75]"
      }`}
    >
      {children}
      <ArrowRight size={18} aria-hidden="true" />
    </Link>
  );
}

export function SecondaryButton({ to, tone, children }) {
  return (
    <Link
      to={to}
      className={`${BUTTON} ${TONES[tone].focus} border ${
        tone === "dark"
          ? "border-white/60 text-white hover:bg-white hover:text-[#23004F]"
          : "border-[#23004F]/40 text-[#23004F] hover:bg-[#23004F] hover:text-white"
      }`}
    >
      {children}
    </Link>
  );
}

export function ArrowLink({ to, tone, className = "", children }) {
  const t = TONES[tone];

  return (
    <Link
      to={to}
      className={`inline-flex items-center gap-2 rounded-sm py-2 text-base font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 ${t.heading} ${t.focus} ${className}`}
    >
      {children}
      <ArrowRight size={18} aria-hidden="true" />
    </Link>
  );
}

export function IconBadge({ icon: Icon }) {
  return (
    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E7B24C] text-[#23004F]">
      <Icon size={22} aria-hidden="true" />
    </span>
  );
}

export function PageSection({ id, title, intro, tone, children }) {
  const t = TONES[tone];

  return (
    <section
      className={`py-16 sm:py-20 lg:py-24 ${GUTTER} ${t.section}`}
      aria-labelledby={`${id}-heading`}
    >
      <div className={CONTAINER}>
        <div className="zx-reveal mb-10 lg:mb-12">
          <h2
            id={`${id}-heading`}
            className={t.heading}
            style={HEADING_STYLE}
          >
            {title}
          </h2>
          {intro && (
            <p className={`mt-3 text-base leading-7 ${t.body} ${MEASURE}`}>
              {intro}
            </p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}

// Numbered steps: [{ title, text }]
export function StepList({ steps, tone, columns }) {
  const t = TONES[tone];

  return (
    <ol className={`grid gap-x-8 gap-y-10 sm:grid-cols-2 ${columns}`}>
      {steps.map(({ title, text }, index) => (
        <li key={title} className={`zx-reveal border-t pt-5 ${t.line}`}>
          <h3 className={`text-xl font-medium ${t.heading}`}>
            <span className={`mr-3 tabular-nums ${t.accent}`}>{index + 1}</span>
            {title}
          </h3>
          <p className={`mt-2 text-base leading-7 ${t.body}`}>{text}</p>
        </li>
      ))}
    </ol>
  );
}

// One entry from `caseStudies` in src/data/clientProof.js, as a list item.
// `image` replaces the first screenshot. `wide` keeps the picture beside the text
// on desktop, for a card that has the row to itself.
export function ProjectCard({ project, label, tone, image, wide = false }) {
  const t = TONES[tone];
  const { name, caseStudy } = project;
  const { summary, result, screenshots = [] } = caseStudy;
  const picture = image ?? screenshots[0];

  return (
    <li
      className={`zx-reveal overflow-hidden rounded-2xl border ${
        wide
          ? "md:grid md:grid-cols-[2fr_3fr]"
          : "md:max-lg:grid md:max-lg:grid-cols-[2fr_3fr]"
      } ${t.card}`}
    >
      {picture && (
        <div
          className={`flex h-72 justify-center overflow-hidden bg-[#E4DAF7] pt-8 ${
            wide ? "md:h-full md:pb-8" : "md:max-lg:h-full"
          }`}
        >
          <img
            {...imageProps(picture.src)}
            sizes="192px"
            alt={picture.alt}
            loading="lazy"
            decoding="async"
            className={`h-auto w-48 self-start rounded-t-xl border border-black/10 ${
              wide ? "md:self-center md:rounded-xl" : ""
            }`}
          />
        </div>
      )}

      <div className="p-6 sm:p-7">
        {label && (
          <p className={`text-base font-medium ${t.accent}`}>{label}</p>
        )}
        <h3 className={`mt-1 text-2xl ${t.heading}`}>{name}</h3>
        <dl className={`mt-5 space-y-4 text-base leading-7 ${t.body}`}>
          {[
            ["Problem", summary.problem],
            ["Solution", summary.solution],
            ["Result", summary.result ?? result],
          ].map(([term, text]) => (
            <div key={term} className={MEASURE}>
              <dt className={`font-medium ${t.heading}`}>{term}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </li>
  );
}

export function ClosingCta({ title, text, button, tone }) {
  const t = TONES[tone];

  return (
    <section
      className={`border-b border-white/15 py-16 text-center sm:py-20 lg:py-24 ${GUTTER} ${t.section}`}
      aria-labelledby="cta-heading"
    >
      <div className={`zx-reveal ${CONTAINER}`}>
        <h2 id="cta-heading" className={t.heading} style={HEADING_STYLE}>
          {title}
        </h2>
        <p
          className={`mx-auto mb-8 mt-3 text-balance text-base leading-7 ${t.body} ${MEASURE}`}
        >
          {text}
        </p>
        <PrimaryButton to="/contact" tone={tone}>
          {button}
        </PrimaryButton>
      </div>
    </section>
  );
}
