import FaqList from "./FaqList";
import { PrimaryButton } from "./PageParts";
import { CONTAINER, GUTTER, HEADING_STYLE } from "./pageStyles";

const faqs = [
  {
    q: "What services does ZeGenX offer?",
    a: "ZeGenX provides web development, custom application development, AI solutions, automated testing, UI/UX design, ERP software development, LMS solutions, SEO, digital marketing, and other technology services.",
  },
  {
    q: "Do you work with startups and established businesses?",
    a: "Yes. We work with early-stage startups as well as established businesses, tailoring our technology, design, and digital marketing solutions to their goals, requirements, and stage of growth.",
  },
  {
    q: "Can ZeGenX handle both branding and development?",
    a: "Yes. We can support the digital journey from design and branding through website or application development, launch, and ongoing optimization, depending on the project's requirements.",
  },
  {
    q: "How long does it take to complete a project?",
    a: "Project timelines depend on the scope, features, complexity, and required integrations. Before development begins, we define the project requirements and share an expected timeline with the client.",
  },
  {
    q: "Do you provide ongoing support after project completion?",
    a: "Yes. We can provide ongoing maintenance, updates, technical assistance, optimization, and growth support after a project has been launched.",
  },
  {
    q: "Why choose ZeGenX?",
    a: [
      "Client-first approach tailored to your business goals.",
      "Creative design focused on clear and engaging digital experiences.",
      "Scalable technology built around your requirements.",
      "Transparent communication throughout the project.",
      "Technology and digital strategies focused on practical business outcomes.",
    ],
  },
];

function ContactCard({ className }) {
  return (
    <div className={`rounded-2xl bg-[#23004F] p-6 sm:p-7 ${className}`}>
      <h3 className="text-xl font-medium text-white">Still have questions?</h3>
      <p className="mb-6 mt-2 text-base leading-7 text-white/80">
        Get in touch with our experts to discuss your requirements, clear your
        questions, and plan your next digital project.
      </p>
      <PrimaryButton to="/contact" tone="dark">
        Contact Us
      </PrimaryButton>
    </div>
  );
}

export default function FaqSection() {
  return (
    <section
      className={`py-12 sm:py-16 ${GUTTER}`}
      aria-labelledby="faq-heading"
      style={{ fontFamily: "var(--font-sans)" }}
    >
      <div
        className={`grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16 ${CONTAINER}`}
      >
        {/* Stays in view beside the questions on desktop, below the navbar. */}
        <div className="self-start lg:sticky lg:top-28">
          <h2
            id="faq-heading"
            className="text-balance text-black"
            style={HEADING_STYLE}
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-base leading-7 text-[#4B4B57]">
            Quick answers about our services, timelines and support.
          </p>
          <ContactCard className="mt-8 hidden lg:block" />
        </div>

        <FaqList faqs={faqs} />

        {/* The same card, placed after the questions on tablet and mobile, so
            the keyboard order matches what is on screen at every size. */}
        <ContactCard className="lg:hidden" />
      </div>
    </section>
  );
}
