import { clients, caseStudies } from "../../data/clientProof";

function CaseStudy({ client }) {
  const { problem, solution, tech = [], result, screenshot, url } =
    client.caseStudy;

  return (
    <article className="overflow-hidden rounded-3xl border border-[#23004F]/10 bg-white">
      {screenshot && (
        <img
          src={screenshot}
          alt={`${client.name} project screenshot`}
          loading="lazy"
          decoding="async"
          className="w-full aspect-video object-cover object-top"
        />
      )}

      <div className="p-6 sm:p-8">
        <h3 className="text-2xl text-black">{client.name}</h3>

        <dl className="mt-5 space-y-4 text-base leading-6 text-[#676767]">
          <div>
            <dt className="font-semibold text-black">The problem</dt>
            <dd className="mt-1">{problem}</dd>
          </div>
          <div>
            <dt className="font-semibold text-black">What we built</dt>
            <dd className="mt-1">{solution}</dd>
          </div>
          {tech.length > 0 && (
            <div>
              <dt className="font-semibold text-black">Technology</dt>
              <dd className="mt-1">{tech.join(", ")}</dd>
            </div>
          )}
          <div>
            <dt className="font-semibold text-black">The result</dt>
            <dd className="mt-1">{result}</dd>
          </div>
        </dl>

        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block font-medium text-[#23004F] underline underline-offset-4"
          >
            Visit {client.name}
          </a>
        )}
      </div>
    </article>
  );
}

// Named clients, plus full case studies once they are filled in
// (see src/data/clientProof.js).
export default function ClientWorkSection() {
  return (
    <section
      id="clients"
      className="w-full bg-white px-5 sm:px-8 md:px-14 lg:px-20 py-16 sm:py-20 scroll-mt-24"
      aria-labelledby="clients-heading"
      style={{ fontFamily: "var(--font-sans)" }}
    >
      <div className="max-w-7xl mx-auto">
        <h2
          id="clients-heading"
          className="text-black mb-10"
          style={{ fontSize: "clamp(26px, 4vw, 40px)", lineHeight: 1.1 }}
        >
          Clients we have worked with
        </h2>

        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {clients.map((client) => (
            <li
              key={client.name}
              className="flex flex-col items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5"
            >
              <img
                src={client.logo}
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

        {caseStudies.length > 0 && (
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {caseStudies.map((client) => (
              <CaseStudy key={client.name} client={client} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
