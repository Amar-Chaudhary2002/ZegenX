import { useState } from "react";
import { Link } from "react-router-dom";

// Shared type scale — fixed size on every screen.
const BODY_PX = "16px";
const BTN_PX = "15px";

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

export default function FaqSection() {
  const [openFaq, setOpenFaq] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaq((current) => (current === index ? -1 : index));
  };

  return (
    <section
      className="
        px-4
        sm:px-8
        md:px-14
        lg:px-20
        pt-8
        pb-12
        sm:pt-10
        sm:pb-14
        md:pt-12
        md:pb-20
      "
      aria-labelledby="faq-heading"
    >
      <div
        className="
          max-w-7xl
          mx-auto
          grid
          grid-cols-1
          lg:grid-cols-2
          gap-6
          sm:gap-10
          lg:gap-16
          items-start
        "
      >
        {/* =================================================
            LEFT: TITLE + CTA
        ================================================== */}

        <div
          className="
            rounded-[10px]
            bg-[#D776FF33]
            p-7
            sm:p-9
            flex
            flex-col
          "
        >
          <h2
            id="faq-heading"
            className="
              text-black
              text-2xl
              sm:text-3xl
              md:text-4xl
              leading-snug
              mb-8
            "
            style={{
              fontFamily: "var(--font-Helvetica Neue)",
            }}
          >
            Frequently Asked Questions
          </h2>

          {/* CTA card */}
          <div
            className="
              rounded-[10px]
              p-6
              sm:p-7
            "
            style={{
              backgroundColor: "#23004F",
            }}
          >
            <h3
              className="
                text-white
                text-lg
                sm:text-xl
                font-semibold
                mb-2
              "
              style={{
                fontFamily: "var(--font-Helvetica Neue)",
              }}
            >
              Do you have any other thoughts?
            </h3>

            <p
              className="
                text-white/80
                leading-6
                mb-6
              "
              style={{
                fontFamily: "var(--font-Helvetica Neue)",
                fontSize: BODY_PX,
              }}
            >
              Get in touch with our experts to discuss your requirements, clear
              your questions, and plan your next digital project.
            </p>

            <Link
              to="/contact"
              className="
                inline-block
                bg-white
                text-[#23004F]
                font-medium
                px-6
                py-2.5
                rounded-full
                hover:bg-white/90
                transition-colors
                duration-200
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-white
                focus-visible:ring-offset-2
                focus-visible:ring-offset-[#23004F]
              "
              style={{
                fontFamily: "var(--font-Helvetica Neue)",
                fontSize: BTN_PX,
              }}
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* =================================================
            RIGHT: FAQ ACCORDION
        ================================================== */}

        <div className="flex flex-col" aria-label="Frequently asked questions">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;

            const isList = Array.isArray(faq.a);

            const isLast = index === faqs.length - 1;

            const answerId = `faq-answer-${index}`;

            const questionId = `faq-question-${index}`;

            return (
              <div
                key={faq.q}
                className={isLast ? "" : "border-b border-gray-200"}
              >
                {/* -----------------------------------------
                    Question button
                ------------------------------------------ */}

                <h3 className="m-0">
                  <button
                    id={questionId}
                    type="button"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    className="
                      w-full
                      flex
                      items-center
                      justify-between
                      gap-4
                      py-5
                      text-left
                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-[#23004F]
                      focus-visible:ring-offset-2
                      rounded-sm
                    "
                  >
                    <span
                      className="
                        text-black
                        font-medium
                        min-w-0
                      "
                      style={{
                        fontFamily: "var(--font-Helvetica Neue)",
                        fontSize: BODY_PX,
                      }}
                    >
                      {faq.q}
                    </span>

                    <span
                      className="
                        flex
                        h-5
                        w-5
                        flex-shrink-0
                        items-center
                        justify-center
                        rounded-full
                        border
                        border-[#23004F]
                        text-[#23004F]
                        text-[15px]
                        font-normal
                        leading-none
                      "
                      aria-hidden="true"
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                </h3>

                {/* -----------------------------------------
                    Answer
                ------------------------------------------ */}

                <div
                  id={answerId}
                  role="region"
                  aria-labelledby={questionId}
                  className={`
                    overflow-hidden
                    transition-all
                    duration-300
                    ${
                      isOpen
                        ? isList
                          ? "max-h-60 pb-5"
                          : "max-h-40 pb-5"
                        : "max-h-0"
                    }
                  `}
                >
                  {isList ? (
                    <ul
                      className="
                        pr-4
                        space-y-2
                      "
                    >
                      {faq.a.map((point) => (
                        <li
                          key={point}
                          className="
                              text-[#676767]
                              leading-6
                              flex
                              gap-2
                            "
                          style={{
                            fontFamily: "var(--font-Helvetica Neue)",
                            fontSize: BODY_PX,
                          }}
                        >
                          <span
                            className="
                                text-[#23004F]
                                flex-shrink-0
                              "
                            aria-hidden="true"
                          >
                            •
                          </span>

                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p
                      className="
                        text-[#676767]
                        leading-6
                        pr-4
                      "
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
