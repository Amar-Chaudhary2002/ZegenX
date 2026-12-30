import { Link } from "react-router-dom";
import { engagementModels } from "../../data/delivery";

// Ways to start working with ZeGenX. Used on the homepage and the Work page.
export default function EngagementSection({ className = "" }) {
  return (
    <section
      className={`w-full px-5 sm:px-8 md:px-14 lg:px-20 py-14 md:py-20 ${className}`}
      aria-labelledby="engagement-heading"
      style={{ fontFamily: "var(--font-sans)" }}
    >
      <div className="max-w-7xl mx-auto">
        <h2
          id="engagement-heading"
          className="text-black"
          style={{ fontSize: "clamp(26px, 4vw, 40px)", lineHeight: 1.1 }}
        >
          Ways to work with us
        </h2>
        <p className="mt-3 mb-10 max-w-2xl text-base leading-7 text-[#676767]">
          Start with a conversation, then choose the arrangement that fits your
          project.
        </p>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {engagementModels.map((model) => (
            <li
              key={model.title}
              className="flex flex-col rounded-2xl border border-[#23004F]/10 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(35,0,79,0.45)]"
            >
              <h3 className="text-xl font-semibold text-[#23004F]">
                {model.title}
              </h3>
              <p className="mt-2 text-sm font-medium leading-6 text-black">
                {model.bestFor}
              </p>
              <p className="mt-3 text-base leading-6 text-[#676767]">
                {model.text}
              </p>
            </li>
          ))}
        </ul>

        <Link
          to="/contact"
          className="mt-10 inline-flex items-center rounded-full bg-black px-7 py-3 text-[15px] font-medium text-white transition-colors duration-200 hover:bg-[#23004F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7B24C] focus-visible:ring-offset-2"
        >
          Book a discovery call
        </Link>
      </div>
    </section>
  );
}
