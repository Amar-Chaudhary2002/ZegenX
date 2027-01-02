import { useState, useEffect, useRef } from "react";
import { NavLink, Link } from "react-router-dom";

import zegenxLogo from "../../assets/zegenx-logo.webp";

// ============================================================
// PRIMARY NAVIGATION
// ============================================================

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Services" },
  { label: "Work", to: "/work" },
  { label: "Industry", to: "/industry" },
  { label: "Blogs", to: "/insights" },
  { label: "Our Story", to: "/our-story" },
];

// ============================================================
// SERVICES
// ============================================================

const services = [
  {
    title: "AI Development Services",
    desc: "Custom AI solutions, automation, and intelligent applications",
    to: "/services/ai-development-services",
  },
  {
    title: "Automated Testing",
    desc: "QA automation, end-to-end testing, and continuous quality",
    to: "/services/automated-testing",
  },
  {
    title: "Custom App Development",
    desc: "Android, iOS, and scalable mobile applications",
    to: "/services/custom-app-development",
  },
  {
    title: "Design Services",
    desc: "UI/UX, website, mobile app, and product design",
    to: "/services/design-services",
  },
  {
    title: "Digital Marketing",
    desc: "SEO, performance marketing, and social media",
    to: "/services/digital-marketing-services",
  },
  {
    title: "ERP Software Development",
    desc: "Custom ERP solutions for business operations",
    to: "/services/erp-software-development",
  },
  {
    title: "LMS Solutions",
    desc: "Custom learning management systems and platforms",
    to: "/services/lms-solution",
  },
  {
    title: "Web Development Services",
    desc: "Business websites, e-commerce, and web applications",
    to: "/services/web-development-services",
  },
];

// ============================================================
// SERVICE ICON
// ============================================================

function ServiceIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-5 h-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z" />
    </svg>
  );
}

// ============================================================
// NAVBAR
// ============================================================

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const closeTimer = useRef(null);

  // ==========================================================
  // SCROLL STATE
  // ==========================================================

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // ==========================================================
  // CLEANUP DROPDOWN TIMER
  // ==========================================================

  useEffect(() => {
    return () => {
      if (closeTimer.current) {
        clearTimeout(closeTimer.current);
      }
    };
  }, []);

  // ==========================================================
  // DESKTOP SERVICES DROPDOWN
  // ==========================================================

  const handleServicesEnter = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
    }

    setServicesOpen(true);
  };

  const handleServicesLeave = () => {
    closeTimer.current = setTimeout(() => {
      setServicesOpen(false);
    }, 150);
  };

  const closeDesktopServices = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
    }

    setServicesOpen(false);
  };

  // ==========================================================
  // MOBILE MENU
  // ==========================================================

  const closeMobileMenu = () => {
    setOpen(false);
    setMobileServicesOpen(false);
  };

  const toggleMobileMenu = () => {
    setOpen((current) => {
      const nextState = !current;

      if (!nextState) {
        setMobileServicesOpen(false);
      }

      return nextState;
    });
  };

  // ==========================================================
  // RENDER
  // ==========================================================

  return (
    <nav
      aria-label="Primary navigation"
      className={`zx-nav fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 md:px-8 lg:px-14 pt-1 pb-1 backdrop-blur-md transition-all duration-500 ${
        scrolled
          ? "bg-white/97 shadow-[0_6px_24px_rgba(14,18,51,0.08)]"
          : "bg-white/95 shadow-none"
      }`}
    >
      {/* ======================================================
          BRAND ACCENT
          ====================================================== */}

      <div
        className="h-0.75 w-full transition-opacity duration-500"
        style={{
          background:
            "linear-gradient(90deg, #F2A93B 0%, #F2C878 55%, transparent 100%)",
          opacity: scrolled ? 1 : 0.7,
        }}
        aria-hidden="true"
      />

      {/* ======================================================
          MAIN NAVBAR ROW
          ====================================================== */}

      <div className="flex items-center justify-between py-2 sm:py-2">
        {/* ====================================================
            LOGO
            ==================================================== */}

        <Link
          to="/"
          className="group flex items-center gap-2 sm:gap-3 shrink-0"
          aria-label="ZeGenX home"
          onClick={() => {
            closeDesktopServices();
            closeMobileMenu();
          }}
        >
          <img
            src={zegenxLogo}
            alt="ZeGenX"
            className="h-9 sm:h-10 lg:h-11 w-auto rounded-lg select-none transition-transform duration-300 ease-out group-hover:scale-105"
            draggable={false}
          />

          <span
            className="text-[#0E1233] text-2xl sm:text-3xl lg:text-4xl leading-none transition-transform duration-300 ease-out group-hover:scale-[1.02]"
            style={{
              fontFamily: "var(--font-Jedira)",
              letterSpacing: "-0.02em",
            }}
          >
            ZeGenX
          </span>
        </Link>

        {/* ====================================================
            DESKTOP NAVIGATION
            ==================================================== */}

        <ul className="hidden md:flex items-center gap-5 lg:gap-11">
          {navLinks.map((link) =>
            link.label === "Services" ? (
              <li
                key={link.label}
                className="relative"
                onMouseEnter={handleServicesEnter}
                onMouseLeave={handleServicesLeave}
                onBlur={(event) => {
                  // Safari does not focus links on click, so relatedTarget is null
                  // there. Closing then would lose the click on a menu item.
                  if (
                    event.relatedTarget &&
                    !event.currentTarget.contains(event.relatedTarget)
                  ) {
                    closeDesktopServices();
                  }
                }}
              >
                <button
                  type="button"
                  aria-haspopup="true"
                  aria-expanded={servicesOpen}
                  className={`relative flex items-center gap-1.5 py-1 text-sm lg:text-[0.95rem] transition-colors duration-200 hover:text-[#0E1233] group ${
                    servicesOpen
                      ? "text-[#0E1233] font-semibold"
                      : "text-[#0E1233]/65 font-normal"
                  }`}
                  style={{
                    fontFamily: "var(--font-sans)",
                  }}
                  onFocus={handleServicesEnter}
                >
                  Services
                  <svg
                    viewBox="0 0 24 24"
                    className={`w-3.5 h-3.5 transition-transform duration-300 ${
                      servicesOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                  <span
                    className={`absolute left-0 -bottom-0.5 h-0.5 rounded-full bg-[#F2A93B] transition-all duration-300 ${
                      servicesOpen ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {/* ==================================================
                    DESKTOP SERVICES DROPDOWN
                    ================================================== */}

                <div
                  id="desktop-services-menu"
                  className={`absolute left-1/2 -translate-x-1/2 top-full pt-4 transition-all duration-300 ease-out ${
                    servicesOpen
                      ? "opacity-100 translate-y-0 pointer-events-auto"
                      : "opacity-0 -translate-y-2 pointer-events-none"
                  }`}
                  onMouseEnter={handleServicesEnter}
                  onMouseLeave={handleServicesLeave}
                >
                  <div className="w-140 lg:w-160 rounded-2xl border border-[#0E1233]/8 bg-white shadow-[0_20px_50px_rgba(14,18,51,0.14)] p-5">
                    <div className="grid grid-cols-2 gap-1.5">
                      {services.map((service) => (
                        <Link
                          key={service.to}
                          to={service.to}
                          onClick={closeDesktopServices}
                          className="group/item flex items-start gap-3 rounded-xl p-3 transition-colors duration-200 hover:bg-[#F6F7FB]"
                        >
                          <span
                            className="mt-0.5 shrink-0 flex items-center justify-center w-9 h-9 rounded-lg bg-[#F6F7FB] text-[#0E1233]/70 transition-colors duration-200 group-hover/item:bg-[#F2A93B] group-hover/item:text-white"
                            aria-hidden="true"
                          >
                            <ServiceIcon />
                          </span>

                          <span className="min-w-0">
                            <span
                              className="block text-sm text-[#0E1233] font-medium"
                              style={{
                                fontFamily: "var(--font-sans)",
                              }}
                            >
                              {service.title}
                            </span>

                            <span
                              className="block text-xs text-[#0E1233]/50 mt-0.5 leading-snug"
                              style={{
                                fontFamily: "var(--font-sans)",
                              }}
                            >
                              {service.desc}
                            </span>
                          </span>
                        </Link>
                      ))}
                    </div>

                    {/* ==================================================
                        CONTACT CTA
                        ================================================== */}

                    <div className="mt-3 pt-3 border-t border-[#0E1233]/8 flex items-end">
                      <Link
                        to="/contact"
                        onClick={closeDesktopServices}
                        className="text-xs font-medium text-[#0E1233] hover:underline underline-offset-4"
                        style={{
                          fontFamily: "var(--font-sans)",
                        }}
                      >
                        Talk to us →
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
            ) : (
              <li key={link.label}>
                <NavLink
                  to={link.to}
                  end={link.to === "/"}
                  className={({ isActive }) =>
                    `relative py-1 text-sm lg:text-[0.95rem] transition-colors duration-200 hover:text-[#0E1233] group ${
                      isActive
                        ? "text-[#0E1233] font-semibold"
                        : "text-[#0E1233]/65 font-normal"
                    }`
                  }
                  style={{
                    fontFamily: "var(--font-sans)",
                  }}
                >
                  {({ isActive }) => (
                    <>
                      {link.label}

                      <span
                        className={`absolute left-0 -bottom-0.5 h-0.5 rounded-full bg-[#F2A93B] transition-all duration-300 ease-out ${
                          isActive ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                        aria-hidden="true"
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ),
          )}
        </ul>

        {/* ====================================================
            DESKTOP CTA
            ==================================================== */}

        <Link
          to="/contact"
          className="hidden md:inline-block whitespace-nowrap bg-[#0E1233] text-white text-sm font-medium px-3 lg:px-4 py-2.5 lg:py-2 rounded-full hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(14,18,51,0.25)] active:scale-95 transition-all duration-200 shadow-sm"
          style={{
            fontFamily: "var(--font-sans)",
          }}
        >
          Schedule a call
        </Link>

        {/* ====================================================
            MOBILE MENU BUTTON
            ==================================================== */}

        <button
          type="button"
          className="md:hidden text-[#0E1233] relative w-8 h-8 flex items-center justify-center"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={toggleMobileMenu}
        >
          <span
            className={`absolute h-0.5 w-6 bg-[#0E1233] rounded-full transition-all duration-300 ease-out ${
              open ? "rotate-45" : "-translate-y-1.5"
            }`}
            aria-hidden="true"
          />

          <span
            className={`absolute h-0.5 w-6 bg-[#0E1233] rounded-full transition-all duration-300 ease-out ${
              open ? "opacity-0" : "opacity-100"
            }`}
            aria-hidden="true"
          />

          <span
            className={`absolute h-0.5 w-6 bg-[#0E1233] rounded-full transition-all duration-300 ease-out ${
              open ? "-rotate-45" : "translate-y-1.5"
            }`}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* ======================================================
          NAVBAR DIVIDER
          ====================================================== */}

      <div
        className={`mt-1 border-t transition-colors duration-500 ${
          scrolled ? "border-[#0E1233]/12" : "border-[#0E1233]/8"
        }`}
        aria-hidden="true"
      />

      {/* ======================================================
          MOBILE NAVIGATION
          ====================================================== */}

      <div
        id="mobile-navigation"
        className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          open ? "max-h-144 mt-4 opacity-100" : "invisible max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-1 rounded-2xl border border-[#0E1233]/8 bg-white shadow-[0_16px_40px_rgba(14,18,51,0.1)] p-3 max-h-[70vh] overflow-y-auto">
          {navLinks.map((link, index) =>
            link.label === "Services" ? (
              <li
                key={link.label}
                className="transition-all duration-300"
                style={{
                  transitionDelay: open ? `${index * 60}ms` : "0ms",
                  opacity: open ? 1 : 0,
                  transform: open ? "translateX(0)" : "translateX(-8px)",
                }}
              >
                <button
                  type="button"
                  aria-expanded={mobileServicesOpen}
                  aria-controls="mobile-services-menu"
                  onClick={() => setMobileServicesOpen((current) => !current)}
                  className="w-full flex items-center justify-between px-4 py-3.5 rounded-xl text-base text-[#0E1233]/80 font-normal hover:bg-[#F6F7FB] transition-colors"
                  style={{
                    fontFamily: "var(--font-sans)",
                  }}
                >
                  {link.label}

                  <svg
                    viewBox="0 0 24 24"
                    className={`w-4 h-4 transition-transform duration-300 ${
                      mobileServicesOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>

                {/* ==================================================
                    MOBILE SERVICES
                    ================================================== */}

                <div
                  id="mobile-services-menu"
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    mobileServicesOpen
                      ? "max-h-128 opacity-100"
                      : "invisible max-h-0 opacity-0"
                  }`}
                >
                  <ul className="pl-2 pr-1 py-1 grid grid-cols-1 gap-0.5">
                    {services.map((service) => (
                      <li key={service.to}>
                        <Link
                          to={service.to}
                          onClick={closeMobileMenu}
                          className="flex items-center gap-2.5 px-3 py-3 rounded-lg text-sm text-[#0E1233]/65 hover:text-[#0E1233] hover:bg-[#F6F7FB] transition-colors"
                          style={{
                            fontFamily: "var(--font-sans)",
                          }}
                        >
                          <span
                            className="w-1 h-1 rounded-full bg-[#F2A93B] shrink-0"
                            aria-hidden="true"
                          />

                          {service.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ) : (
              <li
                key={link.label}
                className="transition-all duration-300"
                style={{
                  transitionDelay: open ? `${index * 60}ms` : "0ms",
                  opacity: open ? 1 : 0,
                  transform: open ? "translateX(0)" : "translateX(-8px)",
                }}
              >
                <NavLink
                  to={link.to}
                  end={link.to === "/"}
                  onClick={closeMobileMenu}
                  className={({ isActive }) =>
                    `block px-4 py-3.5 rounded-xl text-base transition-colors ${
                      isActive
                        ? "text-[#0E1233] font-semibold bg-[#F6F7FB]"
                        : "text-[#0E1233]/80 font-normal hover:bg-[#F6F7FB]"
                    }`
                  }
                  style={{
                    fontFamily: "var(--font-sans)",
                  }}
                >
                  {link.label}
                </NavLink>
              </li>
            ),
          )}

          {/* ==================================================
              MOBILE CTA
              ================================================== */}

          <li className="mt-1 px-1">
            <Link
              to="/contact"
              onClick={closeMobileMenu}
              className="block text-center bg-[#0E1233] text-white text-base font-medium px-6 py-3.5 rounded-full hover:shadow-[0_10px_24px_rgba(14,18,51,0.25)] active:scale-95 transition-all duration-200"
              style={{
                fontFamily: "var(--font-sans)",
              }}
            >
              Schedule a call
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
