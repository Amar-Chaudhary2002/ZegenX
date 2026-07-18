import React, { useState } from "react";

const services = [
  {
    title: "Website Design & Development",
    desc: "We design responsive, fast, and user-friendly websites that strengthen your online presence and convert visitors into customers.",
  },
  {
    title: "Search Engine Optimization (SEO)",
    desc: "We improve your website's visibility on search engines through technical optimization, keyword strategies, and high-quality content.",
  },
  {
    title: "Social Media Marketing",
    desc: "We create engaging content and targeted campaigns that help brands build awareness, increase engagement, and generate leads.",
  },
  {
    title: "Google & Meta Ads",
    desc: "Our performance marketing campaigns are optimized to maximize ROI through strategic targeting, compelling creatives, and continuous optimization.",
  },
  {
    title: "Branding & Creative Design",
    desc: "From logos and brand identity to marketing creatives, we help businesses establish a memorable and professional brand image.",
  },
  {
    title: "Content Marketing",
    desc: "We develop valuable, SEO-friendly content that informs, engages, and converts your target audience.",
  },
  {
    title: "Business Automation",
    desc: "We streamline business processes with smart digital solutions, helping organizations improve efficiency and productivity.",
  },
  {
    title: "IT Consulting & Digital Solutions",
    desc: "Our team provides customized technology solutions that support business growth, digital transformation, and long-term success.",
  },
];

export default function WorkSection() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section className="w-full bg-white px-5 sm:px-8 md:px-14 lg:px-20 py-16 sm:py-20 md:py-28">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[0.85fr_1.6fr] gap-10 lg:gap-16">
        {/* ── Left: sticky intro (trimmed — headline now lives in the hero) ── */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <span
            className="inline-block text-[#23004F] text-xs font-semibold uppercase tracking-[0.18em] mb-4"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            Capabilities
          </span>

          <h2
            className="text-black mb-4"
            style={{
              fontFamily: "var(--font-garamond)",
              fontWeight: 400,
              fontSize: "clamp(24px, 2.6vw, 32px)",
              lineHeight: "1.15",
              letterSpacing: "-0.01em",
            }}
          >
            Everything you need, under one roof.
          </h2>

          <p
            className="text-[#676767] text-sm leading-6 mb-8 max-w-sm"
            style={{ fontFamily: "var(--font-Helvetica Neue)" }}
          >
            Explore each service below &mdash; hover or tap a row for a closer
            look at how we approach it.
          </p>

          <p
            className="text-[#B3A6C7] text-xs tracking-wide"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            8 capabilities, one team
          </p>
        </div>

        {/* ── Right: interactive service list ── */}
        <div className="border-t border-gray-200">
          {services.map((service, i) => {
            const isActive = activeIndex === i;
            return (
              <div
                key={service.title}
                onMouseEnter={() => setActiveIndex(i)}
                onMouseLeave={() => setActiveIndex(null)}
                onClick={() => setActiveIndex(isActive ? null : i)}
                className="group relative border-b border-gray-200 cursor-pointer overflow-hidden"
              >
                {/* accent bar */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-0 h-full w-[3px] bg-[#23004F] transition-transform duration-300 ease-out motion-reduce:transition-none ${
                    isActive ? "scale-y-100" : "scale-y-0"
                  }`}
                  style={{ transformOrigin: "top" }}
                />

                {/* hover tint */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 bg-[#23004F] transition-opacity duration-300 motion-reduce:transition-none ${
                    isActive ? "opacity-[0.035]" : "opacity-0"
                  }`}
                />

                <div className="relative flex items-start sm:items-center justify-between gap-4 sm:gap-8 py-6 sm:py-7 pl-6 sm:pl-8 pr-4">
                  <div className="flex items-start sm:items-center gap-4 sm:gap-8 min-w-0">
                    <span
                      className={`text-xs tabular-nums tracking-widest pt-1 sm:pt-0 flex-shrink-0 transition-colors duration-300 ${
                        isActive ? "text-[#23004F]" : "text-gray-300"
                      }`}
                      style={{ fontFamily: "var(--font-sans)" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    <div className="min-w-0">
                      <h3
                        className={`text-lg sm:text-2xl transition-colors duration-300 ${
                          isActive ? "text-[#23004F]" : "text-black"
                        }`}
                        style={{
                          fontFamily: "var(--font-Helvetica Neue)",
                          fontWeight: 500,
                        }}
                      >
                        {service.title}
                      </h3>

                      <p
                        className={`text-[#676767] text-sm leading-6 max-w-lg overflow-hidden transition-all duration-300 ease-out motion-reduce:transition-none ${
                          isActive
                            ? "max-h-24 opacity-100 mt-2"
                            : "max-h-0 opacity-0 mt-0 sm:max-h-0"
                        }`}
                        style={{ fontFamily: "var(--font-Helvetica Neue)" }}
                      >
                        {service.desc}
                      </p>
                    </div>
                  </div>

                  <svg
                    className={`flex-shrink-0 transition-all duration-300 motion-reduce:transition-none ${
                      isActive
                        ? "opacity-100 translate-x-0 text-[#23004F]"
                        : "opacity-0 -translate-x-2 text-[#23004F]"
                    }`}
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
