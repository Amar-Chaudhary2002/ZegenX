// Team member cards for the Our Story page (see `team` in
// src/data/clientProof.js). The page hides the section while the list is empty.
export default function TeamSection({ members }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {members.map((member) => (
        <li
          key={member.name}
          className="overflow-hidden rounded-2xl border border-[#23004F]/10 bg-white"
        >
          {member.photo && (
            <img
              src={member.photo}
              alt={member.name}
              loading="lazy"
              decoding="async"
              className="aspect-square w-full object-cover"
            />
          )}
          <div className="p-6">
            <h3 className="text-xl font-medium text-black">{member.name}</h3>
            <p className="mt-1 text-base text-[#23004F]">{member.role}</p>
            {member.bio && (
              <p className="mt-3 text-base leading-7 text-[#4B4B57]">
                {member.bio}
              </p>
            )}
            {member.linkedin && (
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} on LinkedIn`}
                className="mt-3 inline-block rounded-sm text-base font-medium text-[#23004F] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#23004F]"
              >
                LinkedIn
              </a>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
