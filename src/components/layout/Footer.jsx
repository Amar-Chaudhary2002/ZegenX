
import { Link } from "react-router-dom";

import zegenxLogo from "../../assets/logo.webp";
import whatsappIcon from "../../assets/whatsaap.webp";
import instagramIcon from "../../assets/instagram.webp";
import facebookIcon from "../../assets/facebook.webp";
import linkedinIcon from "../../assets/linkedin.webp";
import { COMPANY } from "../../data/companyInfo";

// ============================================================
// QUICK LINKS
// ============================================================

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "Work", to: "/work" },
  { label: "Industry", to: "/industry" },
  { label: "Blogs", to: "/insights" },
  { label: "Our Story", to: "/our-story" },
  { label: "Contact Us", to: "/contact" },
];

// ============================================================
// SERVICES
// ============================================================

const services = [
  {
    label: "AI Development Services",
    to: "/services/ai-development-services",
  },
  {
    label: "Automated Testing",
    to: "/services/automated-testing",
  },
  {
    label: "Custom App Development",
    to: "/services/custom-app-development",
  },
  {
    label: "Design Services",
    to: "/services/design-services",
  },
  {
    label: "Digital Marketing",
    to: "/services/digital-marketing-services",
  },
  {
    label: "ERP Software Development",
    to: "/services/erp-software-development",
  },
  {
    label: "IT Consulting & Support",
    to: "/services/it-consulting-support",
  },
  {
    label: "LMS Solutions",
    to: "/services/lms-solution",
  },
  {
    label: "Web Development Services",
    to: "/services/web-development-services",
  },
];

// ============================================================
// CONTACT
// ============================================================

const WHATSAPP_NUMBER = COMPANY.whatsapp;
const SALES_PHONE = COMPANY.phone;
const SALES_PHONE_DISPLAY = COMPANY.phoneDisplay;
const SALES_EMAIL = COMPANY.email;

// ============================================================
// SOCIAL LINKS
// ============================================================

const socials = [
  {
    name: "WhatsApp",
    icon: whatsappIcon,
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
  },
  {
    name: "Instagram",
    icon: instagramIcon,
    href: "https://www.instagram.com/zegenx",
  },
  {
    name: "Facebook",
    icon: facebookIcon,
    href: "https://www.facebook.com/share/1CvSPgMRxg/",
  },
  {
    name: "LinkedIn",
    icon: linkedinIcon,
    href: "https://www.linkedin.com/company/zegenx-solution-pvt-ltd/",
  },
];

// ============================================================
// ARROW ICON
// ============================================================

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
      className="text-white/50 transition-all duration-300 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
      aria-hidden="true"
      focusable="false"
    >
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7 7 17 7 17 17" />
    </svg>
  );
}

// ============================================================
// FOOTER
// ============================================================

export default function Footer() {
  return (
    <footer
      aria-label="ZeGenX footer"
      style={{ backgroundColor: "#23004F" }}
      className="w-full text-white overflow-x-hidden"
    >
      <div className="max-w-8xl mx-auto">
        {/* ======================================================
            TOP SECTION
            ====================================================== */}

        <div className="px-4 sm:px-8 md:px-10 pt-14 md:pt-20 pb-10 md:pb-12 flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* ====================================================
              LOGO & DESCRIPTION
              ==================================================== */}

          <div className="lg:w-[34%] min-w-0">
            <Link
              to="/"
              className="inline-flex items-center gap-2 sm:gap-3 mb-10"
              aria-label="ZeGenX home"
            >
              <img
                src={zegenxLogo}
                alt="ZeGenX"
                className="h-9 sm:h-10 md:h-12 w-auto select-none shrink-0"
                draggable={false}
              />

              <span
                className="text-white font-semibold text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] leading-none"
                style={{
                  fontFamily: "var(--font-Jedira)",
                  letterSpacing: "-0.02em",
                }}
              >
                ZeGenX
              </span>
            </Link>

            <p
              className="text-white/80 text-[15px] sm:text-sm font-semibold leading-7 max-w-sm wrap-break-word"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              ZeGenX is a next-generation digital marketing and IT company
              helping businesses build powerful brands, develop scalable
              technology solutions, and create exceptional online experiences.
              From strategy and design to development and marketing, we turn
              ideas into measurable growth.
            </p>
          </div>

          {/* ====================================================
              FOOTER COLUMNS
              ==================================================== */}

          <div className="flex-1 min-w-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-10 gap-x-8 lg:gap-x-12">
            {/* ==================================================
                QUICK LINKS
                ================================================== */}

            <div className="min-w-0 lg:border-l border-[#EBEBEB]/25 lg:pl-10">
              <h2
                className="text-white text-sm sm:text-[13px] font-semibold tracking-wide mb-6"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Quick Links
              </h2>

              <ul className="flex flex-col gap-4">
                {quickLinks.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-white/80 text-[15px] sm:text-sm hover:text-white transition-colors duration-200"
                      style={{ fontFamily: "var(--font-sans)" }}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* ==================================================
                SERVICES
                ================================================== */}

            <div className="min-w-0 lg:border-l border-[#EBEBEB]/25 lg:pl-10">
              <h2
                className="text-white text-sm sm:text-[13px] font-semibold tracking-wide mb-6"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Services
              </h2>

              <ul className="flex flex-col gap-4">
                {services.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-white/80 text-[15px] sm:text-sm hover:text-white transition-colors duration-200 wrap-break-word"
                      style={{ fontFamily: "var(--font-sans)" }}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* ==================================================
                SALES ENQUIRY
                ================================================== */}

            <div className="min-w-0 lg:border-l border-[#EBEBEB]/25 lg:pl-10 sm:col-span-2 lg:col-span-1">
              <h2
                className="text-white text-sm sm:text-[13px] font-semibold tracking-wide mb-6"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Sales Enquiry
              </h2>

              <div className="flex flex-col gap-4">
                <a
                  href={`tel:${SALES_PHONE}`}
                  className="text-white/80 text-[15px] sm:text-sm hover:text-white transition-colors duration-200 wrap-break-word"
                  style={{ fontFamily: "var(--font-sans)" }}
                  aria-label={`Call ZeGenX at ${SALES_PHONE_DISPLAY}`}
                >
                  {SALES_PHONE_DISPLAY}
                </a>

                <a
                  href={`mailto:${SALES_EMAIL}`}
                  className="text-white/80 text-[15px] sm:text-sm hover:text-white transition-colors duration-200 break-all sm:wrap-break-word"
                  style={{ fontFamily: "var(--font-sans)" }}
                  aria-label={`Email ZeGenX at ${SALES_EMAIL}`}
                >
                  {SALES_EMAIL}
                </a>

                <address
                  className="not-italic text-white/80 text-[15px] sm:text-sm leading-6 wrap-break-word max-w-sm"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {COMPANY.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
            </div>
          </div>
        </div>

        {/* ======================================================
            DIVIDER
            ====================================================== */}

        <div className="mx-4 sm:mx-8 md:mx-14 border-t border-[#EBEBEB]/25" />

        {/* ======================================================
            SOCIAL LINKS
            ====================================================== */}

        <div className="px-4 sm:px-8 md:px-14 py-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 md:gap-x-10 gap-y-1">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`ZeGenX on ${social.name}`}
              className="flex items-center justify-between gap-3 group py-3.5 border-b border-[#EBEBEB]/25 hover:border-white/30 transition-colors duration-300"
            >
              <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
                <span
                  className="w-9 h-9 rounded-full bg-white/10 group-hover:bg-white/20 flex items-center justify-center shrink-0 overflow-hidden transition-colors duration-300"
                  aria-hidden="true"
                >
                  <img
                    src={social.icon}
                    alt=""
                    className="w-4 h-4 object-contain"
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                </span>

                <span
                  className="text-white text-[15px] sm:text-sm truncate"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {social.name}
                </span>
              </div>

              <ArrowIcon />
            </a>
          ))}
        </div>

        {/* ======================================================
            BOTTOM BAR
            ====================================================== */}

        <div className="px-4 sm:px-8 md:px-14 py-7 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* ====================================================
              LEGAL LINKS
              ==================================================== */}

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <Link
              to="/terms-and-conditions"
              className="text-white/80 text-[13px] sm:text-xs hover:text-white transition-colors duration-200 whitespace-nowrap"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Terms and Conditions
            </Link>

            <span
              className="text-white/25 text-[13px] sm:text-xs"
              aria-hidden="true"
            >
              |
            </span>

            <Link
              to="/privacy-policy"
              className="text-white/80 text-[13px] sm:text-xs hover:text-white transition-colors duration-200 whitespace-nowrap"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Privacy Policy
            </Link>
          </div>

          {/* ====================================================
              COPYRIGHT
              ==================================================== */}

          <p
            className="text-white/80 text-[13px] sm:text-xs text-center"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            © 2026, {COMPANY.legalName} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
