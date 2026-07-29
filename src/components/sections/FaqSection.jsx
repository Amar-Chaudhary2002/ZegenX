// src/components/sections/FaqSection.jsx
import { useState } from "react";
import { Link } from "react-router-dom";

// Shared type scale — fixed size on every screen. Font families untouched.
const BODY_PX = "16px"; // descriptions, questions, answers, list items
const BTN_PX = "15px"; // button

const faqs = [
  {
    q: "What services does ZeGenX offer?",
    a: "We provide branding, website development, UI/UX design, SEO, digital marketing, social media management, and custom IT solutions.",
  },
  {
    q: "Do you work with startups and established businesses?",
    a: "Yes. We partner with early-stage startups as well as established brands, tailoring our approach to fit each stage of growth.",
  },
  {
    q: "Can ZeGenX handle both branding and development?",
    a: "Absolutely. We handle the full journey from brand identity and design through to development, launch, and ongoing optimization.",
  },
  {
    q: "How long does it take to complete a project?",
    a: "Timelines depend on scope, but most projects run between 3 and 10 weeks. We share a clear schedule before we begin.",
  },
  {
    q: "Do you provide ongoing support after project completion?",
    a: "Yes. We offer maintenance, updates, and growth support packages so your product keeps performing after launch.",
  },
  {
    q: "Why choose ZeGenX?",
    a: [
      "Client-first approach tailored to your business goals.",
      "Creative design that leaves a lasting impression.",
      "Scalable technology built for future growth.",
      "Transparent communication throughout every project.",
      "Results-driven strategies focused on measurable business success.",
    ],
  },
];

export default function FaqSection() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section className="px-4 sm:px-8 md:px-14 lg:px-20 pt-8 pb-12 sm:pt-10 sm:pb-14 md:pt-12 md:pb-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 lg:gap-16 items-start">
        {/* Left: title card + CTA card */}
        <div className="rounded-[10px] bg-[#D776FF33] p-7 sm:p-9 flex flex-col">
          <h2
            className="text-black text-2xl sm:text-3xl md:text-4xl leading-snug mb-8"
            style={{ fontFamily: "var(--font-Helvetica Neue)" }}
          >
            Frequently Asked Questions
          </h2>

          <div
            className="rounded-[10px] p-6 sm:p-7"
            style={{ backgroundColor: "#23004F" }}
          >
            <h3
              className="text-white text-lg sm:text-xl font-semibold mb-2"
              style={{ fontFamily: "var(--font-Helvetica Neue)" }}
            >
              Do you have any other thoughts?
            </h3>
            <p
              className="text-white/80 leading-6 mb-6"
              style={{
                fontFamily: "var(--font-Helvetica Neue)",
                fontSize: BODY_PX,
              }}
            >
              Get in touch with our experts to clear doubts, ensuring safety and
              efficiency for your next project.
            </p>
            <Link
              to="/contact"
              className="inline-block bg-white text-[#23004F] font-medium px-6 py-2.5 rounded-full hover:bg-white/90 transition-colors duration-200"
              style={{
                fontFamily: "var(--font-Helvetica Neue)",
                fontSize: BTN_PX,
              }}
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Right: accordion */}
        <div className="flex flex-col">
          {faqs.map((faq, i) => {
            const isOpen = openFaq === i;
            const isList = Array.isArray(faq.a);

            const isLast = i === faqs.length - 1;

            return (
              <div
                key={faq.q}
                className={isLast ? "" : "border-b border-gray-200"}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : i)}
                  className="w-full flex items-center justify-between gap-4 py-5 text-left"
                >
                  <span
                    className="text-black font-medium min-w-0"
                    style={{
                      fontFamily: "var(--font-Helvetica Neue)",
                      fontSize: BODY_PX,
                    }}
                  >
                    {faq.q}
                  </span>
                  <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border border-[#23004F] text-[#23004F] text-[15px] font-normal leading-none">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen
                      ? isList
                        ? "max-h-60 pb-5"
                        : "max-h-40 pb-5"
                      : "max-h-0"
                  }`}
                >
                  {isList ? (
                    <ul className="pr-4 space-y-2">
                      {faq.a.map((point) => (
                        <li
                          key={point}
                          className="text-[#676767] leading-6 flex gap-2"
                          style={{
                            fontFamily: "var(--font-Helvetica Neue)",
                            fontSize: BODY_PX,
                          }}
                        >
                          <span className="text-[#23004F] flex-shrink-0">
                            •
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p
                      className="text-[#676767] leading-6 pr-4"
                      style={{
                        fontFamily: "var(--font-Helvetica Neue)",
                        fontSize: BODY_PX,
                      }}
                    >
                      {faq.a}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
