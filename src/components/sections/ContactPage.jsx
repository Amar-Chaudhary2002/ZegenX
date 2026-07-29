import React, { useState } from "react";
import Navbar from "../layout/Navbar";
import contactBg from "../../assets/contact-bg.webp";
import instagramIcon from "../../assets/instagram.webp";
import facebookIcon from "../../assets/facebook.webp";
import youtubeIcon from "../../assets/youtube.webp";
import linkedinIcon from "../../assets/linkedin.webp";
import xIcon from "../../assets/x.webp";
import pinterestIcon from "../../assets/pinterest.webp";
import { submitLeadForm } from "../../services/leadApi";

// Shared type scale — fixed size on every screen. Font families untouched.
const BODY_PX = "16px"; // descriptions, body, form fields, labels
const BTN_PX = "15px"; // buttons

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
    value: "info@zegenx.com",
    href: "mailto:info@zegenx.com",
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
    value:
      "ZEGENX Pvt Ltd, Nawadih, 8 lane road, near Birsa munda Park. Dhanbad - 826001",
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
  const [errors, setErrors] = useState({});
  const [openFaq, setOpenFaq] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    // Clear the error for a field as soon as the user starts fixing it
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (data) => {
    const errs = {};
    if (!data.firstName.trim()) errs.firstName = "First name is required";
    if (!data.lastName.trim()) errs.lastName = "Last name is required";

    if (!data.email.trim()) {
      errs.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      errs.email = "Enter a valid email address";
    }

    if (!data.phone.trim()) {
      errs.phone = "Phone number is required";
    } else if (!/^[0-9+\-\s()]{7,15}$/.test(data.phone.trim())) {
      errs.phone = "Enter a valid phone number";
    }

    if (!data.lookingFor) errs.lookingFor = "Please select an option";
    if (!data.message.trim()) errs.message = "Message cannot be empty";
    if (!data.consent) errs.consent = "Please accept to continue";

    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    setSubmitError("");

    if (Object.keys(validationErrors).length > 0) {
      setSubmitted(false);
      return;
    }

    const payload = {
      name: `${form.firstName.trim()} ${form.lastName.trim()}`.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      message: `[${form.lookingFor}] ${form.message.trim()}`,
    };

    try {
      setIsSubmitting(true);
      await submitLeadForm(payload);
      setSubmitted(true);
      setForm(initialForm);
    } catch (err) {
      console.error("Lead form submission error:", err);
      setSubmitted(false);
      setSubmitError(
        "Something went wrong while sending your message. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const getInputClass = (field) =>
    `w-full bg-transparent border-b py-2.5 sm:py-3 text-gray-800 placeholder-gray-400 focus:outline-none transition-colors ${
      errors[field]
        ? "border-red-400 focus:border-red-500"
        : "border-gray-300 focus:border-[#23004F]"
    }`;

  const ErrorText = ({ field }) =>
    errors[field] ? (
      <p className="text-red-500 text-xs mt-1.5" role="alert">
        {errors[field]}
      </p>
    ) : null;

  return (
    <div className="w-full bg-white overflow-x-hidden">
      {/* ── Hero Section ── */}
      <section className="relative w-full min-h-[50vh] sm:min-h-[60vh] md:min-h-[70vh] flex items-center justify-center overflow-hidden">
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
          className="relative z-10 text-white text-center text-4xl sm:text-6xl md:text-7xl px-4"
          style={{
            fontFamily: "var(--font-garamond)",
            letterSpacing: "-0.02em",
          }}
        >
          Contact Us
        </h1>
      </section>

      {/* ── Get In Touch + Form ── */}
      <section className="px-5 sm:px-8 md:px-14 lg:px-20 py-10 sm:py-14 md:py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-20">
          {/* Left Side */}
          <div>
            <h2
              className="text-black mb-3"
              style={{
                fontFamily: '"Helvetica Neue", sans-serif',
                fontWeight: 400,
                fontStyle: "normal",
                fontSize: "clamp(24px, 5vw, 40px)",
                lineHeight: "1.15",
                letterSpacing: "0",
              }}
            >
              Get In Touch with ZeGenX&mdash;
              <br className="hidden sm:block" />
              where creativity meets technology.
            </h2>
            <p
              className="text-[#676767] max-w-xl"
              style={{
                fontFamily: "var(--font-Helvetica Neue)",
                fontSize: BODY_PX,
              }}
            >
              ZeGenX is a next-generation marketing and IT company helping
              brands build powerful digital identities, scalable tech solutions,
              and high-performing online experiences. From branding and UI/UX to
              development, SEO, and digital growth.
            </p>
            <p
              className="text-[#23004F] font-medium mb-6 mt-3"
              style={{ fontFamily: "var(--font-sans)", fontSize: BODY_PX }}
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
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-gray-300 flex items-center justify-center hover:border-[#23004F] hover:bg-[#23004F] group transition-colors duration-300"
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
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-5 sm:gap-6 bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-8"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
              <div>
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  value={form.firstName}
                  onChange={handleChange}
                  className={getInputClass("firstName")}
                  style={{ fontFamily: "var(--font-sans)", fontSize: BODY_PX }}
                />
                <ErrorText field="firstName" />
              </div>
              <div>
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  value={form.lastName}
                  onChange={handleChange}
                  className={getInputClass("lastName")}
                  style={{ fontFamily: "var(--font-sans)", fontSize: BODY_PX }}
                />
                <ErrorText field="lastName" />
              </div>
            </div>

            <div>
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                className={getInputClass("email")}
                style={{ fontFamily: "var(--font-sans)", fontSize: BODY_PX }}
              />
              <ErrorText field="email" />
            </div>

            <div>
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
                className={getInputClass("phone")}
                style={{ fontFamily: "var(--font-sans)", fontSize: BODY_PX }}
              />
              <ErrorText field="phone" />
            </div>

            <div>
              <select
                name="lookingFor"
                value={form.lookingFor}
                onChange={handleChange}
                className={`${getInputClass("lookingFor")} ${
                  form.lookingFor ? "text-gray-800" : "text-gray-400"
                }`}
                style={{ fontFamily: "var(--font-sans)", fontSize: BODY_PX }}
              >
                <option value="" disabled>
                  Looking For
                </option>
                <option value="branding">Branding &amp; Identity</option>
                <option value="website">Website Development</option>
                <option value="seo">SEO Optimization</option>
                <option value="website">Android Development</option>
                <option value="social">Social Media Marketing</option>
                <option value="other">Other</option>
              </select>
              <ErrorText field="lookingFor" />
            </div>

            <div>
              <textarea
                name="message"
                placeholder="Message"
                rows={3}
                value={form.message}
                onChange={handleChange}
                className={`${getInputClass("message")} resize-none`}
                style={{ fontFamily: "var(--font-sans)", fontSize: BODY_PX }}
              />
              <ErrorText field="message" />
            </div>

            <div>
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="consent"
                  checked={form.consent}
                  onChange={handleChange}
                  className="mt-0.5 w-4 h-4 accent-[#23004F] flex-shrink-0"
                />
                <span
                  className="text-gray-500 leading-5"
                  style={{ fontFamily: "var(--font-sans)", fontSize: BODY_PX }}
                >
                  By submitting this form, you consent to receive updates from
                  ZeGenX via email, WhatsApp, and other digital channels. We
                  respect your privacy.
                </span>
              </label>
              <ErrorText field="consent" />
            </div>

            {submitted && (
              <p
                className="text-green-600 font-medium"
                style={{ fontSize: BODY_PX }}
              >
                Thanks! Your message has been sent.
              </p>
            )}

            {submitError && (
              <p
                className="text-red-500 font-medium"
                role="alert"
                style={{ fontSize: BODY_PX }}
              >
                {submitError}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="self-start px-8 py-2.5 rounded-full bg-black text-white font-medium hover:bg-gray-900 active:scale-[0.98] transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
              style={{ fontFamily: "var(--font-sans)", fontSize: BTN_PX }}
            >
              {isSubmitting ? "Sending..." : "Submit"}
            </button>
          </form>
        </div>
      </section>

      {/* ── Purple info card ── */}
      <section className="px-5 sm:px-8 md:px-14 lg:px-20 pb-10 sm:pb-14 md:pb-20">
        <div
          className="max-w-7xl mx-auto rounded-2xl px-6 sm:px-10 md:px-14 py-8 sm:py-10 md:py-12"
          style={{ backgroundColor: "#23004F" }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_2fr] gap-8 sm:gap-10 lg:gap-12 items-center">
            {/* heading */}
            <div>
              <h3
                className="text-white text-xl sm:text-2xl md:text-3xl leading-snug mb-4"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                ZeGenX &mdash; where creativity meets technology.
              </h3>
              <p
                className="text-white/80 leading-7 max-w-sm"
                style={{ fontFamily: "var(--font-sans)", fontSize: BODY_PX }}
              >
                ZeGenX is a next-generation marketing and IT company helping
                brands build powerful digital identities, scalable tech
                solutions, and high-performing online experiences.
              </p>
            </div>

            {/* info items */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
              {contactInfo.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-start gap-4 group"
                >
                  <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/10 group-hover:bg-white/20 text-white flex items-center justify-center flex-shrink-0 transition-colors duration-300">
                    {item.icon}
                  </span>

                  <div className="min-w-0">
                    <p
                      className="text-white font-semibold mb-1"
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontSize: BODY_PX,
                      }}
                    >
                      {item.label}
                    </p>

                    <p
                      className="text-white/80 leading-5 break-words"
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontSize: BODY_PX,
                      }}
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
      <section className="px-5 sm:px-8 md:px-14 lg:px-20 pb-14 sm:pb-16 md:pb-24">
        <div className="max-w-3xl mx-auto">
          <h2
            className="text-black mb-3 text-center"
            style={{
              fontFamily: '"Helvetica Neue", sans-serif',
              fontWeight: 400,
              fontStyle: "normal",
              fontSize: "clamp(24px, 5vw, 40px)",
              lineHeight: "1.15",
              letterSpacing: "0",
            }}
          >
            Frequently Asked Questions
          </h2>
          <p
            className="text-[#676767] max-w-2xl mx-auto mb-8 sm:mb-10 text-center"
            style={{
              fontFamily: "var(--font-Helvetica Neue)",
              fontSize: BODY_PX,
            }}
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
                    className="w-full flex items-center justify-between gap-4 py-4 sm:py-5 text-left"
                  >
                    <span
                      className="text-black font-medium min-w-0"
                      style={{
                        fontFamily: "var(--font-Helvetica Neue)",
                        fontSize: BODY_PX,
                      }}
                    >
                      {faq.q}
                    </span>
                    <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border border-[#23004F] text-[#23004F] text-[15px] font-normal leading-none">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      isOpen ? "max-h-40 pb-5" : "max-h-0"
                    }`}
                  >
                    <p
                      className="text-[#676767] leading-6 pr-4"
                      style={{
                        fontFamily: "var(--font-Helvetica Neue)",
                        fontSize: BODY_PX,
                      }}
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
    </div>
  );
}
