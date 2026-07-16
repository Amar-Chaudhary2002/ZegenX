// src/components/sections/CaseStudiesSection.jsx
import coinbaseImg from "../../assets/case-coinbase.webp";
import cocaColaImg from "../../assets/case-cocacola.webp";
import dribbbleImg from "../../assets/case-dribbble.webp";
import pepsiImg from "../../assets/case-pepsi.webp";
import oppoImg from "../../assets/case-oppo.webp";

const cases = [
  {
    brand: "coinbase",
    value: "50 hrs",
    label: "Saved Per Project",
    img: coinbaseImg,
  },
  {
    brand: "Coca-Cola",
    value: "10x",
    label: "Faster Productivity",
    img: cocaColaImg,
  },
  {
    brand: "dribbble",
    value: "40%",
    label: "Reduced Revision Rounds",
    img: dribbbleImg,
  },
  {
    brand: "pepsi",
    value: "5+",
    label: "Teams Collaborations",
    img: pepsiImg,
  },
  {
    brand: "oppo",
    value: "3x",
    label: "Project Turnaround Time",
    img: oppoImg,
  },
];

export default function CaseStudiesSection() {
  return (
    <section className="w-full box-border overflow-x-hidden px-4 sm:px-6 md:px-10 lg:px-16 py-14 md:py-20">
      <div className="w-full max-w-7xl mx-auto">
        {/* Heading */}

        <h2
          className="text-black mb-3 text-center"
          style={{
            fontFamily: '"Helvetica Neue", sans-serif',
            fontWeight: 400,
            fontStyle: "normal",
            fontSize: "clamp(28px, 4vw, 40px)",
            lineHeight: "1",
            letterSpacing: "0",
          }}
        >
          Trusted By leaders from various industries
        </h2>
        <p
          className="text-[#676767] text-sm text-center max-w-2xl mx-auto mb-10 px-2"
          style={{ fontFamily: "var(--font-Helvetica Neue)" }}
        >
          At ZeGenX, we merge creativity, technology, and strategy to build
          futuristic brand experiences that help businesses grow, stand out, and
          scale in the modern digital world.
        </p>

        {/* Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
          {cases.map((c) => (
            <div
              key={c.brand}
              className="relative min-w-0 w-full rounded-[5px] overflow-hidden aspect-[3/4] flex flex-col justify-between p-4 md:p-5"
            >
              {/* Real background image per card */}
              <img
                src={c.img}
                alt={c.brand}
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
                draggable={false}
              />
              {/* Dark gradient overlay so text stays readable */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.05) 45%, rgba(0,0,0,0.15) 100%)",
                }}
              />

              {/* Brand */}
              <span
                className="relative z-10 text-white text-sm sm:text-base md:text-lg font-semibold truncate"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                {c.brand}
              </span>

              {/* Stat */}
              <div className="relative z-10 min-w-0">
                <p
                  className="text-white text-xl sm:text-2xl md:text-4xl font-semibold mb-1 break-words"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {c.value}
                </p>
                <p
                  className="text-white/80 text-[11px] sm:text-xs md:text-sm break-words"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {c.label}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Button */}
        <div className="flex justify-center mt-8 md:mt-10">
          <button
            className="bg-black text-white text-xs sm:text-sm font-medium px-5 py-2 sm:px-6 sm:py-2.5 rounded-full hover:bg-gray-900 transition-colors duration-200 whitespace-nowrap"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            View All Case Studies
          </button>
        </div>
      </div>
    </section>
  );
}
