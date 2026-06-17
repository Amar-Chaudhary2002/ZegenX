export default function Navbar() {
  return (
    <nav className="absolute top-0 left-0 right-0 z-50 px-8 md:px-16 lg:px-18 pt-5 pb-3">
      <div className="py-2 border-t-2 border-white/80" />
      <div className="flex items-center justify-between">
        {/* Logo */}
        <span
          className="text-white text-xl md:text-2xl font-semibold tracking-tight"
          style={{ fontFamily: "var(--font-garamond)" }}
        >
          ZeGen<span className="font-light opacity-80">⊗</span>
        </span>

        {/* Nav links — center */}
        <ul className="hidden md:flex items-center gap-10">
          {["Home", "Our Story", "Work", "Contact Us"].map((link) => (
            <li key={link}>
              <a
                href="#"
                className="text-white/90 text-sm hover:text-white transition-colors duration-200"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button
          className="hidden md:block bg-white text-[#1a0533] text-sm font-medium
                     px-6 py-2.5 rounded-full hover:bg-white/90 transition-colors duration-200"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          Contact Us
        </button>

        {/* Mobile hamburger */}
        <button className="md:hidden text-white">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </div>

      {/* Divider */}
      <div className="mt-3 border-t-2 border-white/80" />
    </nav>
  );
}
