import { useState, useEffect, useRef } from "react";
import { NavLink, Link } from "react-router-dom";
import zegenxLogo from "../../assets/logo.png";

// const navLinks = [
//   { label: "Home", to: "/" },
//   { label: "Our Story", to: "/our-story" },
//   { label: "Work", to: "/work" },
//   { label: "Our Services", to: "/services" },
// ];

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Work", to: "/work" },
  { label: "Industry", to: "/industry" },
  { label: "Insights", to: "/insights" },
  { label: "Our Story", to: "/our-story" },
];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  // useEffect(() => {
  //   const onScroll = () => {
  //     const currentY = window.scrollY;

  //     setScrolled(currentY > 20);

  //     // Don't hide while the mobile menu is open
  //     if (!open) {
  //       if (currentY > lastScrollY.current && currentY > 120) {
  //         setHidden(true); // scrolling down
  //       } else {
  //         setHidden(false); // scrolling up
  //       }
  //     }

  //     lastScrollY.current = currentY;
  //   };

  //   window.addEventListener("scroll", onScroll, { passive: true });
  //   return () => window.removeEventListener("scroll", onScroll);
  // }, [open]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    // <nav
    //   className={`fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 md:px-8 lg:px-14 pt-5 pb-3 transition-all duration-500 ease-in-out ${
    //     scrolled
    //       ? "bg-[#1a0533]/85 backdrop-blur-md shadow-lg shadow-black/20"
    //       : "bg-transparent"
    //   } ${hidden ? "-translate-y-full" : "translate-y-0"}`}
    // >

    <nav
      className={`fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 md:px-8 lg:px-14 pt-5 pb-3 transition-all duration-500 ${
        scrolled
          ? "bg-[#1a0533]/85 backdrop-blur-md shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      {/* Divider — fixed position, never shifts */}
      <div
        className={`border-t-2 transition-colors duration-500 ${
          scrolled ? "border-white/30" : "border-white/80"
        }`}
      />
      <div className="flex items-center justify-between py-2 sm:py-2">
        {/* Logo */}
        <Link
          to="/"
          className="group flex items-center gap-2 sm:gap-3 shrink-0"
          aria-label="ZeGenX home"
          onClick={() => setOpen(false)}
        >
          <img
            src={zegenxLogo}
            alt="ZeGenX"
            className="h-9 sm:h-10 md:h-12 lg:h-14 w-auto select-none transition-transform duration-300 ease-out group-hover:scale-105"
            draggable={false}
          />
          <span
            className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] leading-none transition-transform duration-300 ease-out group-hover:scale-[1.02]"
            style={{
              fontFamily: "var(--font-Jedira)",
              letterSpacing: "-0.02em",
            }}
          >
            ZeGenx
          </span>
        </Link>

        {/* Nav links — desktop */}
        <ul className="hidden md:flex items-center gap-8 lg:gap-11">
          {navLinks.map((link) => (
            <li key={link.label}>
              <NavLink
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `relative py-1 text-sm lg:text-[0.95rem] transition-colors duration-200 hover:text-white group ${
                    isActive
                      ? "text-white font-semibold"
                      : "text-white/90 font-normal"
                  }`
                }
                style={{ fontFamily: "var(--font-sans)" }}
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      className={`absolute left-0 -bottom-0.5 h-[1.5px] bg-white transition-all duration-300 ease-out ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* CTA (desktop) */}
        <Link
          to="/contact"
          className="hidden md:inline-block bg-white text-[#1a0533] text-sm font-medium px-5 lg:px-6 py-2.5 lg:py-2 rounded-full hover:bg-white/90 hover:scale-105 active:scale-95 transition-all duration-200 shadow-sm"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          Schedule a call
        </Link>

        {/* Mobile hamburger / close */}
        <button
          className="md:hidden text-white relative w-8 h-8 flex items-center justify-center"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`absolute h-0.5 w-6 bg-white rounded-full transition-all duration-300 ease-out ${
              open ? "rotate-45" : "-translate-y-1.5"
            }`}
          />
          <span
            className={`absolute h-0.5 w-6 bg-white rounded-full transition-all duration-300 ease-out ${
              open ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`absolute h-0.5 w-6 bg-white rounded-full transition-all duration-300 ease-out ${
              open ? "-rotate-45" : "translate-y-1.5"
            }`}
          />
        </button>
      </div>

      {/* Divider */}
      <div
        className={`mt-1 border-t-2 transition-colors duration-500 ${
          scrolled ? "border-white/30" : "border-white/80"
        }`}
      />

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          open ? "max-h-96 mt-4 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul
          className="flex flex-col gap-1 rounded-2xl p-3"
          style={{ backgroundColor: "rgba(13,0,22,0.9)" }}
        >
          {navLinks.map((link, i) => (
            <li
              key={link.label}
              className="transition-all duration-300"
              style={{
                transitionDelay: open ? `${i * 60}ms` : "0ms",
                opacity: open ? 1 : 0,
                transform: open ? "translateX(0)" : "translateX(-8px)",
              }}
            >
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
              className="block text-center bg-white text-[#1a0533] text-sm font-medium px-6 py-3 rounded-full hover:bg-white/90 active:scale-95 transition-all duration-200"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Schedule a call
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
