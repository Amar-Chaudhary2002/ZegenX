import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronDown } from "lucide-react";

import services from "../../data/servicesData";
import { IconBadge } from "./PageParts";
import { CONTAINER, GUTTER, HEADING_STYLE, MEASURE } from "./pageStyles";

const VISIBLE_COUNT = 4;

// Largest tilt toward the mouse, in degrees.
const TILT = 5;

function ServiceCard({ service, index, isNew }) {
  const cardRef = useRef(null);

  const handleMouseMove = (event) => {
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    card.style.setProperty("--ry", `${x * TILT}deg`);
    card.style.setProperty("--rx", `${y * -TILT}deg`);
  };

  const handleMouseLeave = () => {
    cardRef.current.style.setProperty("--rx", "0deg");
    cardRef.current.style.setProperty("--ry", "0deg");
  };

  return (
    <Link
      ref={cardRef}
      to={`/services/${service.slug}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`zx-service-card group flex h-full flex-col rounded-2xl border border-[#23004F]/10 bg-white p-6 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#23004F] ${
        isNew ? "zx-service-new" : ""
      }`}
      style={
        isNew
          ? { animationDelay: `${(index % VISIBLE_COUNT) * 70}ms` }
          : undefined
      }
    >
      <span className="flex items-start justify-between">
        <IconBadge icon={service.icon} />
        <ArrowUpRight
          size={20}
          className="text-[#23004F] transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </span>

      <h3 className="mt-6 text-xl font-medium text-black">{service.name}</h3>
      <p className="mt-2 text-base leading-7 text-[#4B4B57]">
        {service.summary}
      </p>
    </Link>
  );
}

export default function ServicesSection({ defaultExpanded = false }) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  const visibleServices = expanded
    ? services
    : services.slice(0, VISIBLE_COUNT);

  return (
    <section
      className={`py-12 sm:py-16 ${GUTTER}`}
      aria-labelledby="services-heading"
      style={{ fontFamily: "var(--font-sans)" }}
    >
      <style>{`
        @keyframes zx-service-in {
          from { opacity: 0; transform: translateY(16px); }
        }

        .zx-service-card {
          transition: transform 0.25s ease-out, box-shadow 0.3s ease, border-color 0.3s ease;
        }

        .zx-service-new { animation: zx-service-in 0.45s ease-out backwards; }

        @media (hover: hover) and (pointer: fine) {
          .zx-service-card:hover {
            transform: perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translateY(-4px);
            border-color: rgba(231, 178, 76, 0.8);
            box-shadow: 0 20px 36px -18px rgba(35, 0, 79, 0.35);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .zx-service-card, .zx-service-card:hover { transform: none; transition: none; }
          .zx-service-new { animation: none; }
        }
      `}</style>

      <div className={CONTAINER}>
        <h2 id="services-heading" className="text-black" style={HEADING_STYLE}>
          Explore Our Services
        </h2>
        <p
          className={`mb-8 mt-3 text-base leading-7 text-[#4B4B57] sm:mb-10 ${MEASURE}`}
        >
          From technology and software development to design and digital
          marketing, we provide practical solutions that help businesses build,
          improve, and scale.
        </p>

        <ul
          id="services-grid"
          className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4"
        >
          {visibleServices.map((service, index) => (
            <li key={service.slug}>
              <ServiceCard
                service={service}
                index={index}
                isNew={expanded && index >= VISIBLE_COUNT}
              />
            </li>
          ))}
        </ul>

        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((previous) => !previous)}
            aria-expanded={expanded}
            aria-controls="services-grid"
            className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[#23004F]/40 px-7 py-3 text-base font-medium text-[#23004F] transition-colors hover:bg-[#23004F] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#23004F]"
          >
            {expanded ? "View Less" : "View More"}
            <ChevronDown
              size={16}
              className={`transition-transform duration-300 ${
                expanded ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
