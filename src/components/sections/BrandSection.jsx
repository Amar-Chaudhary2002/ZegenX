import { clients } from "../../data/clientProof";
import { headlineScreens } from "../../data/homeShowcase";
import { imageProps } from "../../utils/image";
import { PrimaryButton, SecondaryButton } from "./PageParts";
import { CONTAINER, GUTTER, HEADING_STYLE, MEASURE } from "./pageStyles";

// The logo files have very different shapes and amounts of empty space. These
// settings balance them on screen. A logo that is not listed here is fitted
// inside a white tile.
const LOGO_FIT = {
  VNK: { tile: "bg-[#00462F]", image: "h-full w-full object-contain scale-140" },
  FlowRich: { tile: "bg-white", image: "h-full w-full object-contain px-3" },
  Taviar: {
    tile: "bg-[#E5E9EA]",
    image: "h-full w-full object-contain scale-120",
  },
  QRChats: {
    tile: "bg-white",
    image: "h-24 w-24 object-contain",
    sizes: "96px",
  },
  // The clip hides a thin green line at the edge of the file.
  RedeemFly: {
    tile: "bg-white",
    image: "h-24 w-24 object-contain [clip-path:inset(2px_round_12px)]",
    sizes: "96px",
  },
};

const DEFAULT_FIT = {
  tile: "bg-white",
  image: "h-full w-full object-contain p-3",
};

function LogoRow() {
  return (
    <ul className="flex flex-wrap justify-center gap-4 lg:gap-5">
      {clients.map(({ name, logo }) => {
        const fit = LOGO_FIT[name] ?? DEFAULT_FIT;

        return (
          <li
            key={name}
            className="w-[calc((100%-1rem)/2)] md:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-5rem)/5)]"
          >
            <div
              className={`flex h-30 items-center justify-center overflow-hidden rounded-2xl border border-[#23004F]/10 ${fit.tile}`}
            >
              <img
                {...imageProps(logo)}
                sizes={fit.sizes ?? "240px"}
                alt=""
                loading="lazy"
                decoding="async"
                className={fit.image}
              />
            </div>
            <p className="mt-3 text-center text-base font-medium text-black">
              {name}
            </p>
          </li>
        );
      })}
    </ul>
  );
}

function PhoneRow() {
  return (
    <ul className="flex justify-center gap-4 rounded-2xl bg-[#E4DAF7] px-4 py-6 sm:gap-8 sm:px-6 lg:gap-4 lg:px-4 xl:gap-10">
      {headlineScreens.map(({ name, src, alt }) => (
        <li key={name} className="w-full max-w-36">
          <figure>
            <div className="rounded-xl bg-[#14082B] p-1 pt-2.5 shadow-[0_14px_28px_-14px_rgba(35,0,79,0.6)] sm:rounded-[1.1rem] sm:p-1.5 sm:pt-3.5">
              <img
                {...imageProps(src)}
                sizes="132px"
                alt={alt}
                loading="lazy"
                decoding="async"
                className="h-auto w-full rounded-lg sm:rounded-xl"
              />
            </div>
            <figcaption className="mt-3 text-center text-sm font-medium text-[#23004F] sm:text-base">
              {name}
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

// Logo row, headline and about block on the home page.
export default function BrandSection() {
  return (
    <div style={{ fontFamily: "var(--font-sans)" }}>
      <section
        className={`py-12 sm:py-16 ${GUTTER}`}
        aria-labelledby="brand-section-title"
      >
        <div className={CONTAINER}>
          <h2
            id="brand-section-title"
            className="mb-8 text-balance text-center text-black sm:mb-10"
            style={HEADING_STYLE}
          >
            Brands and products we&apos;ve worked on
          </h2>
          <LogoRow />
        </div>
      </section>

      <section
        className={`pb-12 sm:pb-16 ${GUTTER}`}
        aria-labelledby="brand-future-title"
      >
        <div
          className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-12 ${CONTAINER}`}
        >
          <div>
            <h2
              id="brand-future-title"
              className="text-balance text-[#23004F]"
              style={{
                fontFamily: "var(--font-garamond)",
                fontWeight: 500,
                fontSize: "clamp(38px, 5.5vw, 72px)",
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
              }}
            >
              Building your brand&apos;s future
            </h2>
            <p
              className={`mt-5 text-base leading-7 text-[#4B4B57] sm:text-lg ${MEASURE}`}
            >
              We design and build websites, apps and business software. Tell us
              your goal and we will help you plan the next step.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <PrimaryButton to="/contact" tone="light">
                Schedule a call
              </PrimaryButton>
              <SecondaryButton to="/work" tone="light">
                View our work
              </SecondaryButton>
            </div>
          </div>

          <PhoneRow />
        </div>
      </section>

      <section
        className={`pb-12 sm:pb-16 ${GUTTER}`}
        aria-label="About ZeGenX"
      >
        <div
          className={`flex flex-col items-start gap-6 rounded-2xl bg-[#23004F] p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12 ${CONTAINER}`}
        >
          <p
            className={`text-lg leading-relaxed text-white sm:text-xl sm:leading-relaxed ${MEASURE}`}
          >
            At ZeGenX, we transform ideas into impactful digital experiences
            through creative design, intelligent technology, and strategic
            solutions that help businesses grow, connect with customers, and
            stay ahead.
          </p>
          <div className="shrink-0">
            <PrimaryButton to="/our-story" tone="dark">
              Know More About Us
            </PrimaryButton>
          </div>
        </div>
      </section>
    </div>
  );
}
