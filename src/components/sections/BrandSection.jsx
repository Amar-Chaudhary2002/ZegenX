import { Link } from "react-router-dom";

import casaImg from "../../assets/casaImg.webp";
import techImg from "../../assets/tech.webp";
import img1 from "../../assets/img-1.webp";
import img2 from "../../assets/img-2.webp";
import img3 from "../../assets/img-3.webp";

// Logos
import vnk from "../../assets/vnk.webp";
import flowrich from "../../assets/flowrich.webp";
import taviar from "../../assets/taviar.webp";
import qrchats from "../../assets/qrchats.webp";
import redeemfly from "../../assets/redeemfly.webp";

// Shared type scale — fixed size on every screen.
const BODY_PX = "16px";
const BTN_PX = "15px";

const logos = [
  {
    name: "VNK",
    logo: vnk,
  },
  {
    name: "FlowRich",
    logo: flowrich,
  },
  {
    name: "Taviar",
    logo: taviar,
  },
  {
    name: "QRChats",
    logo: qrchats,
  },
  {
    name: "RedeemFly",
    logo: redeemfly,
  },
];

const projectImages = [
  {
    src: img1,
    alt: "ZeGenX project showcase",
  },
  {
    src: img3,
    alt: "ZeGenX digital project showcase",
  },
  {
    src: img2,
    alt: "ZeGenX technology project showcase",
  },
];

export default function BrandSection() {
  return (
    <section
      className="w-full overflow-hidden"
      aria-labelledby="brand-section-title"
    >
      {/* -------------------------------------------------
          1. Collaboration heading
      -------------------------------------------------- */}
      <div className="px-4 sm:px-6 pt-12 sm:pt-16 pb-6 sm:pb-8">
        <h2
          id="brand-section-title"
          className="text-black mb-0 text-center"
          style={{
            fontFamily: '"Helvetica Neue", sans-serif',
            fontWeight: 400,
            fontStyle: "normal",
            fontSize: "clamp(24px, 6vw, 40px)",
            lineHeight: "1.1",
            letterSpacing: "0",
          }}
        >
          Collaborating with global industry leaders
        </h2>
      </div>

      {/* -------------------------------------------------
          2. Client / brand marquee

          The duplicated logo set creates a seamless loop.
          aria-hidden prevents duplicated animated content
          from being repeatedly announced by screen readers.
      -------------------------------------------------- */}
      <div
        className="relative w-full overflow-hidden border-y border-gray-200 py-4 sm:py-5"
        aria-label="Brands and businesses ZeGenX has collaborated with"
      >
        <div
          className="flex gap-10 sm:gap-14 md:gap-16 w-max"
          style={{
            animation: "marquee 20s linear infinite",
          }}
          aria-hidden="true"
        >
          {[...logos, ...logos, ...logos, ...logos].map((brand, index) => (
            <div
              key={`${brand.name}-${index}`}
              className="flex items-center gap-2.5 shrink-0"
            >
              <img
                src={brand.logo}
                alt=""
                width="40"
                height="36"
                loading="lazy"
                decoding="async"
                className="h-7 sm:h-8 md:h-9 w-auto max-w-[40px] object-contain shrink-0"
              />

              <span
                className="text-black font-medium whitespace-nowrap shrink-0"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: BODY_PX,
                }}
              >
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* -------------------------------------------------
          3. Brand growth headline + technology image
      -------------------------------------------------- */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-16 lg:px-20 py-12 sm:py-16 flex flex-col md:flex-row items-center gap-8 sm:gap-10">
        <div className="flex-1 w-full min-w-0">
          <h3
            className="text-[#23004F] leading-[1.0] text-center md:text-left"
            style={{
              fontFamily: "var(--font-garamond)",
              fontWeight: 500,
              fontSize: "clamp(38px, 7vw, 100px)",
              letterSpacing: "-0.03em",
              lineHeight: "1.2",
            }}
          >
            Building your brand&apos;s future
          </h3>
        </div>

        <div className="flex-1 w-full min-w-0">
          <img
            src={techImg}
            alt="Digital technology solutions supporting business growth"
            width="760"
            height="300"
            loading="lazy"
            decoding="async"
            className="w-full h-[170px] sm:h-[230px] md:h-[300px] object-cover rounded-sm"
          />
        </div>
      </div>

      {/* -------------------------------------------------
          4. Brand story + project imagery
      -------------------------------------------------- */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-16 lg:px-20 pb-16 sm:pb-20 flex flex-col md:flex-row items-stretch gap-8 sm:gap-10">
        {/* Left: supporting image */}
        <div className="flex-[1] md:flex-[1.3] min-w-0">
          <img
            src={casaImg}
            alt="ZeGenX digital experience and business project"
            width="760"
            height="500"
            loading="lazy"
            decoding="async"
            className="w-full h-[200px] sm:h-[260px] md:h-full object-cover rounded-[2px]"
          />
        </div>

        {/* Center: company description + CTA */}
        <div className="flex-[1.2] min-w-0 flex flex-col justify-between gap-5 py-0">
          <p
            className="text-[#676767] max-w-2xl mb-0"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: BODY_PX,
              lineHeight: "1.7",
            }}
          >
            At ZeGenX, we transform ideas into impactful digital experiences
            through creative design, intelligent technology, and strategic
            solutions that help businesses grow, connect with customers, and
            stay ahead.
          </p>

          <Link
            to="/our-story"
            className="mt-auto bg-[#0a0a0a] text-white font-medium
                       px-5 py-2.5 rounded-full hover:bg-black/80
                       transition-colors duration-200 whitespace-nowrap
                       self-start inline-flex items-center justify-center"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: BTN_PX,
            }}
          >
            Know More About Us
          </Link>
        </div>

        {/* Right: project thumbnails */}
        <div className="flex-[1] min-w-0 flex flex-col justify-end items-start md:items-end">
          <div
            className="flex flex-row gap-1 sm:gap-2 flex-nowrap"
            aria-label="Selected ZeGenX project examples"
          >
            {projectImages.map((image, index) => (
              <img
                key={`${image.alt}-${index}`}
                src={image.src}
                alt={image.alt}
                width="105"
                height="125"
                loading="lazy"
                decoding="async"
                className="w-[64px] h-[76px] xs:w-[80px] xs:h-[92px] sm:w-[90px] sm:h-[100px] md:w-[105px] md:h-[125px] object-cover rounded-[2px] shrink-0"
              />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }

          100% {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .brand-marquee {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}
