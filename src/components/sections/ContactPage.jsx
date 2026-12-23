// src/components/sections/ContactPage.jsx

import { useState } from "react";
import contactBg from "../../assets/contact-bg.webp";
import instagramIcon from "../../assets/instagram.webp";
import facebookIcon from "../../assets/facebook.webp";
// import youtubeIcon from "../../assets/youtube.webp";
import linkedinIcon from "../../assets/linkedin.webp";
import xIcon from "../../assets/x.webp";
// import pinterestIcon from "../../assets/pinterest.webp";
import { submitLeadForm } from "../../services/leadApi";

import SEO from "../SEO";
import { COMPANY, COMPANY_ADDRESS } from "../../data/companyInfo";

// Shared type scale — fixed size on every screen.
// Font families and visual design remain unchanged.
const BODY_PX = "16px";
const BTN_PX = "15px";

const socials = [
  {
    name: "Instagram",
    icon: instagramIcon,
    href: "https://www.instagram.com/zegenx?stkn=azdpYm02b2pjMWt6",
  },
  {
    name: "Facebook",
    icon: facebookIcon,
    href: "https://www.facebook.com/share/1981XgeSHM/",
  },
  // {
  //   name: "YouTube",
  //   icon: youtubeIcon,
  //   href: "#",
  // },
  {
    name: "LinkedIn",
    icon: linkedinIcon,
    href: "https://www.linkedin.com/company/zegenx-solution-pvt-ltd/",
  },
  {
    name: "X",
    icon: xIcon,
    href: "https://x.com/zegenx",
  },
//   {
//     name: "Pinterest",
//     icon: pinterestIcon,
//     href: "#",
//   },
];

const contactInfo = [
  {
    label: "Email",
    value: COMPANY.email,
    href: `mailto:${COMPANY.email}`,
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
        aria-hidden="true"
      >
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-10 6L2 7" />
      </svg>
    ),
  },
  {
    label: "Phone / WhatsApp",
    value: COMPANY.phoneDisplay,
    href: `tel:${COMPANY.phone}`,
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
        aria-hidden="true"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
      </svg>
    ),
  },
  {
    label: "Address",
    value: `${COMPANY.legalName}, ${COMPANY_ADDRESS}`,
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
        aria-hidden="true"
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
    a: "ZeGenX provides web development, custom application development, AI solutions, automated testing, UI/UX design, ERP software development, LMS solutions, cloud and IT consulting, maintenance and support, SEO, and digital marketing.",
  },
  {
    q: "Do you work with startups and established businesses?",
    a: "Yes. We work with early-stage startups as well as established businesses, tailoring our technology, design, and digital marketing solutions to their goals and requirements.",
  },
  {
    q: "Can ZeGenX handle both branding and development?",
    a: "Yes. We can support the digital journey from design and branding through website or application development, launch, and ongoing optimization, depending on the project's requirements.",
  },
  {
    q: "How long does it take to complete a project?",
    a: "Project timelines depend on the scope, features, complexity, and required integrations. Before development begins, we define the requirements and share an expected timeline with the client.",
  },
  {
    q: "Do you provide ongoing support after project completion?",
    a: "Yes. We can provide ongoing maintenance, updates, technical assistance, optimization, and growth support after a project has been launched.",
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

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }

    if (submitted) {
      setSubmitted(false);
    }

    if (submitError) {
      setSubmitError("");
    }
  };

  const validate = (data) => {
    const errs = {};

    if (!data.firstName.trim()) {
      errs.firstName = "First name is required";
    }

    if (!data.lastName.trim()) {
      errs.lastName = "Last name is required";
    }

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

    if (!data.lookingFor) {
      errs.lookingFor = "Please select an option";
    }

    if (!data.message.trim()) {
      errs.message = "Message cannot be empty";
    }

    if (!data.consent) {
      errs.consent = "Please accept to continue";
    }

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
      setErrors({});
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


  return (
    <div className="w-full bg-white overflow-x-hidden">
      {/* =================================================
          SEO
      ================================================== */}

      <SEO
        title="Contact ZeGenX | Technology & Digital Solutions"
        description="Contact ZeGenX for web development, custom software, AI solutions, mobile app development, UI/UX design, digital marketing, and technology solutions for growing businesses."
        path="/contact"
        breadcrumbs={[
          {
            name: "Home",
            path: "/",
          },
          {
            name: "Contact",
            path: "/contact",
          },
        ]}
      />

      {/* =================================================
          HERO SECTION
      ================================================== */}

      <section
        className="
          relative
          w-full
          min-h-[50vh]
          sm:min-h-[60vh]
          md:min-h-[70vh]
          flex
          items-center
          justify-center
          overflow-hidden
        "
        aria-labelledby="contact-page-title"
      >
        <img
          src={contactBg}
          alt=""
          aria-hidden="true"
          className="
            absolute
            inset-0
            w-full
            h-full
            object-cover
          "
          width="1920"
          height="1080"
          decoding="async"
          draggable={false}
        />

        <div
          className="
            absolute
            inset-0
            bg-linear-to-b
            from-transparent
            via-transparent
            to-white
          "
          aria-hidden="true"
        />

        <h1
          id="contact-page-title"
          className="
            relative
            z-10
            text-white
            text-center
            text-4xl
            sm:text-6xl
            md:text-7xl
            px-4
          "
          style={{
            fontFamily: "var(--font-garamond)",
            letterSpacing: "-0.02em",
          }}
        >
          Contact Us
        </h1>
      </section>

      {/* =================================================
          GET IN TOUCH + FORM
      ================================================== */}

      <section
        className="
          px-5
          sm:px-8
          md:px-14
          lg:px-20
          py-10
          sm:py-14
          md:py-20
        "
        aria-labelledby="get-in-touch-heading"
      >
        <div
          className="
            max-w-7xl
            mx-auto
            grid
            grid-cols-1
            lg:grid-cols-2
            gap-10
            sm:gap-12
            lg:gap-20
          "
        >
          {/* Left Side */}

          <div>
            <h2
              id="get-in-touch-heading"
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
              className="
                text-[#676767]
                max-w-xl
              "
              style={{
                fontFamily: "var(--font-Helvetica Neue)",
                fontSize: BODY_PX,
              }}
            >
              ZeGenX is a technology and digital solutions company helping
              businesses build strong digital identities, scalable technology
              solutions, and high-performing online experiences. From web
              development and UI/UX design to AI, custom applications, SEO, and
              digital growth, we help businesses turn ideas into practical
              digital solutions.
            </p>

            <p
              className="
                text-[#23004F]
                font-medium
                mb-6
                mt-3
              "
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: BODY_PX,
              }}
            >
              Email:{" "}
              <a
                href={`mailto:${COMPANY.email}`}
                className="
                  hover:underline
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#23004F]
                  focus-visible:ring-offset-2
                  rounded-sm
                "
              >
                {COMPANY.email}
              </a>
            </p>

            {/* Social Links */}

            <div
              className="
                flex
                items-center
                gap-3
                flex-wrap
              "
              aria-label="ZeGenX social media"
            >
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`ZeGenX on ${social.name}`}
                  className="
                    w-12
                    h-8
                    sm:w-10
                    sm:h-10
                    rounded-full
                    //border
                   // border-gray-300
                    flex
                    items-center
                    justify-center
                    //hover:border-[#23004F]
                    //hover:bg-[#23004F]
                    group
                    transition-colors
                    duration-300
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-[#23004F]
                    focus-visible:ring-offset-2
                  "
                >
                  <img
                    src={social.icon}
                    alt=""
                    aria-hidden="true"
                    className="
                      w-8
                      h-8
                      object-contain
                      //group-hover:brightness-0
                      //group-hover:invert
                      transition
                    "
                    width="16"
                    height="16"
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                </a>
              ))}
            </div>
          </div>

          {/* =================================================
              CONTACT FORM
          ================================================== */}

          <form
            onSubmit={handleSubmit}
            noValidate
            aria-labelledby="contact-form-heading"
            className="
              flex
              flex-col
              gap-5
              sm:gap-6
              bg-white
              rounded-2xl
              border
              border-gray-100
              shadow-sm
              p-5
              sm:p-8
            "
          >
            <h2 id="contact-form-heading" className="sr-only">
              Contact ZeGenX
            </h2>

            {/* First + Last Name */}

            <div
              className="
                grid
                grid-cols-1
                sm:grid-cols-2
                gap-5
                sm:gap-6
              "
            >
              <div>
                <label htmlFor="firstName" className="sr-only">
                  First Name
                </label>

                <input
                  id="firstName"
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  value={form.firstName}
                  onChange={handleChange}
                  autoComplete="given-name"
                  aria-invalid={Boolean(errors.firstName)}
                  aria-describedby={
                    errors.firstName ? "firstName-error" : undefined
                  }
                  className={getInputClass("firstName")}
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: BODY_PX,
                  }}
                />

                {errors.firstName && (
                  <p
                    id="firstName-error"
                    className="
                      text-red-500
                      text-xs
                      mt-1.5
                    "
                    role="alert"
                  >
                    {errors.firstName}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="lastName" className="sr-only">
                  Last Name
                </label>

                <input
                  id="lastName"
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  value={form.lastName}
                  onChange={handleChange}
                  autoComplete="family-name"
                  aria-invalid={Boolean(errors.lastName)}
                  aria-describedby={
                    errors.lastName ? "lastName-error" : undefined
                  }
                  className={getInputClass("lastName")}
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: BODY_PX,
                  }}
                />

                {errors.lastName && (
                  <p
                    id="lastName-error"
                    className="
                      text-red-500
                      text-xs
                      mt-1.5
                    "
                    role="alert"
                  >
                    {errors.lastName}
                  </p>
                )}
              </div>
            </div>

            {/* Email */}

            <div>
              <label htmlFor="email" className="sr-only">
                Email Address
              </label>

              <input
                id="email"
                type="email"
                name="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                autoComplete="email"
                inputMode="email"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
                className={getInputClass("email")}
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: BODY_PX,
                }}
              />

              {errors.email && (
                <p
                  id="email-error"
                  className="
                    text-red-500
                    text-xs
                    mt-1.5
                  "
                  role="alert"
                >
                  {errors.email}
                </p>
              )}
            </div>

            {/* Phone */}

            <div>
              <label htmlFor="phone" className="sr-only">
                Phone Number
              </label>

              <input
                id="phone"
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
                autoComplete="tel"
                inputMode="tel"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "phone-error" : undefined}
                className={getInputClass("phone")}
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: BODY_PX,
                }}
              />

              {errors.phone && (
                <p
                  id="phone-error"
                  className="
                    text-red-500
                    text-xs
                    mt-1.5
                  "
                  role="alert"
                >
                  {errors.phone}
                </p>
              )}
            </div>

            {/* Looking For */}

            <div>
              <label htmlFor="lookingFor" className="sr-only">
                What are you looking for?
              </label>

              <select
                id="lookingFor"
                name="lookingFor"
                value={form.lookingFor}
                onChange={handleChange}
                aria-invalid={Boolean(errors.lookingFor)}
                aria-describedby={
                  errors.lookingFor ? "lookingFor-error" : undefined
                }
                className={`${getInputClass("lookingFor")} ${
                  form.lookingFor ? "text-gray-800" : "text-gray-400"
                }`}
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: BODY_PX,
                }}
              >
                <option value="" disabled>
                  Looking For
                </option>

                <option value="branding">Branding &amp; Identity</option>

                <option value="website">Website Development</option>

                <option value="seo">SEO Optimization</option>

                <option value="app">Android &amp; iOS App Development</option>

                <option value="ai">AI Development &amp; Automation</option>

                <option value="erp">ERP Software Development</option>

                <option value="lms">LMS Development</option>

                <option value="design">UI/UX Design</option>

                <option value="testing">Automated Testing</option>

                <option value="social">Digital Marketing</option>

                <option value="other">Other</option>
              </select>

              {errors.lookingFor && (
                <p
                  id="lookingFor-error"
                  className="
                    text-red-500
                    text-xs
                    mt-1.5
                  "
                  role="alert"
                >
                  {errors.lookingFor}
                </p>
              )}
            </div>

            {/* Message */}

            <div>
              <label htmlFor="message" className="sr-only">
                Message
              </label>

              <textarea
                id="message"
                name="message"
                placeholder="Message"
                rows={3}
                value={form.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
                className={`${getInputClass("message")} resize-none`}
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: BODY_PX,
                }}
              />

              {errors.message && (
                <p
                  id="message-error"
                  className="
                    text-red-500
                    text-xs
                    mt-1.5
                  "
                  role="alert"
                >
                  {errors.message}
                </p>
              )}
            </div>

            {/* Consent */}

            <div>
              <label
                htmlFor="consent"
                className="
                  flex
                  items-start
                  gap-3
                  cursor-pointer
                "
              >
                <input
                  id="consent"
                  type="checkbox"
                  name="consent"
                  checked={form.consent}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.consent)}
                  aria-describedby={
                    errors.consent ? "consent-error" : undefined
                  }
                  className="
                    mt-0.5
                    w-4
                    h-4
                    accent-[#23004F]
                    shrink-0
                  "
                />

                <span
                  className="
                    text-gray-500
                    leading-5
                  "
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: BODY_PX,
                  }}
                >
                  By submitting this form, you consent to receive updates from
                  ZeGenX via email, WhatsApp, and other digital channels. We
                  respect your privacy.
                </span>
              </label>

              {errors.consent && (
                <p
                  id="consent-error"
                  className="
                    text-red-500
                    text-xs
                    mt-1.5
                  "
                  role="alert"
                >
                  {errors.consent}
                </p>
              )}
            </div>

            {/* Success */}

            {submitted && (
              <p
                className="
                  text-green-600
                  font-medium
                "
                role="status"
                aria-live="polite"
                style={{
                  fontSize: BODY_PX,
                }}
              >
                Thanks! Your message has been sent.
              </p>
            )}

            {/* Error */}

            {submitError && (
              <p
                className="
                  text-red-500
                  font-medium
                "
                role="alert"
                aria-live="assertive"
                style={{
                  fontSize: BODY_PX,
                }}
              >
                {submitError}
              </p>
            )}

            {/* Submit */}

            <button
              type="submit"
              disabled={isSubmitting}
              className="
                self-start
                px-8
                py-2.5
                rounded-full
                bg-black
                text-white
                font-medium
                hover:bg-gray-900
                active:scale-[0.98]
                transition-all
                duration-200
                disabled:opacity-60
                disabled:cursor-not-allowed
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-black
                focus-visible:ring-offset-2
              "
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: BTN_PX,
              }}
            >
              {isSubmitting ? "Sending..." : "Submit"}
            </button>
          </form>
        </div>
      </section>

      {/* =================================================
          PURPLE INFORMATION CARD
      ================================================== */}

      <section
        className="
          px-5
          sm:px-8
          md:px-14
          lg:px-20
          pb-10
          sm:pb-14
          md:pb-20
        "
        aria-labelledby="company-info-heading"
      >
        <div
          className="
            max-w-7xl
            mx-auto
            rounded-2xl
            px-6
            sm:px-10
            md:px-14
            py-8
            sm:py-10
            md:py-12
          "
          style={{
            backgroundColor: "#23004F",
          }}
        >
          <div
            className="
              grid
              grid-cols-1
              lg:grid-cols-[1.2fr_2fr]
              gap-8
              sm:gap-10
              lg:gap-12
              items-center
            "
          >
            {/* Heading */}

            <div>
              <h2
                id="company-info-heading"
                className="
                  text-white
                  text-xl
                  sm:text-2xl
                  md:text-3xl
                  leading-snug
                  mb-4
                "
                style={{
                  fontFamily: "var(--font-sans)",
                }}
              >
                ZeGenX &mdash; where creativity meets technology.
              </h2>

              <p
                className="
                  text-white/80
                  leading-7
                  max-w-sm
                "
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: BODY_PX,
                }}
              >
                ZeGenX helps businesses build digital experiences and scalable
                technology solutions designed around their goals.
              </p>
            </div>

            {/* Contact information */}

            <div
              className="
                grid
                grid-cols-1
                sm:grid-cols-3
                gap-6
                sm:gap-8
              "
            >
              {contactInfo.map((item) => {
                const isAddress = item.label === "Address";

                return (
                  <div
                    key={item.label}
                    className="
                      flex
                      items-start
                      gap-4
                      group
                    "
                  >
                    <a
                      href={isAddress ? undefined : item.href}
                      aria-label={
                        isAddress ? undefined : `${item.label}: ${item.value}`
                      }
                      className="
                        flex
                        items-start
                        gap-4
                        min-w-0
                        w-full
                        focus-visible:outline-none
                        focus-visible:ring-2
                        focus-visible:ring-white
                        focus-visible:ring-offset-2
                        focus-visible:ring-offset-[#23004F]
                        rounded-sm
                      "
                    >
                      <span
                        className="
                          w-10
                          h-10
                          sm:w-11
                          sm:h-11
                          rounded-full
                          bg-white/10
                          group-hover:bg-white/20
                          text-white
                          flex
                          items-center
                          justify-center
                          shrink-0
                          transition-colors
                          duration-300
                        "
                      >
                        {item.icon}
                      </span>

                      <div className="min-w-0">
                        <p
                          className="
                            text-white
                            font-semibold
                            mb-1
                          "
                          style={{
                            fontFamily: "var(--font-sans)",
                            fontSize: BODY_PX,
                          }}
                        >
                          {item.label}
                        </p>

                        <p
                          className="
                            text-white/80
                            leading-5
                            wrap-break-word
                          "
                          style={{
                            fontFamily: "var(--font-sans)",
                            fontSize: BODY_PX,
                          }}
                        >
                          {item.value}
                        </p>
                      </div>
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================
          FAQ
      ================================================== */}

      <section
        className="
          px-5
          sm:px-8
          md:px-14
          lg:px-20
          pb-14
          sm:pb-16
          md:pb-24
        "
        aria-labelledby="contact-faq-heading"
      >
        <div className="max-w-3xl mx-auto">
          <h2
            id="contact-faq-heading"
            className="
              text-black
              mb-3
              text-center
            "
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
            className="
              text-[#676767]
              max-w-2xl
              mx-auto
              mb-8
              sm:mb-10
              text-center
            "
            style={{
              fontFamily: "var(--font-Helvetica Neue)",
              fontSize: BODY_PX,
            }}
          >
            Find answers to common questions about ZeGenX, our services,
            projects, and ongoing technology support.
          </p>

          <div className="flex flex-col">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              const questionId = `contact-faq-question-${index}`;

              const answerId = `contact-faq-answer-${index}`;

              return (
                <div
                  key={faq.q}
                  className="
                    border-b
                    border-gray-200
                  "
                >
                  <h3 className="m-0">
                    <button
                      id={questionId}
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      className="
                        w-full
                        flex
                        items-center
                        justify-between
                        gap-4
                        py-4
                        sm:py-5
                        text-left
                        focus-visible:outline-none
                        focus-visible:ring-2
                        focus-visible:ring-[#23004F]
                        focus-visible:ring-offset-2
                        rounded-sm
                      "
                    >
                      <span
                        className="
                          text-black
                          font-medium
                          min-w-0
                        "
                        style={{
                          fontFamily: "var(--font-Helvetica Neue)",
                          fontSize: BODY_PX,
                        }}
                      >
                        {faq.q}
                      </span>

                      <span
                        className="
                          flex
                          h-5
                          w-5
                          shrink-0
                          items-center
                          justify-center
                          rounded-full
                          border
                          border-[#23004F]
                          text-[#23004F]
                          text-[15px]
                          font-normal
                          leading-none
                        "
                        aria-hidden="true"
                      >
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                  </h3>

                  <div
                    id={answerId}
                    role="region"
                    aria-labelledby={questionId}
                    className={`
                      overflow-hidden
                      transition-all
                      duration-300
                      ${isOpen ? "max-h-40 pb-5" : "max-h-0"}
                    `}
                  >
                    <p
                      className="
                        text-[#676767]
                        leading-6
                        pr-4
                      "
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
