import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import zegenxLogo from "../../assets/zegenx-logo.webp";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Our Story", to: "/our-story" },
  { label: "Work", to: "/work" },
  { label: "Contact Us", to: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="absolute top-0 left-0 right-0 z-50 px-8 md:px-16 lg:px-18 pt-5 pb-3">
      <div className="py-2 border-t-2 border-white/80" />
      <div className="flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-1"
          aria-label="ZeGenX home"
          onClick={() => setOpen(false)}
        >
          <span
            className="text-white text-3xl sm:text-4xl"
            style={{
              fontFamily: "var(--font-garamond)",
              letterSpacing: "-0.02em",
            }}
          >
            ZeGen
          </span>
          <img
            src={zegenxLogo}
            alt="ZeGenX"
            className="h-5 md:h-6 w-auto select-none"
            draggable={false}
          />
        </Link>

        {/* Nav links — center (desktop) */}
        <ul className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <li key={link.label}>
              <NavLink
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `text-sm transition-all duration-200 hover:text-white ${
                    isActive
                      ? "text-white font-semibold"
                      : "text-white/90 font-normal"
                  }`
                }
                style={{ fontFamily: "var(--font-sans)" }}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* CTA (desktop) */}
        <Link
          to="/contact"
          className="hidden md:inline-block bg-white text-[#1a0533] text-sm font-medium px-6 py-2.5 rounded-full hover:bg-white/90 transition-colors duration-200"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          Contact Us
        </Link>

        {/* Mobile hamburger / close */}
        <button
          className="md:hidden text-white"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <line x1="6" y1="6" x2="18" y2="18" />
              <line x1="6" y1="18" x2="18" y2="6" />
            </svg>
          ) : (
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
          )}
        </button>
      </div>

      {/* Divider */}
      <div className="mt-3 border-t-2 border-white/80" />

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-96 mt-4 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul
          className="flex flex-col gap-1 rounded-2xl p-3"
          style={{ backgroundColor: "rgba(13,0,22,0.85)" }}
        >
          {navLinks.map((link) => (
            <li key={link.label}>
              <NavLink
                to={link.to}
                end={link.to === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-3 rounded-xl text-sm transition-colors ${
                    isActive
                      ? "text-white font-semibold bg-white/10"
                      : "text-white/90 font-normal hover:bg-white/5"
                  }`
                }
                style={{ fontFamily: "var(--font-sans)" }}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
          <li className="mt-1 px-1">
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="block text-center bg-white text-[#1a0533] text-sm font-medium px-6 py-3 rounded-full hover:bg-white/90 transition-colors"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Contact Us
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
