import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { testimonials } from "../../data/clientProof";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7B24C] focus-visible:ring-offset-2";

const ARROW_CLASS = `inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#23004F]/20 bg-white text-[#23004F] transition-colors enabled:hover:bg-[#23004F] enabled:hover:text-white disabled:opacity-35 ${FOCUS_RING}`;

const getInitials = (name) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");

function TestimonialCard({ testimonial }) {
  const { quote, name, role, company, photo, rating } = testimonial;
  const position = [role, company].filter(Boolean).join(", ");

  return (
    <figure className="flex h-full flex-col rounded-2xl border border-[#23004F]/10 bg-white p-6 sm:p-7">
      <Quote
        size={28}
        className="shrink-0 fill-[#EDE6FB] text-[#7A4FCC]"
        strokeWidth={1.5}
        aria-hidden="true"
      />

      {rating > 0 && (
        <div
          role="img"
          aria-label={`Rated ${rating} out of 5`}
          className="mt-4 flex gap-1"
        >
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              size={16}
              aria-hidden="true"
              className={
                star <= Math.round(rating)
                  ? "fill-[#E7B24C] text-[#E7B24C]"
                  : "text-gray-300"
              }
            />
          ))}
        </div>
      )}

      <blockquote className="mb-6 mt-4 text-base leading-7 text-[#676767]">
        {quote}
      </blockquote>

      <figcaption className="mt-auto flex items-center gap-3 border-t border-[#23004F]/10 pt-5">
        {photo ? (
          <img
            src={photo}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-11 w-11 shrink-0 rounded-full object-cover"
          />
        ) : (
          <span
            aria-hidden="true"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EDE6FB] text-sm font-medium text-[#23004F]"
          >
            {getInitials(name)}
          </span>
        )}
        <span className="min-w-0">
          <span className="block text-base font-medium text-black">{name}</span>
          {position && (
            <span className="block text-sm text-[#676767]">{position}</span>
          )}
        </span>
      </figcaption>
    </figure>
  );
}

// Three cards on desktop, two on tablet, one on mobile. Swipe, or use the
// arrows below the cards, when there are more than fit.
export function TestimonialCards({ items }) {
  const trackRef = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  useEffect(() => {
    const track = trackRef.current;

    const updateEdges = () => {
      const start = track.scrollLeft < 4;
      const end = track.scrollLeft + track.clientWidth > track.scrollWidth - 4;
      setEdges((prev) =>
        prev.start === start && prev.end === end ? prev : { start, end },
      );
    };

    // Also runs once as soon as it starts observing.
    const observer = new ResizeObserver(updateEdges);
    observer.observe(track);
    track.addEventListener("scroll", updateEdges, { passive: true });

    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", updateEdges);
    };
  }, []);

  const move = (direction) => {
    const track = trackRef.current;
    track.scrollBy({ left: direction * track.clientWidth });
  };

  const scrollable = !(edges.start && edges.end);

  return (
    <>
      <ul
        ref={trackRef}
        tabIndex={scrollable ? 0 : undefined}
        aria-label="Client testimonials"
        className={`flex snap-x snap-mandatory gap-5 overflow-x-auto rounded-2xl [scrollbar-width:none] motion-safe:scroll-smooth [&::-webkit-scrollbar]:hidden ${FOCUS_RING}`}
      >
        {items.map((testimonial, index) => (
          <li
            key={index}
            className="w-full shrink-0 snap-start sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"
          >
            <TestimonialCard testimonial={testimonial} />
          </li>
        ))}
      </ul>

      {scrollable && (
        <div className="mt-6 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => move(-1)}
            disabled={edges.start}
            aria-label="Previous testimonials"
            className={ARROW_CLASS}
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            disabled={edges.end}
            aria-label="Next testimonials"
            className={ARROW_CLASS}
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      )}
    </>
  );
}

// Hidden until there are testimonials to show (see src/data/clientProof.js).
export default function TestimonialsSection() {
  if (testimonials.length === 0) return null;

  return (
    <section
      className="w-full px-5 py-14 sm:px-8 md:px-14"
      aria-labelledby="testimonials-heading"
      style={{ fontFamily: "var(--font-sans)" }}
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2
            id="testimonials-heading"
            className="mb-3 text-black"
            style={{
              fontWeight: 400,
              fontSize: "clamp(26px, 5vw, 40px)",
              lineHeight: 1.1,
            }}
          >
            What our clients say
          </h2>
          <p className="text-base leading-7 text-[#676767]">
            Feedback from the businesses we&apos;ve worked with.
          </p>
        </div>

        <TestimonialCards items={testimonials} />
      </div>
    </section>
  );
}
