import { useState, useEffect, useRef } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import zegenxLogo from "../../assets/zegenx-logo.webp";
import services from "../../data/servicesData";
import { CONTAINER, GUTTER } from "../sections/pageStyles";

// ============================================================
// PRIMARY NAVIGATION
// ============================================================

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Work", to: "/work" },
  { label: "Industry", to: "/industry" },
  { label: "Blogs", to: "/insights" },
  { label: "Our Story", to: "/our-story" },
];

const MENU_FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#23004F]";

// ============================================================
// SERVICES MENU PARTS
// ============================================================

function ServiceLink({ service, onSelect }) {
  const { slug, name, tagline, icon: Icon } = service;

  return (
    <NavLink
      to={`/services/${slug}`}
      onClick={onSelect}
      className={({ isActive }) =>
        `flex items-start gap-3 rounded-xl p-3 transition-colors duration-200 hover:bg-[#F7F4FC] ${MENU_FOCUS} ${
          isActive ? "bg-[#F7F4FC]" : ""
        }`
      }
    >
      <span
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#E7B24C] text-[#23004F]"
        aria-hidden="true"
      >
        <Icon size={20} />
      </span>
      <span className="min-w-0">
        <span className="block text-base font-medium leading-6 text-[#23004F]">
          {name}
        </span>
        <span className="block text-sm leading-5 text-[#4B4B57]">
          {tagline}
        </span>
      </span>
    </NavLink>
  );
}

function ViewAllServices({ onSelect, className = "" }) {
  return (
    <Link
      to="/services"
      onClick={onSelect}
      className={`inline-flex min-h-11 items-center gap-2 rounded-sm text-base font-medium text-[#23004F] underline underline-offset-4 ${MENU_FOCUS} ${className}`}
    >
      View all services
      <ArrowRight size={18} aria-hidden="true" />
    </Link>
  );
}

function TalkToUs({ onSelect, className = "" }) {
  return (
    <Link
      to="/contact"
      onClick={onSelect}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#E7B24C] px-6 py-2.5 text-base font-medium text-black transition-colors hover:bg-[#F4D79A] ${MENU_FOCUS} ${className}`}
    >
      Talk to us
      <ArrowRight size={18} aria-hidden="true" />
    </Link>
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

  const { pathname } = useLocation();
  const onServicePage = /^\/services(\/|$)/.test(pathname);

  // "page" on /services itself, "true" on the page of one service.
  const servicesCurrent = /^\/services\/?$/.test(pathname)
    ? "page"
    : onServicePage || undefined;

  const navRef = useRef(null);
  const servicesItemRef = useRef(null);
  const servicesButtonRef = useRef(null);
  const menuButtonRef = useRef(null);
  const closeTimer = useRef(null);

  // True when the arrow button opened the Services menu. It then
  // stays open when the mouse moves away, unlike a menu opened by hovering.
  const pinned = useRef(false);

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

  const openServices = () => {
    clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };

  const closeDesktopServices = () => {
    clearTimeout(closeTimer.current);
    pinned.current = false;
    setServicesOpen(false);
  };

  const handleServicesEnter = (event) => {
    if (event.pointerType === "mouse") openServices();
  };

  const handleServicesLeave = (event) => {
    if (event.pointerType !== "mouse" || pinned.current) return;

    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setServicesOpen(false), 150);
  };

  const handleServicesClick = () => {
    // Hovering has already opened the menu for mouse users, so their first
    // click keeps it open instead of closing it.
    if (servicesOpen && pinned.current) {
      closeDesktopServices();
    } else {
      openServices();
      pinned.current = true;
    }
  };

  const handleServicesBlur = (event) => {
    // Safari does not focus links on click, so relatedTarget is null there.
    // Closing then would lose the click on a menu item.
    if (
      event.relatedTarget &&
      !event.currentTarget.contains(event.relatedTarget)
    ) {
      closeDesktopServices();
    }
  };

  // ==========================================================
  // MOBILE MENU
  // ==========================================================

  const closeMobileMenu = () => {
    setOpen(false);
    setMobileServicesOpen(false);
  };

  const toggleMobileMenu = () => {
    if (open) closeMobileMenu();
    else setOpen(true);
  };

  // Choosing the page you are already on does not change the route, so go to
  // the top here.
  const handleSelect = () => {
    closeDesktopServices();
    closeMobileMenu();
    window.scrollTo(0, 0);
  };

  // ==========================================================
  // CLOSE ON ESCAPE OR OUTSIDE CLICK
  // ==========================================================

  useEffect(() => {
    if (!open && !servicesOpen) return undefined;

    const closeAll = () => {
      clearTimeout(closeTimer.current);
      pinned.current = false;
      setServicesOpen(false);
      setOpen(false);
      setMobileServicesOpen(false);
    };

    const onPointerDown = (event) => {
      const menu = servicesOpen
        ? servicesItemRef.current
        : navRef.current;

      if (!menu.contains(event.target)) closeAll();
    };

    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;

      // Return focus to the button, so it is not lost in the closed menu.
      if (navRef.current.contains(document.activeElement)) {
        const button = open ? menuButtonRef.current : servicesButtonRef.current;
        button.focus();
      }
      closeAll();
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, servicesOpen]);

  // ==========================================================
  // RENDER
  // ==========================================================

  return (
    <nav
      ref={navRef}
      aria-label="Primary navigation"
      className={`zx-nav fixed top-0 left-0 right-0 z-50 ${GUTTER} pt-1 pb-1 backdrop-blur-md transition-all duration-500 ${
        scrolled
          ? "bg-white/97 shadow-[0_6px_24px_rgba(14,18,51,0.08)]"
          : "bg-white/95 shadow-none"
      }`}
    >
      <div className={CONTAINER}>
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

        {/* The other 1rem of the navbar is its padding, accent and divider. */}
        <div className="flex h-[calc(var(--navbar-height)-1rem)] items-center justify-between">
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
              width="192"
              height="192"
              className="h-9 sm:h-10 lg:h-11 w-auto rounded-lg select-none transition-transform duration-300 ease-out group-hover:scale-105"
              draggable={false}
            />

            <span
              className="text-[#0E1233] text-2xl sm:text-3xl md:text-2xl lg:text-4xl leading-none transition-transform duration-300 ease-out group-hover:scale-[1.02]"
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

          <ul className="hidden md:flex items-center gap-4 lg:gap-7 xl:gap-11">
            {navLinks.map((link) =>
              link.label === "Services" ? (
                <li
                  key={link.label}
                  ref={servicesItemRef}
                  className="relative"
                  onPointerEnter={handleServicesEnter}
                  onPointerLeave={handleServicesLeave}
                  onBlur={handleServicesBlur}
                >
                  {/* The word opens /services. The arrow opens the dropdown, so it
                      can also be reached by tap and keyboard. */}
                  <div
                    className={`relative flex items-center text-sm lg:text-[0.95rem] transition-colors duration-200 hover:text-[#0E1233] ${
                      onServicePage
                        ? "text-[#0E1233] font-semibold"
                        : servicesOpen
                          ? "text-[#0E1233] font-normal"
                          : "text-[#0E1233]/65 font-normal"
                    }`}
                    style={{
                      fontFamily: "var(--font-sans)",
                    }}
                  >
                    <Link
                      to={link.to}
                      onClick={handleSelect}
                      aria-current={servicesCurrent}
                      className={`rounded-sm py-1 ${MENU_FOCUS}`}
                    >
                      {link.label}
                    </Link>
                    <button
                      ref={servicesButtonRef}
                      type="button"
                      onClick={handleServicesClick}
                      aria-label="Services menu"
                      aria-expanded={servicesOpen}
                      aria-controls="desktop-services-menu"
                      className={`-my-2 flex h-10 w-7 cursor-pointer items-center justify-center rounded-sm ${MENU_FOCUS}`}
                    >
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
                    </button>
                    {onServicePage && (
                      <span
                        className="absolute left-0 -bottom-0.5 h-0.5 w-full rounded-full bg-[#F2A93B]"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  {/* ==================================================
                      DESKTOP SERVICES DROPDOWN
                      ================================================== */}

                  <div
                    id="desktop-services-menu"
                    className={`absolute left-1/2 top-full -translate-x-1/2 pt-4 duration-200 ease-out motion-reduce:transition-none ${
                      servicesOpen
                        ? "visible translate-y-0 opacity-100 transition-[opacity,translate]"
                        : "invisible -translate-y-2 opacity-0 transition-[opacity,translate,visibility]"
                    }`}
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    <div className="max-h-[calc(100vh-6rem)] w-140 overflow-y-auto rounded-2xl border border-[#23004F]/10 bg-white p-4 shadow-[0_20px_50px_rgba(35,0,79,0.18)] lg:w-172">
                      <ul className="grid grid-cols-2 gap-1">
                        {services.map((service) => (
                          <li key={service.slug}>
                            <ServiceLink
                              service={service}
                              onSelect={handleSelect}
                            />
                          </li>
                        ))}
                      </ul>

                      <div className="mt-3 flex items-center justify-between gap-4 border-t border-[#23004F]/10 px-3 pt-4">
                        <ViewAllServices onSelect={handleSelect} />
                        <TalkToUs onSelect={handleSelect} className="shrink-0" />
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
                      `relative py-1 text-sm lg:text-[0.95rem] transition-colors duration-200 hover:text-[#0E1233] ${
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

                        {isActive && (
                          <span
                            className="absolute left-0 -bottom-0.5 h-0.5 w-full rounded-full bg-[#F2A93B]"
                            aria-hidden="true"
                          />
                        )}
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
            ref={menuButtonRef}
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
                  <div
                    className={`flex rounded-xl text-base transition-colors ${
                      onServicePage
                        ? "text-[#0E1233] font-semibold bg-[#F6F7FB]"
                        : "text-[#0E1233]/80 font-normal hover:bg-[#F6F7FB]"
                    }`}
                    style={{
                      fontFamily: "var(--font-sans)",
                    }}
                  >
                    <Link
                      to={link.to}
                      onClick={handleSelect}
                      aria-current={servicesCurrent}
                      className="flex-1 rounded-l-xl px-4 py-3.5"
                    >
                      {link.label}
                    </Link>
                    <button
                      type="button"
                      aria-label="Services menu"
                      aria-expanded={mobileServicesOpen}
                      aria-controls="mobile-services-menu"
                      onClick={() => setMobileServicesOpen((current) => !current)}
                      className="flex w-14 items-center justify-center rounded-r-xl border-l border-[#0E1233]/10"
                    >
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
                  </div>

                  {/* ==================================================
                      MOBILE SERVICES
                      ================================================== */}

                  <div
                    id="mobile-services-menu"
                    className={`grid duration-300 ease-out motion-reduce:transition-none ${
                      mobileServicesOpen
                        ? "visible grid-rows-[1fr] transition-[grid-template-rows]"
                        : "invisible grid-rows-[0fr] transition-[grid-template-rows,visibility]"
                    }`}
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <ul className="grid gap-0.5 p-1">
                        {services.map((service) => (
                          <li key={service.slug}>
                            <ServiceLink
                              service={service}
                              onSelect={handleSelect}
                            />
                          </li>
                        ))}
                      </ul>
                      <div className="px-1 pb-3 pt-2">
                        <ViewAllServices
                          onSelect={handleSelect}
                          className="mb-2 px-3"
                        />
                        <TalkToUs onSelect={handleSelect} className="w-full" />
                      </div>
                    </div>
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
      </div>
    </nav>
  );
}
