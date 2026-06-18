const services = [
  {
    title: "UI/UX",
    description:
      "Designing intuitive, user-centered digital experiences that enhance engagement, improve usability, and leave a lasting impression on your audience.",
    bg: "#f5f5f0",
  },
  {
    title: "Web Development",
    description:
      "Creating modern, high-performance websites that combine functionality, scalability, and seamless user experiences to support your business goals.",
    bg: "#f9d6e8",
  },
  {
    title: "Digital Branding",
    description:
      "Building strong and memorable brand identities that communicate your values, strengthen customer trust, and differentiate you from competitors.",
    bg: "#fef7c3",
  },
  {
    title: "Social Media",
    description:
      "Helping brands connect with their audience through strategic content, creative campaigns, and meaningful engagement across social platforms.",
    bg: "#fddcb5",
  },
  {
    title: "SEO Optimization",
    description:
      "Helping brands grow through creative marketing, modern technology, and impactful digital experiences.",
    bg: "#d4edda",
  },
  {
    title: "AI Solutions",
    description:
      "Leveraging advanced artificial intelligence technologies to solve complex challenges, optimize decision-making & unlock new opportunities.",
    bg: "#d0eaf8",
  },
  {
    title: "App Development",
    description:
      "Building innovative mobile applications that combine intuitive design, powerful functionality, and reliable performance across devices.",
    bg: "#fef9c3",
  },
  {
    title: "E-Commerce",
    description:
      "Developing secure and conversion-focused online stores that deliver seamless shopping experiences and drive business growth.",
    bg: "#ede0f8",
  },
];

const stats = [
  { value: "120+", label: "Creative Projects\nDelivered" },
  { value: "98%", label: "Client\nSatisfaction Rate" },
  { value: "50+", label: "Brands Scaled\nDigitally" },
  { value: "24/7", label: "Creative & Tech\nSupport" },
];

export default function ServicesSection() {
  return (
    <>
      {/* ── Services Section ── */}
      <section className="bg-white w-full px-8 md:px-14 py-14">
        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8">
          <div>
            <h2
              className="text-black mb-2"
              style={{
                fontFamily: "var(--font-garamond)",
                fontWeight: 500,
                fontSize: "clamp(28px, 3.5vw, 48px)",
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
              }}
            >
              Explore all the services
            </h2>
            <p
              className="text-gray-500 text-sm max-w-xs leading-relaxed"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Discover a range of premium picks—explore our categories and find
              what suits your needs the best
            </p>
          </div>

          <button
            className="self-start md:self-auto bg-[#0a0a0a] text-white text-sm font-medium
                       px-6 py-2.5 rounded-full hover:bg-black/80 transition-colors duration-200 whitespace-nowrap"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            View All
          </button>
        </div>

        {/* 4×2 Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {services.map((service, i) => (
            <div
              key={i}
              className="rounded-xl p-5 flex flex-col justify-end min-h-[220px] md:min-h-[260px]"
              style={{ backgroundColor: service.bg }}
            >
              <h3
                className="text-black font-medium text-base md:text-lg mb-2"
                style={{ fontFamily: "var(--font-garamond)" }}
              >
                {service.title}
              </h3>
              <p
                className="text-gray-600 text-xs leading-relaxed"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Stats Section ── */}
      <section className="bg-white w-full px-8 md:px-14 py-14 border-t border-gray-100">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-10">
          {/* Left: headline + description */}
          <div className="md:w-[35%]">
            <h2
              className="text-black mb-3"
              style={{
                fontFamily: "var(--font-garamond)",
                fontWeight: 500,
                fontSize: "clamp(24px, 3vw, 42px)",
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
              }}
            >
              ZeGenX- where creativity meets technology.
            </h2>
            <p
              className="text-gray-500 text-sm leading-relaxed"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              ZeGenX is a next-generation marketing and IT company helping
              brands build powerful digital identities, scalable tech solutions,
              and high-performing online experiences. From branding and UI/UX to
              development, SEO, and digital growth.
            </p>
          </div>

          {/* Right: 4 stats */}
          <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-6 border-l border-gray-200 md:pl-10">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="flex flex-col items-center text-center border-r border-gray-200 last:border-r-0 px-4"
              >
                <span
                  className="text-black font-medium mb-1"
                  style={{
                    fontFamily: "var(--font-garamond)",
                    fontSize: "clamp(28px, 3vw, 44px)",
                    lineHeight: 1,
                  }}
                >
                  {stat.value}
                </span>
                <span
                  className="text-gray-500 text-xs text-center leading-relaxed whitespace-pre-line"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
