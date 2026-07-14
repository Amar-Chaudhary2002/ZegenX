import {
  Wifi,
  Flag,
  Diamond,
  Snowflake,
  CircleDot,
  Sparkles,
} from "lucide-react";
import casaImg from "../../assets/casaImg.webp";
import techImg from "../../assets/tech.webp";
import img1 from "../../assets/img-1.webp";
import img2 from "../../assets/img-2.webp";
import img3 from "../../assets/img-3.webp";

const logos = [
  { name: "Logoipsum", icon: Wifi },
  { name: "Logoipsum", icon: CircleDot },
  { name: "Logoipsum", icon: Flag },
  { name: "LOOO", icon: Sparkles },
  { name: "Logoipsum", icon: Diamond },
  { name: "Logoipsum", icon: Snowflake },
  { name: "Logoipsum", icon: Wifi },
  { name: "Logoipsum", icon: CircleDot },
  { name: "Logoipsum", icon: Flag },
  { name: "Logoipsum", icon: Diamond },
];

export default function BrandSection() {
  return (
    <section className="bg-white w-full overflow-hidden">
      {/* ── 1. Collaborating text ── */}
      <div className="text-center pt-16 pb-8 px-6">
        <p
          className="text-black text-lg md:text-xl"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          Collaborating with global industry leaders
        </p>
      </div>

      {/* ── 2. Marquee ── */}
      <div className="relative w-full overflow-hidden border-y border-gray-200 py-5">
        <div
          className="flex gap-12 w-max"
          style={{ animation: "marquee 20s linear infinite" }}
        >
          {[...logos, ...logos].map((logo, i) => {
            const Icon = logo.icon;
            return (
              <span
                key={i}
                className="text-black font-semibold text-sm md:text-base whitespace-nowrap flex items-center gap-2"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                <Icon size={16} strokeWidth={2} />
                {logo.name}
              </span>
            );
          })}
        </div>
      </div>

      {/* ── 3. Big headline + tech image ── */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-20 py-16 flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1">
          <h2
            className="text-[#1a0235] leading-[1.0]"
            style={{
              fontFamily: "var(--font-garamond)",
              fontWeight: 500,
              fontSize: "clamp(48px, 7vw, 100px)",
              letterSpacing: "-0.03em",
            }}
          >
            Building your Brand's future
          </h2>
        </div>
        <div className="flex-1">
          <img
            src={techImg}
            alt="Tech"
            className="w-full h-[250px] md:h-[350px] object-cover"
          />
        </div>
      </div>

      {/* ── 4. Bottom: casaImg + text + 3 images ── */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-20 pb-20 flex flex-col md:flex-row items-stretch gap-10">
        {/* Left: casa image */}
        <div className="flex-[1.1] md:flex-[1.5]">
          <img
            src={casaImg}
            alt="Casa"
            className="w-full h-[100px] md:h-[280px] object-cover"
          />
        </div>

        {/* Center: text + button, images row sits at the bottom of this column */}
        <div className="flex-[1.4] flex flex-col justify-between gap-6 py-4">
          <p
            className="text-gray-700 text-sm md:text-base leading-relaxed"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            Experience the purity your family deserves. From home essentials to
            bulk water needs, we've got you covered. Delivered fresh, fast, and
            with trusted quality. Experience the purity your family deserves.
            From home essentials to bulk water needs, we've got you covered.
            Delivered fresh, fast. Experience the purity your family deserves.
          </p>

          <div className="flex flex-row items-end justify-between gap-4">
            <button
              className="bg-[#0a0a0a] text-white text-sm font-medium
                         px-5 py-2.5 rounded-full hover:bg-black/80 transition-colors duration-200 whitespace-nowrap"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Know More About Us
            </button>

            {/* Right: 3 images in a row, bottom-aligned with the button */}
            <div className="flex flex-row gap-3">
              {[img1, img3, img2].map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`project ${i + 1}`}
                  className="w-[90px] h-[100px] md:w-[110px] md:h-[130px] object-cover rounded-sm"
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
