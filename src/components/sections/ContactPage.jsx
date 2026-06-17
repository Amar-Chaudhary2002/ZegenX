import React, { useState } from "react";
import Navbar from "../layout/Navbar";
import Footer from "../layout/Footer";
import contactBg from "../../assets/contact-bg.webp";
import instagramIcon from "../../assets/instagram.webp";
import facebookIcon from "../../assets/facebook.webp";
import youtubeIcon from "../../assets/youtube.webp";
import linkedinIcon from "../../assets/linkedin.webp";
import xIcon from "../../assets/x.webp";
import pinterestIcon from "../../assets/pinterest.webp";

const socials = [
  { name: "Instagram", icon: instagramIcon, href: "#" },
  { name: "Facebook", icon: facebookIcon, href: "#" },
  { name: "YouTube", icon: youtubeIcon, href: "#" },
  { name: "LinkedIn", icon: linkedinIcon, href: "#" },
  { name: "X", icon: xIcon, href: "#" },
  { name: "Pinterest", icon: pinterestIcon, href: "#" },
];

const contactInfo = [
  {
    label: "Email",
    value: "support@zegenx.com",
    href: "mailto:support@zegenx.com",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-10 6L2 7" />
      </svg>
    ),
  },
  {
    label: "Phone / WhatsApp",
    value: "+91 12345 67890",
    href: "tel:+911234567890",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
      </svg>
    ),
  },
  {
    label: "Address",
    value: "Office 210, Al Saqr Business Tower, Dubai, UAE",
    href: "#",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
];

const faqs = [
  {
    q: "What services does ZeGenX offer?",
    a: "We provide branding, website development, UI/UX design, SEO, digital marketing, social media management, and custom IT solutions.",
  },
  {
    q: "Do you work with startups and established businesses?",
    a: "Yes. We partner with early-stage startups as well as established brands, tailoring our approach to fit each stage of growth.",
  },
  {
    q: "Can ZeGenX handle both branding and development?",
    a: "Absolutely. We handle the full journey from brand identity and design through to development, launch, and ongoing optimization.",
  },
  {
    q: "How long does it take to complete a project?",
    a: "Timelines depend on scope, but most projects run between 3 and 10 weeks. We share a clear schedule before we begin.",
  },
  {
    q: "Do you provide ongoing support after project completion?",
    a: "Yes. We offer maintenance, updates, and growth support packages so your product keeps performing after launch.",
  },
];

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  lookingFor: "",
  message: "",
  consent: false,
};

export default function ContactPage() {
  const [form, setForm] = useState(initialForm);
  const [openFaq, setOpenFaq] = useState(0);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Contact form:", form);
    // TODO: Connect API here
  };

  const inputClass =
    "w-full bg-transparent border-b border-gray-300 py-3 text-sm text-gray-800 placeholder-gray-400 focus:border-[#23004F] focus:outline-none transition-colors";

  return (
    <div className="w-full bg-white">
      {/* ── Hero Section ── */}
      <section className="relative w-full min-h-[60vh] md:min-h-[70vh] flex items-center justify-center overflow-hidden">
        <img
          src={contactBg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white" />
        <div className="absolute top-0 left-0 right-0 z-50">
          <Navbar />
        </div>
        <h1
          className="relative z-10 text-white text-center text-5xl sm:text-6xl md:text-7xl px-4"
          style={{
            fontFamily: "var(--font-garamond)",
            letterSpacing: "-0.02em",
          }}
        >
          Contact Us
        </h1>
      </section>

      {/* ── Get In Touch + Form ── */}
      <section className="px-6 sm:px-8 md:px-14 lg:px-20 py-14 md:py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Side */}
          <div>
            <h2
              className="text-gray-900 text-2xl sm:text-3xl md:text-4xl leading-snug mb-5"
              style={{ fontFamily: "var(--font-garamond)" }}
            >
              Get In Touch with ZeGenX&mdash;
              <br />
              where creativity meets technology.
            </h2>
            <p
              className="text-gray-500 text-sm leading-7 max-w-md mb-6"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              ZeGenX is a next-generation marketing and IT company helping
              brands build powerful digital identities, scalable tech solutions,
              and high-performing online experiences. From branding and UI/UX to
              development, SEO, and digital growth.
            </p>
            <p
              className="text-[#23004F] text-sm font-medium mb-6"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Email:{" "}
              <a href="mailto:zegenx@gmail.com" className="hover:underline">
                zegenx@gmail.com
              </a>
            </p>
            <div className="flex items-center gap-3 flex-wrap">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:border-[#23004F] hover:bg-[#23004F] group transition-colors duration-300"
                >
                  <img
                    src={s.icon}
                    alt={s.name}
                    className="w-4 h-4 object-contain group-hover:brightness-0 group-hover:invert transition"
                    loading="lazy"
                    draggable={false}
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Right Side Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={form.firstName}
                onChange={handleChange}
                className={inputClass}
                style={{ fontFamily: "var(--font-sans)" }}
              />
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={form.lastName}
                onChange={handleChange}
                className={inputClass}
                style={{ fontFamily: "var(--font-sans)" }}
              />
            </div>
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              className={inputClass}
              style={{ fontFamily: "var(--font-sans)" }}
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              className={inputClass}
              style={{ fontFamily: "var(--font-sans)" }}
            />
            <select
              name="lookingFor"
              value={form.lookingFor}
              onChange={handleChange}
              className={`${inputClass} ${form.lookingFor ? "text-gray-800" : "text-gray-400"}`}
              style={{ fontFamily: "var(--font-sans)" }}
            >
              <option value="" disabled>
                Looking For
              </option>
              <option value="branding">Branding &amp; Identity</option>
              <option value="website">Website Development</option>
              <option value="seo">SEO Optimization</option>
              <option value="social">Social Media Marketing</option>
              <option value="other">Other</option>
            </select>
            <textarea
              name="message"
              placeholder="Message"
              rows={3}
              value={form.message}
              onChange={handleChange}
              className={`${inputClass} resize-none`}
              style={{ fontFamily: "var(--font-sans)" }}
            />
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="consent"
                checked={form.consent}
                onChange={handleChange}
                className="mt-0.5 w-4 h-4 accent-[#23004F] flex-shrink-0"
              />
              <span
                className="text-gray-500 text-xs leading-5"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                By submitting this form, you consent to receive updates from
                ZeGenX via email, WhatsApp, and other digital channels. We
                respect your privacy.
              </span>
            </label>
            <button
              type="submit"
              className="w-full bg-black text-white text-sm font-medium py-4 rounded-full hover:bg-gray-900 transition-colors duration-200"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Submit
            </button>
          </form>
        </div>
      </section>

      {/* ── Purple info card ── */}
      <section className="px-6 sm:px-8 md:px-14 lg:px-20 pb-14 md:pb-20">
        <div
          className="max-w-7xl mx-auto rounded-2xl px-7 sm:px-10 md:px-14 py-10 md:py-12"
          style={{ backgroundColor: "#23004F" }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_2fr] gap-10 lg:gap-12 items-center">
            {/* heading */}
            <div>
              <h3
                className="text-white text-2xl sm:text-3xl leading-snug mb-4"
                style={{ fontFamily: "var(--font-garamond)" }}
              >
                ZeGenX &mdash; where creativity meets technology.
              </h3>
              <p
                className="text-white/55 text-sm leading-7 max-w-sm"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                ZeGenX is a next-generation marketing and IT company helping
                brands build powerful digital identities, scalable tech
                solutions, and high-performing online experiences.
              </p>
            </div>

            {/* info items */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {contactInfo.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-start gap-4 group"
                >
                  <span className="w-11 h-11 rounded-full bg-white/10 group-hover:bg-white/20 text-white flex items-center justify-center flex-shrink-0 transition-colors duration-300">
                    {item.icon}
                  </span>

                  <div className="min-w-0">
                    <p
                      className="text-white text-sm font-semibold mb-1"
                      style={{ fontFamily: "var(--font-sans)" }}
                    >
                      {item.label}
                    </p>

                    <p
                      className="text-white/55 text-xs leading-5 break-words"
                      style={{ fontFamily: "var(--font-sans)" }}
                    >
                      {item.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="px-6 sm:px-8 md:px-14 lg:px-20 pb-16 md:pb-24">
        <div className="max-w-3xl mx-auto">
          <h2
            className="text-gray-900 text-center text-3xl sm:text-4xl mb-3"
            style={{ fontFamily: "var(--font-garamond)" }}
          >
            Frequently Asked Questions
          </h2>
          <p
            className="text-gray-500 text-sm text-center mb-10"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            Discover our story of design and purpose &mdash; crafted with
            precision, built on trust, and driven by results.
          </p>

          <div className="flex flex-col">
            {faqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={faq.q} className="border-b border-gray-200">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : i)}
                    className="w-full flex items-center justify-between gap-4 py-5 text-left"
                  >
                    <span
                      className="text-gray-900 text-sm sm:text-base font-medium"
                      style={{ fontFamily: "var(--font-sans)" }}
                    >
                      {faq.q}
                    </span>
                    <span
                      className={`flex-shrink-0 w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                    >
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      >
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                    </span>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-40 pb-5" : "max-h-0"}`}
                  >
                    <p
                      className="text-gray-500 text-sm leading-6 pr-8"
                      style={{ fontFamily: "var(--font-sans)" }}
                    >
                      {faq.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
