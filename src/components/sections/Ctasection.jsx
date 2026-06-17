import exeImg from "../../assets/exe-img.webp";

export default function CTASection() {
  return (
    <section
      className="relative w-full h-screen overflow-hidden"
      style={{ backgroundColor: "#eeeaf6" }}
    >
      {/* Wave line image — on top of bg color, full cover */}
      <img
        src={exeImg}
        alt="wave"
        className="absolute inset-0 w-full h-full"
        style={{
          objectFit: "cover",
          objectPosition: "center",
          mixBlendMode: "multiply",
        }}
      />

      {/* Text — top left */}
      <div className="relative z-10 px-8 md:px-14 pt-14 max-w-md">
        <h2
          className="text-black mb-4"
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
          className="text-gray-600 text-sm leading-relaxed mb-8"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          Discover a range of premium picks—explore our categories and find what
          suits your needs the best
        </p>
        <button
          className="bg-[#0a0a0a] text-white text-sm font-medium px-7 py-3.5 rounded-full
                     hover:bg-black/80 transition-colors duration-200"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          Get In Touch Now
        </button>
      </div>
    </section>
  );
}
