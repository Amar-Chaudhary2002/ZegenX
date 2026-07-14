// src/components/sections/FaqSection.jsx
import { useState } from "react";
import { Link } from "react-router-dom";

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
];

export default function FaqSection() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section className="px-6 sm:px-8 md:px-14 lg:px-20 py-14 md:py-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
        {/* Left: title card + CTA card */}
        <div className="rounded-3xl bg-[#D776FF33] p-7 sm:p-9">
          <h2
            className="text-gray-900 text-2xl sm:text-3xl md:text-4xl leading-snug mb-8"
            style={{ fontFamily: "var(--font-garamond)" }}
          >
            Frequently Asked Questions
          </h2>

          <div
            className="rounded-2xl p-6 sm:p-7"
            style={{ backgroundColor: "#23004F" }}
          >
            <h3
              className="text-white text-lg sm:text-xl font-semibold mb-2"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Do you have any other thoughts?
            </h3>
            <p
              className="text-white/55 text-sm leading-6 mb-6"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Get in touch with our experts to clear doubts, ensuring safety and
              efficiency for your next project.
            </p>
            <Link
              to="/contact"
              className="inline-block bg-white text-[#23004F] text-sm font-medium px-6 py-2.5 rounded-full hover:bg-white/90 transition-colors duration-200"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Right: accordion */}
        <div className="flex flex-col">
          {faqs.map((faq, i) => {
            const isOpen = openFaq === i;
            return (
              <div key={faq.q} className="border-b border-gray-200">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : i)}
                  className="w-full flex items-center justify-between gap-4 py-5 text-left"
                >
                  <span
                    className="text-gray-900 text-sm sm:text-base font-medium"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    {faq.q}
                  </span>
                  <span
                    className={`flex-shrink-0 w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-40 pb-5" : "max-h-0"}`}
                >
                  <p
                    className="text-gray-500 text-sm leading-6 pr-4"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    {faq.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
