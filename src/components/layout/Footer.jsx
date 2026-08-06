import React from "react";
import zegenxLogo from "../../assets/logo.webp";
import whatsappIcon from "../../assets/whatsaap.webp";
import instagramIcon from "../../assets/instagram.webp";
import facebookIcon from "../../assets/facebook.webp";
import linkedinIcon from "../../assets/linkedin.webp";
import { Link } from "react-router-dom";

const quickLinks = [
  { label: "Home", to: "/" },
  // { label: "Services", to: "/services" },
  { label: "Work", to: "/work" },
  { label: "Industry", to: "/industry" },
  { label: "Insights", to: "/insights" },
  { label: "Our Story", to: "/our-story" },
  { label: "Contact Us", to: "/contact" },
];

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
    label: "LMS Solutions",
    to: "/services/lms-solution",
  },
  {
    label: "WEB Development Services",
    to: "/services/web-development-services",
  },
];

// WhatsApp number derived from the Sales Enquiry number below.
// Update WHATSAPP_NUMBER if a different number should be used for chat.
const WHATSAPP_NUMBER = "917235878241";

const socials = [
  {
    name: "WhatsApp",
    icon: whatsappIcon,
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
  },
  {
    name: "Instagram",
    icon: instagramIcon,
    href: "https://www.instagram.com/zegenx9977/?utm_source=ig_web_button_share_sheet",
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
      className="w-full text-white overflow-x-hidden"
    >
      {" "}
      <div className="max-w-8xl mx-auto">
        {/* Top Section */}{" "}
        <div className="px-4 sm:px-8 md:px-10 pt-14 md:pt-20 pb-10 md:pb-12 flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Logo & Description */}
          <div className="lg:w-[34%] min-w-0">
            <div className="flex items-center gap-2 sm:gap-3 mb-10">
              <img
                src={zegenxLogo}
                alt="ZeGenX"
                className="h-9 sm:h-10 md:h-12 w-auto select-none flex-shrink-0"
                draggable={false}
              />

              <span
                className="text-white font-semibold text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] leading-none transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                style={{
                  fontFamily: "var(--font-Jedira)",
                  letterSpacing: "-0.02em",
                }}
              >
                ZeGenX
              </span>
            </div>
            <p
              className="text-white/80 text-[15px] sm:text-sm font-semibold leading-7 max-w-sm break-words"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              ZeGenX is a next-generation digital marketing and IT company
              helping businesses build powerful brands, develop scalable
              technology solutions, and create exceptional online experiences.
              From strategy and design to development and marketing, we turn
              ideas into measurable growth.
            </p>
          </div>
          {/* Right Columns */}
          <div className="flex-1 min-w-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-10 gap-x-8 lg:gap-x-12">
            {/* Quick Links */}
            <div className="min-w-0 lg:border-l border-[#EBEBEB]/25 lg:pl-10">
              <h4
                className="text-white text-sm sm:text-[13px] font-semibold tracking-wide mb-6"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Quick Links
              </h4>

              <ul className="flex flex-col gap-4">
                {quickLinks.map((item) => (
                  <li key={item.label}>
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

            {/* Services */}
            <div className="min-w-0 lg:border-l  border-[#EBEBEB]/25 lg:pl-10">
              <h4
                className="text-white text-sm sm:text-[13px] font-semibold tracking-wide mb-6"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Services
              </h4>

              <ul className="flex flex-col gap-4">
                {services.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      className="text-white/80 text-[15px] sm:text-sm hover:text-white transition-colors duration-200 break-words"
                      style={{ fontFamily: "var(--font-sans)" }}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sales Enquiry */}
            <div className="min-w-0 lg:border-l border-[#EBEBEB]/25 lg:pl-10 sm:col-span-2 lg:col-span-1">
              <h4
                className="text-white text-sm sm:text-[13px] font-semibold tracking-wide mb-6"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Sales Enquiry
              </h4>

              <div className="flex flex-col gap-4">
                <a
                  href="tel:+917235878241"
                  className="text-white/80 text-[15px] sm:text-sm hover:text-white transition-colors duration-200 break-words"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  +91 7235878241
                </a>

                <a
                  href="mailto:hello@zegenx.com"
                  className="text-white/80 text-[15px] sm:text-sm hover:text-white transition-colors duration-200 break-all sm:break-words"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  hello@zegenx.com
                </a>

                <p
                  className="text-white/80 text-[15px] sm:text-sm leading-6 break-words max-w-sm"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  Office Address - ZEGENX Pvt Ltd, Nawadih, 8 lane road, near
                  Birsa munda Park. Dhanbad. Pin-826001
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* Divider */}
        <div className="mx-4 sm:mx-8 md:mx-14 border-t border-[#EBEBEB]/25" />
        {/* Social Links */}
        <div className="px-4 sm:px-8 md:px-14 py-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 md:gap-x-10 gap-y-1">
          {socials.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 group py-3.5 border-b border-[#EBEBEB]/25 hover:border-white/30 transition-colors duration-300"
            >
              <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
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
                  className="text-white text-[15px] sm:text-sm truncate"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {s.name}
                </span>
              </div>

              <ArrowIcon />
            </a>
          ))}
        </div>
        {/* Bottom Bar */}
        <div className="px-4 sm:px-8 md:px-14 py-7 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Left Side */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <Link
              to="/terms-and-conditions"
              className="text-white/80 text-[13px] sm:text-xs hover:text-white transition-colors duration-200 whitespace-nowrap"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Terms and Conditions
            </Link>

            <span className="text-white/25 text-[13px] sm:text-xs">|</span>

            <Link
              to="/privacy-policy"
              className="text-white/80 text-[13px] sm:text-xs hover:text-white transition-colors duration-200 whitespace-nowrap"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Privacy Policy
            </Link>
          </div>

          {/* Right Side */}
          <p
            className="text-white/80 text-[13px] sm:text-xs text-center"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            © 2026, ZeGenX Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
