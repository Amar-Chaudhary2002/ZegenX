import { Link } from "react-router-dom";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";

import { COMPANY } from "../../data/companyInfo";
import servicesData from "../../data/servicesData";

import zegenxLogo from "../../assets/logo.webp?responsive=48;96;144;192";
import whatsappIcon from "../../assets/whatsaap.webp?responsive";
import instagramIcon from "../../assets/instagram.webp?responsive=24;48;72";
import facebookIcon from "../../assets/facebook.webp?responsive=24;48;72";
import linkedinIcon from "../../assets/linkedin.webp?responsive=24;48;72";

import { imageProps } from "../../utils/image";
import { BUTTON } from "../sections/pageStyles";

// ============================================================
// QUICK LINKS
// ============================================================

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Work", to: "/work" },
  { label: "Industry", to: "/industry" },
  { label: "Blogs", to: "/insights" },
  { label: "Our Story", to: "/our-story" },
  { label: "Contact Us", to: "/contact" },
];

// ============================================================
// SERVICES
// ============================================================

const services = servicesData.map(({ slug, name }) => ({
  label: name,
  to: `/services/${slug}`,
}));

// ============================================================
// SOCIAL LINKS
// ============================================================

const socials = [
  {
    name: "WhatsApp",
    icon: whatsappIcon,
    href: `https://wa.me/${COMPANY.whatsapp}`,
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
    // The blue file is too dark to see on purple, so it is shown in white.
    iconClass: "brightness-0 invert",
    href: "https://www.linkedin.com/company/zegenx-solution-pvt-ltd/",
  },
  // No image: drawn by XIcon below.
  { name: "X", href: COMPANY.xUrl },
];

function XIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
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
      {/* ========================================================
          CONTACT BAND
          ======================================================== */}

      <div
        className="border-b border-[#EBEBEB]/25 bg-white/6"
        style={{ fontFamily: "var(--font-sans)" }}
      >
        <div className="max-w-8xl mx-auto flex flex-wrap items-center justify-between gap-x-8 gap-y-4 px-4 py-5 sm:px-8 md:px-14">
          <p className="text-xl text-white">Have a project in mind?</p>
          {/* Scrolls up for visitors who are already on the Contact page. */}
          <Link
            to="/contact"
            onClick={() => window.scrollTo(0, 0)}
            className={`${BUTTON} bg-[#E7B24C] text-black hover:bg-[#F4D79A] focus-visible:outline-white`}
          >
            Schedule a call
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="max-w-8xl mx-auto">
        {/* ======================================================
            TOP SECTION
            ====================================================== */}

        <div className="px-4 sm:px-8 md:px-14 pt-14 md:pt-16 pb-10 md:pb-12 flex flex-col lg:flex-row gap-12 lg:gap-8 xl:gap-16">
          {/* ====================================================
              LOGO & DESCRIPTION
              ==================================================== */}

          <div className="lg:w-75 xl:w-[30%] shrink-0 min-w-0">
            <Link
              to="/"
              className="inline-flex items-center gap-2 sm:gap-3 mb-10"
              aria-label="ZeGenX home"
            >
              <img
                {...imageProps(zegenxLogo)}
                sizes="48px"
                alt="ZeGenX"
                loading="lazy"
                decoding="async"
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
              className="text-white/80 text-[15px] sm:text-sm leading-7 max-w-sm wrap-break-word"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              We design, build and market websites, apps and software for
              growing businesses.
            </p>

            <ul className="mt-6 flex flex-wrap gap-3">
              {socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`ZeGenX on ${social.name} (opens in a new tab)`}
                    title={social.name}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-200 hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {social.icon ? (
                      <img
                        {...imageProps(social.icon)}
                        sizes="20px"
                        alt=""
                        className={`h-5 w-5 object-contain ${social.iconClass ?? ""}`}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                      />
                    ) : (
                      <XIcon />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ====================================================
              FOOTER COLUMNS
              ==================================================== */}

          <div className="flex-1 min-w-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[3fr_5fr_6fr] xl:grid-cols-[6fr_9fr_13fr] gap-y-10 gap-x-8 lg:gap-x-4 xl:gap-x-12">
            {/* ==================================================
                QUICK LINKS
                ================================================== */}

            <div className="min-w-0 lg:border-l border-[#EBEBEB]/25 lg:pl-5 xl:pl-10">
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

            <div className="min-w-0 lg:border-l border-[#EBEBEB]/25 lg:pl-5 xl:pl-10">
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
                <li>
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 text-[#E7B24C] text-[15px] sm:text-sm hover:text-[#F4D79A] transition-colors duration-200"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    View all services
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </div>

            {/* ==================================================
                SALES ENQUIRY
                ================================================== */}

            <div className="min-w-0 lg:border-l border-[#EBEBEB]/25 lg:pl-5 xl:pl-10 sm:col-span-2 lg:col-span-1">
              <h2
                className="text-white text-sm sm:text-[13px] font-semibold tracking-wide mb-6"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Sales Enquiry
              </h2>

              <div className="flex flex-col gap-4">
                <a
                  href={`tel:${COMPANY.phone}`}
                  className="flex items-start gap-3 text-white/80 text-[15px] sm:text-sm leading-6 hover:text-white transition-colors duration-200"
                  style={{ fontFamily: "var(--font-sans)" }}
                  aria-label={`Call ZeGenX at ${COMPANY.phoneDisplay}`}
                >
                  <Phone
                    size={18}
                    className="mt-0.5 shrink-0 text-[#E7B24C]"
                    aria-hidden="true"
                  />
                  {COMPANY.phoneDisplay}
                </a>

                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-start gap-3 text-white/80 text-[15px] sm:text-sm leading-6 hover:text-white transition-colors duration-200"
                  style={{ fontFamily: "var(--font-sans)" }}
                  aria-label={`Email ZeGenX at ${COMPANY.email}`}
                >
                  <Mail
                    size={18}
                    className="mt-0.5 shrink-0 text-[#E7B24C]"
                    aria-hidden="true"
                  />
                  {COMPANY.email}
                </a>

                <address
                  className="flex items-start gap-3 not-italic text-white/80 text-[15px] sm:text-sm leading-6 max-w-sm"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  <MapPin
                    size={18}
                    className="mt-0.5 shrink-0 text-[#E7B24C]"
                    aria-hidden="true"
                  />
                  <span className="min-w-0">
                    {COMPANY.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </span>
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
            © {new Date().getFullYear()}, {COMPANY.legalName} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
