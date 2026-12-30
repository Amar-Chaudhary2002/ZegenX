import { team } from "../../data/clientProof";

// Hidden until real team members are added in src/data/clientProof.js.
export default function TeamSection() {
  if (team.length === 0) return null;

  return (
    <section
      className="px-6 sm:px-8 md:px-14 lg:px-20 pt-14 md:pt-20"
      aria-labelledby="team-heading"
      style={{ fontFamily: "var(--font-sans)" }}
    >
      <div className="max-w-7xl mx-auto">
        <h2
          id="team-heading"
          className="text-black mb-10"
          style={{ fontSize: "clamp(26px, 5vw, 40px)", lineHeight: 1.1 }}
        >
          Meet the team
        </h2>

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <li
              key={member.name}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white"
            >
              {member.photo && (
                <img
                  src={member.photo}
                  alt={member.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-square object-cover"
                />
              )}
              <div className="p-5">
                <h3 className="text-lg font-semibold text-black">
                  {member.name}
                </h3>
                <p className="text-sm text-[#23004F]">{member.role}</p>
                {member.bio && (
                  <p className="mt-3 text-base leading-6 text-[#676767]">
                    {member.bio}
                  </p>
                )}
                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on LinkedIn`}
                    className="mt-3 inline-block text-sm font-medium text-[#23004F] underline underline-offset-4"
                  >
                    LinkedIn
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
