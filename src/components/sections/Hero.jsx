const stats = [
  { value: "120+", label: "Projects Delivered" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "50+", label: "Brands Scaled" },
  { value: "24/7", label: "Creative Support" },
];

export default function Hero() {
  return (
    <section
      className="relative w-full min-h-[100svh] flex flex-col overflow-hidden"
      style={{ backgroundColor: "#0E1233" }}
    >
      {/* Diagonal amber panel — desktop only, carries an oversized ghost letterform */}
      <div
        className="hidden lg:block absolute top-0 right-0 h-full w-[42%] overflow-hidden"
        style={{
          backgroundColor: "#F2A93B",
          clipPath: "polygon(28% 0, 100% 0, 100% 100%, 0% 100%)",
        }}
      >
        <span
          aria-hidden="true"
          className="absolute -right-16 -bottom-24 select-none pointer-events-none"
          style={{
            fontFamily: "var(--font-garamond)",
            fontSize: "620px",
            lineHeight: 1,
            color: "#0E1233",
            opacity: 0.08,
          }}
        >
          Z
        </span>
      </div>

      {/* Soft amber wash top bar — mobile/tablet stand-in for the panel */}
      <div
        className="lg:hidden absolute top-0 left-0 w-full h-2"
        style={{ backgroundColor: "#F2A93B" }}
      />

      {/* Film grain for depth */}
      <div
        className="absolute inset-0 opacity-[0.06] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col justify-center max-w-7xl w-full mx-auto px-6 md:px-16 lg:px-20 pt-28 pb-20">
        <div className="max-w-2xl flex flex-col items-center text-center lg:items-start lg:text-left animate-hero-rise">
          {/* Monogram mark — small custom brand signature, no image dependency */}
          <div className="mb-8 flex items-center gap-3">
            <div
              className="w-11 h-11 rounded-full flex items-center justify-center border"
              style={{ borderColor: "#F2A93B" }}
            >
              <span
                className="text-lg"
                style={{ fontFamily: "var(--font-garamond)", color: "#F2A93B" }}
              >
                Z
              </span>
            </div>
            <span
              className="text-white/50 text-[11px] font-medium uppercase tracking-[0.25em]"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              ZeGenX Solutions
            </span>
          </div>

          {/* Headline */}
          <h1
            className="text-white font-normal leading-[1.05] tracking-[-0.01em] mb-6
                       text-[40px] sm:text-6xl md:text-7xl lg:text-[64px] xl:text-[74px]"
            style={{ fontFamily: "var(--font-garamond)" }}
          >
            Growth, built with{" "}
            <span style={{ color: "#F2A93B" }} className="italic">
              intention.
            </span>
          </h1>

          {/* Subtext — short */}
          <p
            className="text-white/70 text-sm md:text-base leading-relaxed mb-9 max-w-md"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            Technology and digital marketing, built around your business goals.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-16">
            <button
              className="text-[#0E1233] text-sm font-medium px-8 py-3.5 rounded-full
                         shadow-[0_8px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_10px_36px_rgba(0,0,0,0.4)]
                         hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap"
              style={{
                fontFamily: "var(--font-sans)",
                backgroundColor: "#F2A93B",
              }}
            >
              Get Started
            </button>

            <button
              className="border border-white/30 text-white text-sm font-medium px-8 py-3.5 rounded-full
                         hover:bg-white/10 hover:border-white/60 hover:-translate-y-0.5
                         transition-all duration-200 whitespace-nowrap"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              View Our Work
            </button>
          </div>

          {/* Stat strip — minimal horizontal row, distinct from a floating card */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-x-10 gap-y-5 pt-8 border-t border-white/10 w-full">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center lg:text-left">
                <span
                  className="block text-white font-medium mb-0.5"
                  style={{
                    fontFamily: "var(--font-garamond)",
                    fontSize: "clamp(22px, 2.4vw, 28px)",
                    lineHeight: 1,
                  }}
                >
                  {stat.value}
                </span>
                <span
                  className="block text-white/50 text-[11px] uppercase tracking-[0.1em]"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes heroRise {
          0%   { opacity: 0; transform: translateY(18px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-hero-rise {
          animation: heroRise 0.7s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-hero-rise {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
