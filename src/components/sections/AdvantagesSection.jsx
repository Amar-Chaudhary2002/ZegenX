import {
  Building2,
  CodeXml,
  Lightbulb,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { IconBadge, PrimaryButton } from "./PageParts";
import { CONTAINER, GUTTER, HEADING_STYLE, MEASURE } from "./pageStyles";

const advantages = [
  {
    icon: CodeXml,
    title: "Software Development",
    description:
      "We build scalable websites, applications, and digital products around your business goals, combining reliable technology with practical user experiences.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable Technology",
    description:
      "Our solutions are built with a focus on performance, maintainability, and dependable technology, so your digital products can support long-term growth.",
  },
  {
    icon: Lightbulb,
    title: "IT Consulting",
    description:
      "Get practical technology guidance to choose the right tools, improve digital workflows, and turn business requirements into effective technology solutions.",
  },
  {
    icon: Building2,
    title: "Multi-Industry Expertise",
    description:
      "We work across different business domains and adapt our technology, design, and digital strategies to the specific needs of each organization.",
  },
  {
    icon: Sparkles,
    title: "AI-Powered Solutions",
    description:
      "We help businesses use AI and intelligent automation to streamline processes, improve productivity, and create smarter digital experiences.",
  },
];

export default function AdvantagesSection() {
  return (
    <section
      className={`py-12 sm:py-16 ${GUTTER}`}
      aria-labelledby="advantages-heading"
      style={{ fontFamily: "var(--font-sans)" }}
    >
      <div
        className={`grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16 ${CONTAINER}`}
      >
        {/* Stays in view beside the cards on desktop, below the fixed navbar. */}
        <div className="self-start lg:sticky lg:top-28">
          <h2
            id="advantages-heading"
            className="text-balance text-black"
            style={HEADING_STYLE}
          >
            Why Businesses Choose ZeGenX
          </h2>
          <p
            className={`mb-8 mt-3 text-base leading-7 text-[#4B4B57] ${MEASURE}`}
          >
            At ZeGenX, we combine creativity, technology, and strategy to build
            digital solutions that help businesses grow, improve customer
            experiences, and scale with confidence.
          </p>
          <PrimaryButton to="/contact" tone="light">
            Schedule a call
          </PrimaryButton>
        </div>

        <ol className="grid gap-5">
          {advantages.map(({ icon, title, description }, index) => (
            <li
              key={title}
              className="zx-reveal flex flex-col gap-5 rounded-2xl border border-[#23004F]/10 bg-white p-6 shadow-sm transition-[translate,box-shadow,border-color] duration-300 hover:border-[#E7B24C] hover:shadow-[0_16px_32px_-16px_rgba(35,0,79,0.35)] motion-safe:hover:-translate-y-1 motion-reduce:transition-none sm:flex-row sm:p-7"
            >
              <IconBadge icon={icon} />
              <div>
                <h3 className="text-xl font-medium text-black">
                  <span className="mr-3 tabular-nums text-[#6B3FC0]">
                    {index + 1}
                  </span>
                  {title}
                </h3>
                <p
                  className={`mt-2 text-base leading-7 text-[#4B4B57] ${MEASURE}`}
                >
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
