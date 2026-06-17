import casaImg from "../../assets/casaImg.webp";

const features = [
  {
    title: "Software Development",
    description:
      "You get insights from millions of respondents, including consumers and B2B",
  },
  {
    title: "Validated Accuracy",
    description:
      "100% verified data that ensures every decision is taken on facts and not guesswork.",
  },
  {
    title: "IT Consulting",
    description: "Strategic technology guidance to support business growth.",
  },
  {
    title: "Multi-Industry Expertise",
    description:
      "From automotive to healthcare and retail to finance, you get insights specifically tailored.",
  },
  {
    title: "AI-Powered Analytics",
    description:
      "Identify trends before they peak with real-time AI-powered analytics that give you.",
  },
];

export default function AdvantagesSection() {
  return (
    <section className="bg-white w-full px-8 md:px-14 py-14">
      {/* ── Title + subtitle ── */}
      <div className="text-center mb-8 max-w-2xl mx-auto">
        <h2
          className="text-black mb-3"
          style={{
            fontFamily: "var(--font-garamond)",
            fontWeight: 500,
            fontSize: "clamp(28px, 3vw, 44px)",
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
          }}
        >
          Advantages You Get
        </h2>
        <p
          className="text-gray-500 text-sm leading-relaxed"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          At ZeGenX, we merge creativity, technology, and strategy to build
          futuristic brand experiences that help businesses grow, stand out, and
          scale in the modern digital world.
        </p>
      </div>

      {/* ── Full-width image with text overlay ── */}
      <div className="relative w-full rounded-xl overflow-hidden mb-10">
        <img
          src={casaImg}
          alt="Advantages"
          className="w-full object-cover"
          style={{ height: "clamp(320px, 45vw, 500px)" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.80) 0%, rgba(0,0,0,0.0) 55%)",
          }}
        />
        <p
          className="absolute bottom-6 left-6 right-6 text-white text-sm md:text-base leading-relaxed"
          style={{ fontFamily: "var(--font-sans)", color: "#FFFFFF" }}
        >
          To become a trusted technology partner that enables businesses of all
          sizes to innovate, adapt, and thrive in an increasingly digital world.
        </p>
      </div>

      {/* ── 5 features — always horizontal row with dividers ── */}
      <div className="flex flex-row items-start pt-8 border-t border-gray-100 overflow-x-auto">
        {features.map((f, i) => (
          <div
            key={i}
            className="flex flex-col items-center text-center gap-2 px-6 flex-1 min-w-[160px]"
            style={{
              borderLeft: i !== 0 ? "1px solid #e5e7eb" : "none",
            }}
          >
            <h3
              className="text-black text-sm md:text-base font-medium"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              {f.title}
            </h3>
            <p
              className="text-gray-500 text-xs leading-relaxed"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              {f.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
