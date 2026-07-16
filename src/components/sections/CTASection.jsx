import exeImg from "../../assets/exe-img.webp";

export default function CTASection() {
  return (
    <section
      className="relative w-full overflow-hidden pt-4 md:pt-6 h-[420px] sm:h-[640px] md:h-screen"
      style={{ backgroundColor: "#eeeaf6" }}
    >
      {/* Wave line image — object-contain keeps the full curve visible, never cropped */}
      <img
        src={exeImg}
        alt="wave"
        className="absolute top-20 md:top-20 left-0 right-0 bottom-0 w-full h-[calc(100%-5rem)] object-contain object-bottom"
      />

      {/* Text — top left */}
      <div className="relative z-10 px-6 sm:px-8 md:px-14 pt-10 sm:pt-12 md:pt-14 max-w-md">
        <h2
          className="text-black mb-3 sm:mb-4"
          style={{
            fontFamily: '"Helvetica Neue", sans-serif',
            fontWeight: 400,
            fontStyle: "normal",
            fontSize: "clamp(26px, 5vw, 40px)",
            lineHeight: "1.1",
            letterSpacing: "0",
          }}
        >
          Explore all the services
        </h2>
        <p
          className="text-[#676767] text-sm max-w-2xl mx-auto mb-8 sm:mb-10"
          style={{ fontFamily: "var(--font-Helvetica Neue)" }}
        >
          Discover a range of premium picks—explore our categories and find what
          suits your needs the best
        </p>
        <button
          className="bg-[#0a0a0a] text-white text-xs sm:text-sm font-medium px-5 py-2.5 sm:px-6 sm:py-3
                     rounded-full hover:bg-black/80 transition-colors duration-200"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          Get In Touch Now
        </button>
      </div>
    </section>
  );
}
