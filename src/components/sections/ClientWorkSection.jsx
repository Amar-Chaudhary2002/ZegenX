import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { imageProps } from "../../utils/image";
import { clients, caseStudies } from "../../data/clientProof";

const SCREENSHOTS_SHOWN = 3;

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7B24C] focus-visible:ring-offset-2";

const headingStyle = {
  fontWeight: 400,
  fontSize: "clamp(26px, 4vw, 40px)",
  lineHeight: 1.1,
  letterSpacing: "-0.02em",
};

// Turns **text** into bold.
function RichText({ text }) {
  return text
    .split("**")
    .map((part, index) =>
      index % 2 === 1 ? (
        <strong key={index} className="font-semibold text-black">
          {part}
        </strong>
      ) : (
        part
      ),
    );
}

function BulletList({ items }) {
  return (
    <ul className="list-disc space-y-1.5 pl-5 marker:text-[#7A4FCC]">
      {items.map((item) => (
        <li key={item}>
          <RichText text={item} />
        </li>
      ))}
    </ul>
  );
}

// One block of a longer case study (see `content` in clientProof.js).
function ContentBlock({ block }) {
  if (typeof block === "string") {
    return (
      <p className="mt-3">
        <RichText text={block} />
      </p>
    );
  }

  if (block.heading) {
    return (
      <h4 className="mt-10 text-xl font-medium leading-7 text-black">
        {block.heading}
      </h4>
    );
  }

  if (block.subheading) {
    return (
      <h5 className="mt-7 text-lg font-medium text-black">
        {block.subheading}
      </h5>
    );
  }

  if (block.lines) {
    return (
      <div className="mt-5 space-y-1">
        {block.lines.map((line) => (
          <p key={line}>
            <RichText text={line} />
          </p>
        ))}
      </div>
    );
  }

  if (block.list) {
    return (
      <div className="mt-3">
        <BulletList items={block.list} />
      </div>
    );
  }

  const { head, rows } = block.table;

  return (
    <div className="mt-5 overflow-x-auto rounded-2xl border border-[#23004F]/10">
      <table className="w-full text-left text-[15px] leading-6">
        <thead className="bg-[#EDE6FB] text-[#23004F]">
          <tr>
            {head.map((cell) => (
              <th key={cell} scope="col" className="px-4 py-3 font-medium">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-t border-[#23004F]/10 align-top">
              {row.map((cell) => (
                <td key={cell} className="w-1/2 px-4 py-3">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Three screenshots at a time. Swipe, or use the arrows, to see the rest.
function Screenshots({ name, screenshots }) {
  const trackRef = useRef(null);
  const hasMore = screenshots.length > SCREENSHOTS_SHOWN;
  const [edges, setEdges] = useState({ start: true, end: !hasMore });

  const updateEdges = () => {
    const { scrollLeft, clientWidth, scrollWidth } = trackRef.current;
    const start = scrollLeft < 4;
    const end = scrollLeft + clientWidth > scrollWidth - 4;
    setEdges((prev) =>
      prev.start === start && prev.end === end ? prev : { start, end },
    );
  };

  const move = (direction) => {
    const track = trackRef.current;
    track.scrollBy({ left: direction * track.clientWidth });
  };

  const arrowClass = `inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#23004F]/20 bg-white text-[#23004F] transition-colors enabled:hover:bg-[#23004F] enabled:hover:text-white disabled:opacity-35 ${FOCUS_RING}`;

  return (
    <div className="rounded-3xl bg-[#F7F4FC] p-4 sm:p-6">
      <ul
        ref={trackRef}
        onScroll={updateEdges}
        tabIndex={hasMore ? 0 : undefined}
        aria-label={`${name} screenshots`}
        className={`flex snap-x snap-mandatory gap-3 overflow-x-auto rounded-xl [scrollbar-width:none] motion-safe:scroll-smooth sm:gap-4 [&::-webkit-scrollbar]:hidden ${FOCUS_RING}`}
      >
        {screenshots.map(({ src, alt }) => (
          <li
            key={src.src}
            className="w-[calc((100%-1.5rem)/3)] shrink-0 snap-start sm:w-[calc((100%-2rem)/3)]"
          >
            <img
              {...imageProps(src)}
              sizes="(min-width: 1024px) 215px, 30vw"
              alt={alt}
              loading="lazy"
              decoding="async"
              className="h-auto w-full rounded-lg border border-black/10 sm:rounded-xl"
            />
          </li>
        ))}
      </ul>

      {hasMore && (
        <div className="mt-4 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => move(-1)}
            disabled={edges.start}
            aria-label={`Previous ${name} screenshots`}
            className={arrowClass}
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            disabled={edges.end}
            aria-label={`Next ${name} screenshots`}
            className={arrowClass}
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

function CaseStudy({ client, flipped }) {
  const {
    title = client.name,
    label,
    content = [],
    overview,
    problem,
    solution,
    features = [],
    result,
    screenshot,
    screenshots = [],
    url,
  } = client.caseStudy;

  const hasMedia = screenshots.length > 0 || Boolean(screenshot);

  const sections = [
    ["Overview", overview],
    ["The challenge", problem],
    ["Our solution", solution],
    ["Key features", features.length > 0 && features],
    ["The result", result],
  ].filter(([, text]) => text);

  let columns = "";
  if (hasMedia) {
    columns = flipped ? "lg:grid-cols-[7fr_5fr]" : "lg:grid-cols-[5fr_7fr]";
  }

  return (
    <article className={`grid items-start gap-8 lg:gap-14 ${columns}`}>
      <div
        className={`min-w-0 text-base leading-6 text-[#676767] ${
          flipped ? "lg:order-2" : ""
        }`}
      >
        {label && (
          <p className="mb-3 text-sm font-medium text-[#7A4FCC]">{label}</p>
        )}
        <h3
          className="text-black"
          style={{
            fontWeight: 400,
            fontSize: "clamp(24px, 3vw, 32px)",
            lineHeight: 1.15,
            letterSpacing: "-0.015em",
          }}
        >
          {title}
        </h3>

        {content.map((block, index) => (
          <ContentBlock key={index} block={block} />
        ))}

        {sections.length > 0 && (
          <dl className="mt-7 space-y-6">
            {sections.map(([heading, text]) => (
              <div key={heading}>
                <dt className="text-lg font-medium text-black">{heading}</dt>
                <dd className="mt-2">
                  {Array.isArray(text) ? <BulletList items={text} /> : text}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-block font-medium text-[#23004F] underline underline-offset-4"
          >
            Visit {client.name}
          </a>
        )}
      </div>

      {hasMedia && (
        <div
          className={`min-w-0 lg:sticky lg:top-28 ${
            flipped ? "lg:order-1" : ""
          }`}
        >
          {screenshots.length > 0 ? (
            <Screenshots name={client.name} screenshots={screenshots} />
          ) : (
            <img
              {...imageProps(screenshot)}
              sizes="(min-width: 1024px) 50vw, calc(100vw - 40px)"
              alt={`${client.name} project screenshot`}
              loading="lazy"
              decoding="async"
              className="h-auto w-full rounded-3xl border border-black/10"
            />
          )}
        </div>
      )}
    </article>
  );
}

// Case studies, then client logos (see src/data/clientProof.js).
export default function ClientWorkSection() {
  return (
    <>
      {caseStudies.length > 0 && (
        <section
          id="case-studies"
          className="w-full bg-white px-5 py-14 sm:px-8 sm:py-20 md:px-14 lg:px-20"
          aria-labelledby="case-studies-heading"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          <div className="mx-auto max-w-7xl">
            <h2
              id="case-studies-heading"
              className="mb-10 text-black sm:mb-14"
              style={headingStyle}
            >
              Case studies
            </h2>
            <div className="space-y-16 lg:space-y-24">
              {caseStudies.map((client, index) => (
                <CaseStudy
                  key={client.name}
                  client={client}
                  flipped={index % 2 === 1}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <section
        id="clients"
        className="w-full bg-[#F7F4FC] px-5 py-14 sm:px-8 sm:py-20 md:px-14 lg:px-20"
        aria-labelledby="clients-heading"
        style={{ fontFamily: "var(--font-sans)" }}
      >
        <div className="mx-auto max-w-7xl">
          <h2
            id="clients-heading"
            className="mb-10 text-black"
            style={headingStyle}
          >
            Clients we have worked with
          </h2>

          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {clients.map((client) => (
              <li
                key={client.name}
                className="flex flex-col items-center gap-4 rounded-2xl border border-[#23004F]/10 bg-white p-5"
              >
                <img
                  {...imageProps(client.logo)}
                  sizes="240px"
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-24 w-full object-contain"
                />
                <span className="text-base font-medium text-black">
                  {client.name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
