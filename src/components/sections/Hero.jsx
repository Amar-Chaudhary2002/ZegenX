import heroBg from "../../assets/hero-bg.webp";

export default function Hero() {
  return (
    <section
      className="relative w-full h-screen flex flex-col"
      style={{
        backgroundImage: `
          linear-gradient(180deg, rgba(13,0,22,0.6) 0%, rgba(31,2,53,0.6) 91.7%, rgba(72,2,124,0.6) 100%),
          url(${heroBg})
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center flex-1 px-8 md:px-16 lg:px-20 pt-32 pb-16">
        {/* Headline — LEFT */}
        <h1
          className="text-white font-normal leading-[1.0] tracking-[-0.01em] mb-8
                     text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[96px]
                     max-w-5xl mx-auto text-center"
          style={{ fontFamily: "var(--font-garamond)" }}
        >
          We're A Creative Agency
        </h1>

        {/* Subtext + buttons — CENTER */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto w-full">
          <p
            className="text-white/80 text-sm md:text-base leading-relaxed mb-8"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            Delightable is a virtual concierge that helps beauty brands create
            smarter, more personal shopping experiences, by turning product
            discovery into insightful, human-centred conversations that drive
            data-driven decisions.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <button
              className="bg-white text-[#1a0533] text-sm font-medium px-8 py-3.5 rounded-full
                         hover:bg-white/90 transition-colors duration-200 whitespace-nowrap"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Know More About Us
            </button>

            <button
              className="border border-white/70 text-white text-sm font-medium px-8 py-3.5 rounded-full
                         hover:bg-white/10 transition-colors duration-200 whitespace-nowrap"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Know More About Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
