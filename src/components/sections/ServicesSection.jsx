"use client";

import { useState } from "react";
import {
  Palette,
  Code2,
  Sparkles,
  Share2,
  Search,
  Cpu,
  Smartphone,
  ShoppingCart,
  ArrowUpRight,
  ChevronDown,
} from "lucide-react";

const services = [
  {
    title: "UI/UX",
    description:
      "We design digital experiences that feel natural and enjoyable, making it easier for your customers to connect with your brand while helping your business grow with confidence.",
    icon: Palette,
    color: "#7C3AED",
  },
  {
    title: "Web Development",
    description:
      "We build fast, secure, and responsive websites designed to perform beautifully on every device, giving your visitors a smooth experience that inspires confidence and action.",
    icon: Code2,
    color: "#2563EB",
  },
  {
    title: "Digital Branding",
    description:
      "Your brand tells a story. We create memorable identities that reflect your values, connect with your audience, and leave a lasting impression wherever your business appears.",
    icon: Sparkles,
    color: "#D97706",
  },
  {
    title: "Social Media",
    description:
      "We help your brand start meaningful conversations through creative content and smart strategies that grow your audience, build trust, and turn followers into loyal customers.",
    icon: Share2,
    color: "#DB2777",
  },
  {
    title: "SEO Optimization",
    description:
      "We help your business get found by the right audience through practical SEO strategies that improve search rankings, increase organic traffic, and support long-term business growth.",
    icon: Search,
    color: "#059669",
  },
  {
    title: "AI Solutions",
    description:
      "We help businesses use AI to automate everyday tasks, gain valuable insights, and make smarter decisions, so you can save time, improve efficiency, and focus on sustainable growth.",
    icon: Cpu,
    color: "#4F46E5",
  },
  {
    title: "App Development",
    description:
      "Every great app starts with a great idea. We transform your vision into a reliable, user-friendly mobile application that people enjoy using and businesses trust to grow.",
    icon: Smartphone,
    color: "#EA580C",
  },
  {
    title: "E-Commerce",
    description:
      "Your online store should work as hard as you do. We build secure, high-performing eCommerce websites that make shopping effortless and turn visitors into loyal customers.",
    icon: ShoppingCart,
    color: "#0891B2",
  },
];

const stats = [
  { value: "120+", label: "Creative Projects\nDelivered" },
  { value: "98%", label: "Client\nSatisfaction Rate" },
  { value: "50+", label: "Brands Scaled\nDigitally" },
  { value: "24/7", label: "Creative & Tech\nSupport" },
];

const VISIBLE_COUNT = 4;

// Converts a hex color to an rgba() string at the given alpha, used for the
// icon circle's tinted background before hover.
function hexToRgba(hex, alpha) {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function ServiceCard({ service, index, isNew }) {
  const Icon = service.icon;

  return (
    <div
      className="group relative rounded-[16px] border border-black/10 p-6
                 flex flex-col justify-between min-h-[220px] sm:min-h-[260px]
                 cursor-pointer overflow-hidden
                 transition-[background-color,border-color,transform] duration-300 ease-out
                 hover:-translate-y-1 hover:border-[#1e3a8a] hover:bg-[#1e3a8a]"
      style={{
        "--accent": service.color,
        ...(isNew
          ? {
              animation: `fadeSlideIn 0.45s ease-out both`,
              animationDelay: `${(index % VISIBLE_COUNT) * 70}ms`,
            }
          : {}),
      }}
    >
      {/* Icon */}
      <div
        className="w-11 h-11 rounded-full flex items-center justify-center
                   border transition-colors duration-300
                   group-hover:border-white/25 group-hover:bg-white/10"
        style={{
          borderColor: hexToRgba(service.color, 0.3),
          backgroundColor: hexToRgba(service.color, 0.1),
        }}
      >
        <Icon
          size={18}
          strokeWidth={1.75}
          className="text-[var(--accent)] transition-colors duration-300 group-hover:text-white"
        />
      </div>

      {/* Text */}
      <div className="mt-8">
        <div className="flex items-center justify-between gap-2 mb-2">
          <h3
            className="text-black font-medium text-base md:text-lg transition-colors duration-300 group-hover:text-white"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            {service.title}
          </h3>
          <ArrowUpRight
            size={16}
            strokeWidth={1.5}
            className="text-[var(--accent)] shrink-0 -translate-x-1 -translate-y-1 opacity-0
                       transition-all duration-300 ease-out
                       group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100
                       group-hover:text-white"
          />
        </div>
        <p
          className="text-gray-600 text-xs leading-relaxed transition-colors duration-300 group-hover:text-white/70"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          {service.description}
        </p>
      </div>
    </div>
  );
}

export default function ServicesSection() {
  const [expanded, setExpanded] = useState(false);
  const visibleServices = expanded
    ? services
    : services.slice(0, VISIBLE_COUNT);

  return (
    <>
      <style>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* ── Services Section ── */}
      <section className="bg-white w-full px-5 sm:px-8 md:px-14 py-10 sm:py-12 md:py-14">
        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <h2
              className="text-black mb-2"
              style={{
                fontFamily: '"Helvetica Neue", sans-serif',
                fontWeight: 400,
                fontStyle: "normal",
                fontSize: "clamp(24px, 6vw, 40px)",
                lineHeight: "1.1",
                letterSpacing: "0",
              }}
            >
              Explore all the services
            </h2>
            <p
              className="text-[#676767] text-sm max-w-2xl mb-0 md:mb-2"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Discover a range of premium picks—explore our categories and find
              what suits your needs the best
            </p>
          </div>

          <button
            className="self-start md:self-auto bg-[#0a0a0a] text-white text-sm font-medium
                       px-6 py-2.5 rounded-full hover:bg-black/80 transition-colors duration-200 whitespace-nowrap"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            View All
          </button>
        </div>

        {/* Responsive grid */}
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {visibleServices.map((service, i) => (
            <ServiceCard
              key={service.title}
              service={service}
              index={i}
              isNew={expanded && i >= VISIBLE_COUNT}
            />
          ))}
        </div>

        {/* View more / View less toggle */}
        <div className="flex justify-center mt-10">
          <button
            onClick={() => setExpanded((prev) => !prev)}
            className="group flex items-center gap-2 text-sm font-medium text-black
                       border border-black/15 rounded-full px-6 py-2.5
                       hover:bg-black hover:text-white hover:border-black
                       transition-colors duration-300"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            {expanded ? "View less" : "View more"}
            <ChevronDown
              size={16}
              strokeWidth={1.5}
              className={`transition-transform duration-300 ${
                expanded ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>
      </section>

      {/* ── Stats Section ── */}
      <section className="bg-white w-full px-5 sm:px-8 md:px-14 py-10 sm:py-12 md:py-14 border-t border-gray-100">
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8 lg:gap-10">
          {/* Left: headline + description */}
          <div className="w-full lg:w-[35%]">
            <h2
              className="text-black mb-3 sm:mb-4"
              style={{
                fontFamily: '"Helvetica Neue", sans-serif',
                fontWeight: 400,
                fontStyle: "normal",
                fontSize: "clamp(22px, 5vw, 38px)",
                lineHeight: "1.2",
                letterSpacing: "0.5px",
              }}
            >
              ZeGenX – Empowering Brands with Creativity and Technology.
            </h2>
            <p
              className="text-[#676767] text-sm max-w-2xl mb-0"
              style={{
                fontFamily: "var(--font-sans)",
                letterSpacing: "0.2px",
                lineHeight: "1.5",
              }}
            >
              ZeGenX is a next-generation marketing and IT company helping
              brands build powerful digital identities, scalable tech solutions,
              and high-performing online experiences. From branding and UI/UX to
              development, SEO, and digital growth.
            </p>
          </div>

          {/* Right: 4 stats */}
          <div className="w-full flex-1 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-6">
            {stats.map((stat, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <span
                  className="text-black font-medium mb-1"
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "clamp(26px, 5vw, 44px)",
                    lineHeight: 1,
                  }}
                >
                  {stat.value}
                </span>
                <span
                  className="text-[#676767] text-xs text-center leading-relaxed whitespace-pre-line"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
