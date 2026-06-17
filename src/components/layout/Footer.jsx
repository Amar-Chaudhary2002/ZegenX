// export default function Footer() {
//   return (
//     <footer
//       style={{ backgroundColor: "#0D0035" }}
//       className="w-full text-white"
//     >
//       {/* ── Top section ── */}
//       <div className="px-8 md:px-14 pt-14 pb-10 flex flex-col md:flex-row gap-12">
//         {/* Left: Logo + description */}
//         <div className="md:w-[35%]">
//           <div
//             className="text-white mb-5"
//             style={{
//               fontFamily: "var(--font-garamond)",
//               fontWeight: 500,
//               fontSize: "clamp(32px, 4vw, 52px)",
//               lineHeight: 1,
//               letterSpacing: "-0.02em",
//             }}
//           >
//             ZeGen<span style={{ opacity: 0.8 }}>⊗</span>
//           </div>
//           <p
//             className="text-white/60 text-sm leading-relaxed max-w-xs"
//             style={{ fontFamily: "var(--font-sans)" }}
//           >
//             ZeGenX is a next-generation marketing and IT company helping brands
//             build powerful digital identities, scalable tech solutions, and
//             high-performing online experiences.
//           </p>
//         </div>

//         {/* Right: 3 columns */}
//         <div className="flex-1 flex flex-col md:flex-row gap-8 md:gap-0">
//           {/* Quick Links */}
//           <div className="flex-1 md:border-l border-white/20 md:pl-10">
//             <h4
//               className="text-white text-sm font-semibold mb-5"
//               style={{ fontFamily: "var(--font-sans)" }}
//             >
//               Quick Links
//             </h4>
//             <ul className="flex flex-col gap-3">
//               {["About Us", "Services", "Projects", "Contact Us"].map((l) => (
//                 <li key={l}>
//                   <a
//                     href="#"
//                     className="text-white/60 text-sm hover:text-white transition-colors duration-200"
//                     style={{ fontFamily: "var(--font-sans)" }}
//                   >
//                     {l}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Services */}
//           <div className="flex-1 md:border-l border-white/20 md:pl-10">
//             <h4
//               className="text-white text-sm font-semibold mb-5"
//               style={{ fontFamily: "var(--font-sans)" }}
//             >
//               Services
//             </h4>
//             <ul className="flex flex-col gap-3">
//               {[
//                 "Branding & Identity",
//                 "Website Development",
//                 "SEO Optimization",
//                 "Social Media Marketing",
//               ].map((l) => (
//                 <li key={l}>
//                   <a
//                     href="#"
//                     className="text-white/60 text-sm hover:text-white transition-colors duration-200"
//                     style={{ fontFamily: "var(--font-sans)" }}
//                   >
//                     {l}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Sales Enquiry */}
//           <div className="flex-1 md:border-l border-white/20 md:pl-10">
//             <h4
//               className="text-white text-sm font-semibold mb-5"
//               style={{ fontFamily: "var(--font-sans)" }}
//             >
//               Sales Enquiry
//             </h4>
//             <div className="flex flex-col gap-3">
//               {["+971 54 782 6143", "hello@zegenx.com"].map((t) => (
//                 <p
//                   key={t}
//                   className="text-white/60 text-sm"
//                   style={{ fontFamily: "var(--font-sans)" }}
//                 >
//                   {t}
//                 </p>
//               ))}
//               <p
//                 className="text-white/60 text-sm leading-relaxed"
//                 style={{ fontFamily: "var(--font-sans)" }}
//               >
//                 Office 210, Al Saqr Business Tower, Sheikh Zayed Road, Dubai,
//                 UAE 25314, Building Next-Generation Digital Experiences.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ── Divider ── */}
//       <div className="mx-8 md:mx-14 border-t border-white/15" />

//       {/* ── Social links ── */}
//       <div className="px-8 md:px-14 py-6 grid grid-cols-2 md:grid-cols-4 gap-4">
//         {[
//           {
//             name: "WhatsApp",
//             icon: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z",
//           },
//           {
//             name: "Instagram",
//             icon: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z",
//           },
//           {
//             name: "Facebook",
//             icon: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
//           },
//           {
//             name: "LinkedIn",
//             icon: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
//           },
//         ].map((s, i) => (
//           <a
//             key={s.name}
//             href="#"
//             className="flex items-center justify-between group pb-3"
//             style={{
//               borderBottom: "1px solid rgba(255,255,255,0.15)",
//             }}
//           >
//             <div className="flex items-center gap-3">
//               <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
//                 <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
//                   <path d={s.icon} />
//                 </svg>
//               </div>
//               <span
//                 className="text-white text-sm"
//                 style={{ fontFamily: "var(--font-sans)" }}
//               >
//                 {s.name}
//               </span>
//             </div>
//             {/* Arrow */}
//             <svg
//               width="14"
//               height="14"
//               viewBox="0 0 24 24"
//               fill="none"
//               stroke="white"
//               strokeWidth="2"
//               className="opacity-60 group-hover:opacity-100 transition-opacity"
//             >
//               <line x1="7" y1="17" x2="17" y2="7" />
//               <polyline points="7,7 17,7 17,17" />
//             </svg>
//           </a>
//         ))}
//       </div>

//       {/* ── Divider ── */}
//       <div className="mx-8 md:mx-14 border-t border-white/15" />

//       {/* ── Bottom bar ── */}
//       <div className="px-8 md:px-14 py-6 flex flex-col md:flex-row items-center justify-between gap-3">
//         <div className="flex items-center gap-4">
//           <a
//             href="#"
//             className="text-white/50 text-xs hover:text-white transition-colors"
//             style={{ fontFamily: "var(--font-sans)" }}
//           >
//             Terms & Condition
//           </a>
//           <span className="text-white/30 text-xs">|</span>
//           <a
//             href="#"
//             className="text-white/50 text-xs hover:text-white transition-colors"
//             style={{ fontFamily: "var(--font-sans)" }}
//           >
//             Privacy Policy
//           </a>
//         </div>
//         <p
//           className="text-white/50 text-xs"
//           style={{ fontFamily: "var(--font-sans)" }}
//         >
//           Copyright © 2026, ZeGenX Ltd.
//         </p>
//       </div>
//     </footer>
//   );
// }

import React from "react";
import zegenxLogo from "../../assets/side-logo.webp";
import whatsappIcon from "../../assets/whatsaap.webp";
import instagramIcon from "../../assets/instagram.webp";
import facebookIcon from "../../assets/facebook.webp";
import linkedinIcon from "../../assets/linkedin.webp";

const quickLinks = ["About Us", "Services", "Projects", "Contact Us"];

const services = [
  "Branding and Identity",
  "Website Development",
  "SEO Optimization",
  "Social Media Marketing",
];

const socials = [
  { name: "WhatsApp", icon: whatsappIcon, href: "#" },
  { name: "Instagram", icon: instagramIcon, href: "#" },
  { name: "Facebook", icon: facebookIcon, href: "#" },
  { name: "LinkedIn", icon: linkedinIcon, href: "#" },
];

function ArrowIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-white/50 transition-all duration-300 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 flex-shrink-0"
    >
      {" "}
      <line x1="7" y1="17" x2="17" y2="7" />{" "}
      <polyline points="7 7 17 7 17 17" />{" "}
    </svg>
  );
}

export default function Footer() {
  return (
    <footer
      style={{ backgroundColor: "#23004F" }}
      className="w-full text-white"
    >
      {" "}
      <div className="max-w-7xl mx-auto">
        {/* Top Section */}{" "}
        <div className="px-6 sm:px-8 md:px-14 pt-14 md:pt-20 pb-10 md:pb-12 flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Logo & Description */}{" "}
          <div className="lg:w-[34%]">
            <div className="flex items-center gap-3 mb-6">
              <span
                className="text-white text-4xl sm:text-5xl"
                style={{
                  fontFamily: "var(--font-garamond)",
                  letterSpacing: "-0.02em",
                }}
              >
                ZeGen
              </span>
              <img
                src={zegenxLogo}
                alt="ZeGenX logo"
                className="h-9 sm:h-10 md:h-11 w-auto select-none flex-shrink-0"
                draggable={false}
              />
            </div>
            <p
              className="text-white/55 text-sm leading-7 max-w-sm"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              ZeGenX is a next-generation marketing and IT company helping
              brands build powerful digital identities, scalable tech solutions,
              and high-performing online experiences.
            </p>
          </div>
          {/* Right Columns */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-10 gap-x-8 lg:gap-x-12">
            {/* Quick Links */}
            <div className="lg:border-l border-white/15 lg:pl-12">
              <h4
                className="text-white text-[13px] font-semibold tracking-wide mb-6"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Quick Links
              </h4>

              <ul className="flex flex-col gap-4">
                {quickLinks.map((label) => (
                  <li key={label}>
                    <a
                      href="#"
                      className="text-white/55 text-sm hover:text-white transition-colors duration-200"
                      style={{ fontFamily: "var(--font-sans)" }}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="lg:border-l border-white/15 lg:pl-12">
              <h4
                className="text-white text-[13px] font-semibold tracking-wide mb-6"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Services
              </h4>

              <ul className="flex flex-col gap-4">
                {services.map((label) => (
                  <li key={label}>
                    <a
                      href="#"
                      className="text-white/55 text-sm hover:text-white transition-colors duration-200"
                      style={{ fontFamily: "var(--font-sans)" }}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sales Enquiry */}
            <div className="lg:border-l border-white/15 lg:pl-12">
              <h4
                className="text-white text-[13px] font-semibold tracking-wide mb-6"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Sales Enquiry
              </h4>

              <div className="flex flex-col gap-4">
                <a
                  href="tel:+971547826143"
                  className="text-white/55 text-sm hover:text-white transition-colors duration-200"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  +971 54 782 6143
                </a>

                <a
                  href="mailto:hello@zegenx.com"
                  className="text-white/55 text-sm hover:text-white transition-colors duration-200"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  hello@zegenx.com
                </a>

                <p
                  className="text-white/55 text-sm leading-6"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  Office 210, Al Saqr Business Tower, Sheikh Zayed Road, Dubai,
                  UAE 25314, Building Next-Generation Digital Experiences.
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* Divider */}
        <div className="mx-6 sm:mx-8 md:mx-14 border-t border-white/10" />
        {/* Social Links */}
        <div className="px-6 sm:px-8 md:px-14 py-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-1">
          {socials.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between group py-3.5 border-b border-white/10 hover:border-white/30 transition-colors duration-300"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="w-9 h-9 rounded-full bg-white/10 group-hover:bg-white/20 flex items-center justify-center flex-shrink-0 overflow-hidden transition-colors duration-300">
                  <img
                    src={s.icon}
                    alt={s.name}
                    className="w-4 h-4 object-contain"
                    loading="lazy"
                    draggable={false}
                  />
                </span>

                <span
                  className="text-white text-sm truncate"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {s.name}
                </span>
              </div>

              <ArrowIcon />
            </a>
          ))}
        </div>
        {/* Divider */}
        <div className="mx-6 sm:mx-8 md:mx-14 border-t border-white/10" />
        {/* Bottom Bar */}
        <div className="px-6 sm:px-8 md:px-14 py-7 flex flex-col-reverse md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p
            className="text-white/45 text-xs"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            © 2026, ZeGenX Ltd. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <a
              href="#"
              className="text-white/45 text-xs hover:text-white transition-colors duration-200"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Terms and Conditions
            </a>

            <span className="text-white/25 text-xs">|</span>

            <a
              href="#"
              className="text-white/45 text-xs hover:text-white transition-colors duration-200"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
