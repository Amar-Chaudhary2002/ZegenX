const services = [
  {
    title: "UI/UX",
    description:
      "We design digital experiences that feel natural and enjoyable, making it easier for your customers to connect with your brand while helping your business grow with confidence.",
    bg: "#FFFDF4",
  },
  {
    title: "Web Development",
    description:
      "We build fast, secure, and responsive websites designed to perform beautifully on every device, giving your visitors a smooth experience that inspires confidence and action",
    bg: "#FFE3F1",
  },
  {
    title: "Digital Branding",
    description:
      "Your brand tells a story. We create memorable identities that reflect your values, connect with your audience, and leave a lasting impression wherever your business appears.",
    bg: "#FFF69E",
  },
  {
    title: "Social Media",
    description:
      "We help your brand start meaningful conversations through creative content and smart strategies that grow your audience, build trust, and turn followers into loyal customers.",
    bg: "#FFBFA3",
  },
  {
    title: "SEO Optimization",
    description:
      "We help your business get found by the right audience through practical SEO strategies that improve search rankings, increase organic traffic, and support long-term business growth",
    bg: "#D8FFA5",
  },
  {
    title: "AI Solutions",
    description:
      "We help businesses use AI to automate everyday tasks, gain valuable insights, and make smarter decisions, so you can save time, improve efficiency, and focus on sustainable growth.",
    bg: "#DEF6FF",
  },
  {
    title: "App Development",
    description:
      "Every great app starts with a great idea. We transform your vision into a reliable, user-friendly mobile application that people enjoy using and businesses trust to grow.",
    bg: "#FFE6CF",
  },
  {
    title: "E-Commerce",
    description:
      "Your online store should work as hard as you do. We build secure, high-performing eCommerce websites that make shopping effortless and turn visitors into loyal customers",
    bg: "#E9D9FE",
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
      <section className="bg-white w-full px-5 sm:px-8 md:px-14 py-10 sm:py-12 md:py-14">
        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <h2
              className="text-black mb-2"
              style={{
                fontFamily: '"Helvetica Neue", sans-serif',
                fontWeight: 400,
                fontStyle: "normal",
                fontSize: "clamp(24px, 6vw, 40px)",
                lineHeight: "1.1",
                letterSpacing: "0",
              }}
            >
              Explore all the services
            </h2>
            <p
              className="text-[#676767] text-sm max-w-2xl mb-0 md:mb-2"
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

        {/* Responsive grid: 1 col on phones, 2 on small tablets, 3 on tablets/laptops, 4 on large screens */}
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {services.map((service, i) => (
            <div
              key={i}
              className="rounded-[12px] p-5 flex flex-col justify-end min-h-[180px] sm:min-h-[220px] md:min-h-[260px]"
              style={{ backgroundColor: service.bg }}
            >
              <h3
                className="text-black font-medium text-base md:text-lg mb-2"
                style={{ fontFamily: "var(--font-sans)" }}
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
      <section className="bg-white w-full px-5 sm:px-8 md:px-14 py-10 sm:py-12 md:py-14 border-t border-gray-100">
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8 lg:gap-10">
          {/* Left: headline + description */}
          <div className="w-full lg:w-[35%]">
            <h2
              className="text-black mb-3 sm:mb-4"
              style={{
                fontFamily: '"Helvetica Neue", sans-serif',
                fontWeight: 400,
                fontStyle: "normal",
                fontSize: "clamp(22px, 5vw, 38px)",
                lineHeight: "1.2",
                letterSpacing: "0.5px",
              }}
            >
              ZeGenX – Empowering Brands with Creativity and Technology.
            </h2>
            <p
              className="text-[#676767] text-sm max-w-2xl mb-0"
              style={{
                fontFamily: "var(--font-sans)",
                letterSpacing: "0.2px",
                lineHeight: "1.5",
              }}
            >
              ZeGenX is a next-generation marketing and IT company helping
              brands build powerful digital identities, scalable tech solutions,
              and high-performing online experiences. From branding and UI/UX to
              development, SEO, and digital growth.
            </p>
          </div>

          {/* Right: 4 stats */}
          <div className="w-full flex-1 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-6">
            {stats.map((stat, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <span
                  className="text-black font-medium mb-1"
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "clamp(26px, 5vw, 44px)",
                    lineHeight: 1,
                  }}
                >
                  {stat.value}
                </span>
                <span
                  className="text-[#676767] text-xs text-center leading-relaxed whitespace-pre-line"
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
