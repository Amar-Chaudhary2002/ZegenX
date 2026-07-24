// import { useState, useEffect, useRef } from "react";
// import { NavLink, Link } from "react-router-dom";
// import zegenxLogo from "../../assets/logo.png";

// const navLinks = [
//   { label: "Home", to: "/" },
//   { label: "Services", to: "/services" },
//   { label: "Work", to: "/work" },
//   { label: "Industry", to: "/industry" },
//   { label: "Insights", to: "/insights" },
//   { label: "Our Story", to: "/our-story" },
// ];

// // TODO: swap in your real services — this is just placeholder content (10 items)
// const services = [
//   {
//     title: "AI Development Services",
//     desc: "Custom AI Solutions & Machine Learning",
//     to: "/services/ai-development-services",
//   },
//   {
//     title: "Automated Testing",
//     desc: "QA Automation & Continuous Testing",
//     to: "/services/automated-testing",
//   },
//   {
//     title: "Custom App Development",
//     desc: "Android, iOS & Enterprise Apps",
//     to: "/services/custom-app-development",
//   },
//   {
//     title: "Design Services",
//     desc: "UI/UX, Branding & Product Design",
//     to: "/services/design-services",
//   },
//   {
//     title: "Digital Marketing",
//     desc: "SEO, PPC & Social Media Marketing",
//     to: "/services/digital-marketing-services",
//   },
//   {
//     title: "ERP Software Development",
//     desc: "Enterprise ERP Solutions",
//     to: "/services/erp-software-development",
//   },
//   {
//     title: "LMS Solutions",
//     desc: "Learning Management Systems",
//     to: "/services/lms-solution",
//   },
//   {
//     title: "Web Development Services",
//     desc: "Websites & Web Applications",
//     to: "/services/web-development-services",
//   },
// ];

// // Single reusable icon — keeps the grid visually consistent without extra deps
// function ServiceIcon() {
//   return (
//     <svg
//       viewBox="0 0 24 24"
//       className="w-5 h-5"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="1.75"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//     >
//       <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z" />
//     </svg>
//   );
// }

// export default function Navbar() {
//   const [open, setOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);
//   const [servicesOpen, setServicesOpen] = useState(false);
//   const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
//   const closeTimer = useRef(null);

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 20);
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   useEffect(() => {
//     return () => {
//       if (closeTimer.current) clearTimeout(closeTimer.current);
//     };
//   }, []);

//   const handleServicesEnter = () => {
//     if (closeTimer.current) clearTimeout(closeTimer.current);
//     setServicesOpen(true);
//   };

//   const handleServicesLeave = () => {
//     closeTimer.current = setTimeout(() => setServicesOpen(false), 150);
//   };

//   return (
//     <nav
//       className={`fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 md:px-8 lg:px-14 pt-2 pb-3 transition-all duration-500 ${
//         scrolled
//           ? "bg-[#1a0533]/85 backdrop-blur-md shadow-lg shadow-black/20"
//           : "bg-transparent"
//       }`}
//     >
//       {/* Divider — fixed position, never shifts */}
//       <div
//         className={`border-t-2 transition-colors duration-500 ${
//           scrolled ? "border-white/30" : "border-white/80"
//         }`}
//       />

//       <div className="flex items-center justify-between py-2 sm:py-2">
//         {/* Logo */}
//         <Link
//           to="/"
//           className="group flex items-center gap-2 sm:gap-3 shrink-0"
//           aria-label="ZeGenX home"
//           onClick={() => setOpen(false)}
//         >
//           <img
//             src={zegenxLogo}
//             alt="ZeGenX"
//             className="h-9 sm:h-10 md:h-12 lg:h-14 w-auto select-none transition-transform duration-300 ease-out group-hover:scale-105"
//             draggable={false}
//           />
//           <span
//             className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] leading-none transition-transform duration-300 ease-out group-hover:scale-[1.02]"
//             style={{
//               fontFamily: "var(--font-Jedira)",
//               letterSpacing: "-0.02em",
//             }}
//           >
//             ZeGenX
//           </span>
//         </Link>

//         {/* Nav links — desktop */}
//         <ul className="hidden md:flex items-center gap-8 lg:gap-11">
//           {navLinks.map((link) =>
//             link.label === "Services" ? (
//               <li
//                 key={link.label}
//                 className="relative"
//                 onMouseEnter={handleServicesEnter}
//                 onMouseLeave={handleServicesLeave}
//               >
//                 <NavLink
//                   to={link.to}
//                   className={({ isActive }) =>
//                     `relative flex items-center gap-1.5 py-1 text-sm lg:text-[0.95rem] transition-colors duration-200 hover:text-white group ${
//                       isActive || servicesOpen
//                         ? "text-white font-semibold"
//                         : "text-white/90 font-normal"
//                     }`
//                   }
//                   style={{ fontFamily: "var(--font-sans)" }}
//                 >
//                   {({ isActive }) => (
//                     <>
//                       {link.label}
//                       <svg
//                         viewBox="0 0 24 24"
//                         className={`w-3.5 h-3.5 transition-transform duration-300 ${
//                           servicesOpen ? "rotate-180" : ""
//                         }`}
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="2"
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                       >
//                         <path d="M6 9l6 6 6-6" />
//                       </svg>
//                       <span
//                         className={`absolute left-0 -bottom-0.5 h-[1.5px] bg-white transition-all duration-300 ease-out ${
//                           isActive || servicesOpen
//                             ? "w-full"
//                             : "w-0 group-hover:w-full"
//                         }`}
//                       />
//                     </>
//                   )}
//                 </NavLink>

//                 {/* Mega dropdown */}
//                 <div
//                   className={`absolute left-1/2 -translate-x-1/2 top-full pt-4 transition-all duration-300 ease-out ${
//                     servicesOpen
//                       ? "opacity-100 translate-y-0 pointer-events-auto"
//                       : "opacity-0 -translate-y-2 pointer-events-none"
//                   }`}
//                 >
//                   <div
//                     className="w-[560px] lg:w-[640px] rounded-2xl border border-white/10 shadow-2xl shadow-black/40 backdrop-blur-md p-5"
//                     style={{ backgroundColor: "rgba(20,4,40,0.96)" }}
//                   >
//                     <div className="grid grid-cols-2 gap-1.5">
//                       {services.map((service) => (
//                         <Link
//                           key={service.title}
//                           to={service.to}
//                           onClick={() => setServicesOpen(false)}
//                           className="group/item flex items-start gap-3 rounded-xl p-3 transition-colors duration-200 hover:bg-white/8"
//                         >
//                           <span className="mt-0.5 shrink-0 flex items-center justify-center w-9 h-9 rounded-lg bg-white/10 text-white/80 transition-colors duration-200 group-hover/item:bg-white group-hover/item:text-[#1a0533]">
//                             <ServiceIcon />
//                           </span>
//                           <span className="min-w-0">
//                             <span
//                               className="block text-sm text-white font-medium truncate"
//                               style={{ fontFamily: "var(--font-sans)" }}
//                             >
//                               {service.title}
//                             </span>
//                             <span
//                               className="block text-xs text-white/55 mt-0.5 leading-snug"
//                               style={{ fontFamily: "var(--font-sans)" }}
//                             >
//                               {service.desc}
//                             </span>
//                           </span>
//                         </Link>
//                       ))}
//                     </div>

//                     <div className="mt-3 pt-3 border-t border-white/10 flex items-end">
//                       <Link
//                         to="/contact"
//                         onClick={() => setServicesOpen(false)}
//                         className="text-xs font-medium text-white hover:underline underline-offset-4"
//                         style={{ fontFamily: "var(--font-sans)" }}
//                       >
//                         Talk to us →
//                       </Link>
//                     </div>
//                   </div>
//                 </div>
//               </li>
//             ) : (
//               <li key={link.label}>
//                 <NavLink
//                   to={link.to}
//                   end={link.to === "/"}
//                   className={({ isActive }) =>
//                     `relative py-1 text-sm lg:text-[0.95rem] transition-colors duration-200 hover:text-white group ${
//                       isActive
//                         ? "text-white font-semibold"
//                         : "text-white/90 font-normal"
//                     }`
//                   }
//                   style={{ fontFamily: "var(--font-sans)" }}
//                 >
//                   {({ isActive }) => (
//                     <>
//                       {link.label}
//                       <span
//                         className={`absolute left-0 -bottom-0.5 h-[1.5px] bg-white transition-all duration-300 ease-out ${
//                           isActive ? "w-full" : "w-0 group-hover:w-full"
//                         }`}
//                       />
//                     </>
//                   )}
//                 </NavLink>
//               </li>
//             ),
//           )}
//         </ul>

//         {/* CTA (desktop) */}
//         <Link
//           to="/contact"
//           className="hidden md:inline-block bg-white text-[#1a0533] text-sm font-medium px-5 lg:px-6 py-2.5 lg:py-2 rounded-full hover:bg-white/90 hover:scale-105 active:scale-95 transition-all duration-200 shadow-sm"
//           style={{ fontFamily: "var(--font-sans)" }}
//         >
//           Schedule a call
//         </Link>

//         {/* Mobile hamburger / close */}
//         <button
//           className="md:hidden text-white relative w-8 h-8 flex items-center justify-center"
//           aria-label={open ? "Close menu" : "Open menu"}
//           aria-expanded={open}
//           onClick={() => setOpen((v) => !v)}
//         >
//           <span
//             className={`absolute h-0.5 w-6 bg-white rounded-full transition-all duration-300 ease-out ${
//               open ? "rotate-45" : "-translate-y-1.5"
//             }`}
//           />
//           <span
//             className={`absolute h-0.5 w-6 bg-white rounded-full transition-all duration-300 ease-out ${
//               open ? "opacity-0" : "opacity-100"
//             }`}
//           />
//           <span
//             className={`absolute h-0.5 w-6 bg-white rounded-full transition-all duration-300 ease-out ${
//               open ? "-rotate-45" : "translate-y-1.5"
//             }`}
//           />
//         </button>
//       </div>

//       {/* Divider */}
//       <div
//         className={`mt-1 border-t-2 transition-colors duration-500 ${
//           scrolled ? "border-white/30" : "border-white/80"
//         }`}
//       />

//       {/* Mobile menu */}
//       <div
//         className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
//           open ? "max-h-[36rem] mt-4 opacity-100" : "max-h-0 opacity-0"
//         }`}
//       >
//         <ul
//           className="flex flex-col gap-1 rounded-2xl p-3 max-h-[70vh] overflow-y-auto"
//           style={{ backgroundColor: "rgba(13,0,22,0.9)" }}
//         >
//           {navLinks.map((link, i) =>
//             link.label === "Services" ? (
//               <li
//                 key={link.label}
//                 className="transition-all duration-300"
//                 style={{
//                   transitionDelay: open ? `${i * 60}ms` : "0ms",
//                   opacity: open ? 1 : 0,
//                   transform: open ? "translateX(0)" : "translateX(-8px)",
//                 }}
//               >
//                 <button
//                   type="button"
//                   onClick={() => setMobileServicesOpen((v) => !v)}
//                   className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm text-white/90 font-normal hover:bg-white/5 transition-colors"
//                   style={{ fontFamily: "var(--font-sans)" }}
//                 >
//                   {link.label}
//                   <svg
//                     viewBox="0 0 24 24"
//                     className={`w-4 h-4 transition-transform duration-300 ${
//                       mobileServicesOpen ? "rotate-180" : ""
//                     }`}
//                     fill="none"
//                     stroke="currentColor"
//                     strokeWidth="2"
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                   >
//                     <path d="M6 9l6 6 6-6" />
//                   </svg>
//                 </button>
//                 <div
//                   className={`overflow-hidden transition-all duration-300 ease-in-out ${
//                     mobileServicesOpen
//                       ? "max-h-[32rem] opacity-100"
//                       : "max-h-0 opacity-0"
//                   }`}
//                 >
//                   <ul className="pl-2 pr-1 py-1 grid grid-cols-1 gap-0.5">
//                     {services.map((service) => (
//                       <li key={service.title}>
//                         <Link
//                           to={service.to}
//                           onClick={() => {
//                             setOpen(false);
//                             setMobileServicesOpen(false);
//                           }}
//                           className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs text-white/75 hover:text-white hover:bg-white/5 transition-colors"
//                           style={{ fontFamily: "var(--font-sans)" }}
//                         >
//                           <span className="w-1 h-1 rounded-full bg-white/40 shrink-0" />
//                           {service.title}
//                         </Link>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               </li>
//             ) : (
//               <li
//                 key={link.label}
//                 className="transition-all duration-300"
//                 style={{
//                   transitionDelay: open ? `${i * 60}ms` : "0ms",
//                   opacity: open ? 1 : 0,
//                   transform: open ? "translateX(0)" : "translateX(-8px)",
//                 }}
//               >
//                 <NavLink
//                   to={link.to}
//                   end={link.to === "/"}
//                   onClick={() => setOpen(false)}
//                   className={({ isActive }) =>
//                     `block px-4 py-3 rounded-xl text-sm transition-colors ${
//                       isActive
//                         ? "text-white font-semibold bg-white/10"
//                         : "text-white/90 font-normal hover:bg-white/5"
//                     }`
//                   }
//                   style={{ fontFamily: "var(--font-sans)" }}
//                 >
//                   {link.label}
//                 </NavLink>
//               </li>
//             ),
//           )}
//           <li className="mt-1 px-1">
//             <Link
//               to="/contact"
//               onClick={() => setOpen(false)}
//               className="block text-center bg-white text-[#1a0533] text-sm font-medium px-6 py-3 rounded-full hover:bg-white/90 active:scale-95 transition-all duration-200"
//               style={{ fontFamily: "var(--font-sans)" }}
//             >
//               Schedule a call
//             </Link>
//           </li>
//         </ul>
//       </div>
//     </nav>
//   );
// }

import { useState, useEffect, useRef } from "react";
import { NavLink, Link } from "react-router-dom";
import zegenxLogo from "../../assets/zegenx-logo.webp";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Work", to: "/work" },
  { label: "Industry", to: "/industry" },
  { label: "Insights", to: "/insights" },
  { label: "Our Story", to: "/our-story" },
];

// TODO: swap in your real services — this is just placeholder content (10 items)
const services = [
  {
    title: "AI Development Services",
    desc: "Custom AI Solutions & Machine Learning",
    to: "/services/ai-development-services",
  },
  {
    title: "Automated Testing",
    desc: "QA Automation & Continuous Testing",
    to: "/services/automated-testing",
  },
  {
    title: "Custom App Development",
    desc: "Android, iOS & Enterprise Apps",
    to: "/services/custom-app-development",
  },
  {
    title: "Design Services",
    desc: "UI/UX, Branding & Product Design",
    to: "/services/design-services",
  },
  {
    title: "Digital Marketing",
    desc: "SEO, PPC & Social Media Marketing",
    to: "/services/digital-marketing-services",
  },
  {
    title: "ERP Software Development",
    desc: "Enterprise ERP Solutions",
    to: "/services/erp-software-development",
  },
  {
    title: "LMS Solutions",
    desc: "Learning Management Systems",
    to: "/services/lms-solution",
  },
  {
    title: "Web Development Services",
    desc: "Websites & Web Applications",
    to: "/services/web-development-services",
  },
];

// Single reusable icon — keeps the grid visually consistent without extra deps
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
    >
      <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z" />
    </svg>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const closeTimer = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  const handleServicesEnter = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };

  const handleServicesLeave = () => {
    closeTimer.current = setTimeout(() => setServicesOpen(false), 150);
  };

  return (
    <nav
      className={`zx-nav fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 md:px-8 lg:px-14 pt-2 pb-3 backdrop-blur-md transition-all duration-500 ${
        scrolled
          ? "bg-white/92 shadow-[0_6px_24px_rgba(14,18,51,0.08)]"
          : "bg-white/80 shadow-none"
      }`}
    >
      {/* Brand thread — the same amber accent line carried over from the hero */}
      <div
        className="h-[3px] w-full transition-opacity duration-500"
        style={{
          background:
            "linear-gradient(90deg, #F2A93B 0%, #F2C878 55%, transparent 100%)",
          opacity: scrolled ? 1 : 0.7,
        }}
      />

      <div className="flex items-center justify-between py-2 sm:py-2">
        {/* Logo */}
        <Link
          to="/"
          className="group  flex items-center gap-2 sm:gap-3 shrink-0"
          aria-label="ZeGenX home"
          onClick={() => setOpen(false)}
        >
          <img
            src={zegenxLogo}
            alt="ZeGenX"
            className="h-9 sm:h-10 md:h-12 lg:h-14 w-auto rounded-lg  select-none transition-transform duration-300 ease-out group-hover:scale-105"
            draggable={false}
          />
          <span
            className="text-[#0E1233] text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] leading-none transition-transform duration-300 ease-out group-hover:scale-[1.02]"
            style={{
              fontFamily: "var(--font-Jedira)",
              letterSpacing: "-0.02em",
            }}
          >
            ZeGenX
          </span>
        </Link>

        {/* Nav links — desktop */}
        <ul className="hidden md:flex items-center gap-8 lg:gap-11">
          {navLinks.map((link) =>
            link.label === "Services" ? (
              <li
                key={link.label}
                className="relative"
                onMouseEnter={handleServicesEnter}
                onMouseLeave={handleServicesLeave}
              >
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `relative flex items-center gap-1.5 py-1 text-sm lg:text-[0.95rem] transition-colors duration-200 hover:text-[#0E1233] group ${
                      isActive || servicesOpen
                        ? "text-[#0E1233] font-semibold"
                        : "text-[#0E1233]/65 font-normal"
                    }`
                  }
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {({ isActive }) => (
                    <>
                      {link.label}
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
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                      <span
                        className={`absolute left-0 -bottom-0.5 h-[2px] rounded-full bg-[#F2A93B] transition-all duration-300 ease-out ${
                          isActive || servicesOpen
                            ? "w-full"
                            : "w-0 group-hover:w-full"
                        }`}
                      />
                    </>
                  )}
                </NavLink>

                {/* Mega dropdown */}
                <div
                  className={`absolute left-1/2 -translate-x-1/2 top-full pt-4 transition-all duration-300 ease-out ${
                    servicesOpen
                      ? "opacity-100 translate-y-0 pointer-events-auto"
                      : "opacity-0 -translate-y-2 pointer-events-none"
                  }`}
                >
                  <div className="w-[560px] lg:w-[640px] rounded-2xl border border-[#0E1233]/8 bg-white shadow-[0_20px_50px_rgba(14,18,51,0.14)] p-5">
                    <div className="grid grid-cols-2 gap-1.5">
                      {services.map((service) => (
                        <Link
                          key={service.title}
                          to={service.to}
                          onClick={() => setServicesOpen(false)}
                          className="group/item flex items-start gap-3 rounded-xl p-3 transition-colors duration-200 hover:bg-[#F6F7FB]"
                        >
                          <span className="mt-0.5 shrink-0 flex items-center justify-center w-9 h-9 rounded-lg bg-[#F6F7FB] text-[#0E1233]/70 transition-colors duration-200 group-hover/item:bg-[#F2A93B] group-hover/item:text-white">
                            <ServiceIcon />
                          </span>
                          <span className="min-w-0">
                            <span
                              className="block text-sm text-[#0E1233] font-medium truncate"
                              style={{ fontFamily: "var(--font-sans)" }}
                            >
                              {service.title}
                            </span>
                            <span
                              className="block text-xs text-[#0E1233]/50 mt-0.5 leading-snug"
                              style={{ fontFamily: "var(--font-sans)" }}
                            >
                              {service.desc}
                            </span>
                          </span>
                        </Link>
                      ))}
                    </div>

                    <div className="mt-3 pt-3 border-t border-[#0E1233]/8 flex items-end">
                      <Link
                        to="/contact"
                        onClick={() => setServicesOpen(false)}
                        className="text-xs font-medium text-[#0E1233] hover:underline underline-offset-4"
                        style={{ fontFamily: "var(--font-sans)" }}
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
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {({ isActive }) => (
                    <>
                      {link.label}
                      <span
                        className={`absolute left-0 -bottom-0.5 h-[2px] rounded-full bg-[#F2A93B] transition-all duration-300 ease-out ${
                          isActive ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ),
          )}
        </ul>

        {/* CTA (desktop) */}
        <Link
          to="/contact"
          className="hidden md:inline-block bg-[#0E1233] text-white text-sm font-medium px-5 lg:px-6 py-2.5 lg:py-2 rounded-full hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(14,18,51,0.25)] active:scale-95 transition-all duration-200 shadow-sm"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          Schedule a call
        </Link>

        {/* Mobile hamburger / close */}
        <button
          className="md:hidden text-[#0E1233] relative w-8 h-8 flex items-center justify-center"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`absolute h-0.5 w-6 bg-[#0E1233] rounded-full transition-all duration-300 ease-out ${
              open ? "rotate-45" : "-translate-y-1.5"
            }`}
          />
          <span
            className={`absolute h-0.5 w-6 bg-[#0E1233] rounded-full transition-all duration-300 ease-out ${
              open ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`absolute h-0.5 w-6 bg-[#0E1233] rounded-full transition-all duration-300 ease-out ${
              open ? "-rotate-45" : "translate-y-1.5"
            }`}
          />
        </button>
      </div>

      {/* Hairline separating nav from page content */}
      <div
        className={`mt-1 border-t transition-colors duration-500 ${
          scrolled ? "border-[#0E1233]/12" : "border-[#0E1233]/8"
        }`}
      />

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          open ? "max-h-[36rem] mt-4 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-1 rounded-2xl border border-[#0E1233]/8 bg-white shadow-[0_16px_40px_rgba(14,18,51,0.1)] p-3 max-h-[70vh] overflow-y-auto">
          {navLinks.map((link, i) =>
            link.label === "Services" ? (
              <li
                key={link.label}
                className="transition-all duration-300"
                style={{
                  transitionDelay: open ? `${i * 60}ms` : "0ms",
                  opacity: open ? 1 : 0,
                  transform: open ? "translateX(0)" : "translateX(-8px)",
                }}
              >
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((v) => !v)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm text-[#0E1233]/80 font-normal hover:bg-[#F6F7FB] transition-colors"
                  style={{ fontFamily: "var(--font-sans)" }}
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
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    mobileServicesOpen
                      ? "max-h-[32rem] opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <ul className="pl-2 pr-1 py-1 grid grid-cols-1 gap-0.5">
                    {services.map((service) => (
                      <li key={service.title}>
                        <Link
                          to={service.to}
                          onClick={() => {
                            setOpen(false);
                            setMobileServicesOpen(false);
                          }}
                          className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs text-[#0E1233]/65 hover:text-[#0E1233] hover:bg-[#F6F7FB] transition-colors"
                          style={{ fontFamily: "var(--font-sans)" }}
                        >
                          <span className="w-1 h-1 rounded-full bg-[#F2A93B] shrink-0" />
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
                        ? "text-[#0E1233] font-semibold bg-[#F6F7FB]"
                        : "text-[#0E1233]/80 font-normal hover:bg-[#F6F7FB]"
                    }`
                  }
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {link.label}
                </NavLink>
              </li>
            ),
          )}
          <li className="mt-1 px-1">
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="block text-center bg-[#0E1233] text-white text-sm font-medium px-6 py-3 rounded-full hover:shadow-[0_10px_24px_rgba(14,18,51,0.25)] active:scale-95 transition-all duration-200"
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
