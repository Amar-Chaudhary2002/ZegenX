// src/components/sections/ContactPage.jsx

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronDown,
  CircleAlert,
  CircleCheck,
  LoaderCircle,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import contactBg from "../../assets/contact-bg.webp";
import { COMPANY, COMPANY_ADDRESS } from "../../data/companyInfo";
import { submitLeadForm } from "../../services/leadApi";

import SEO from "../SEO";

const SANS = { fontFamily: "var(--font-sans)" };

const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  COMPANY_ADDRESS,
)}`;

// Single-colour glyphs so every social icon shares one style.
const socials = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/zegenx",
    path: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-3.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/share/1981XgeSHM/",
    path: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3V2Z",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/zegenx-solution-pvt-ltd/",
    path: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2V9Zm2-7a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z",
  },
  {
    name: "X",
    href: COMPANY.xUrl,
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z",
  },
];

// Values are sent to the lead webhook, so keep them stable.
const serviceOptions = [
  { value: "branding", label: "Branding & Identity" },
  { value: "website", label: "Website Development" },
  { value: "seo", label: "SEO Optimization" },
  { value: "app", label: "Android & iOS App Development" },
  { value: "ai", label: "AI Development & Automation" },
  { value: "erp", label: "ERP Software Development" },
  { value: "lms", label: "LMS Development" },
  { value: "design", label: "UI/UX Design" },
  { value: "testing", label: "Automated Testing" },
  { value: "social", label: "Digital Marketing" },
  { value: "other", label: "Other" },
];

const steps = [
  {
    title: "We review your message",
    text: "Our team reads through the details you have shared.",
  },
  {
    title: "We discuss your needs",
    text: "We talk through your goals and requirements with you.",
  },
  {
    title: "We send a proposal",
    text: "You receive a proposal based on what we discussed.",
  },
];

const faqs = [
  {
    q: "What services does ZeGenX offer?",
    a: "ZeGenX provides web development, custom application development, AI solutions, automated testing, UI/UX design, ERP software development, LMS solutions, SEO, digital marketing, and other technology services.",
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

// Same order as the fields on screen, so focus lands on the first problem.
const fieldOrder = [
  "firstName",
  "lastName",
  "email",
  "phone",
  "lookingFor",
  "message",
];

function validate(data) {
  const errs = {};
  const email = data.email.trim();
  const phone = data.phone.trim();
  const phoneDigits = phone.replace(/\D/g, "").length;

  if (!data.firstName.trim()) {
    errs.firstName = "First name is required";
  }

  if (!data.lastName.trim()) {
    errs.lastName = "Last name is required";
  }

  if (!email) {
    errs.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errs.email = "Enter a valid email address, like name@example.com";
  }

  if (!phone) {
    errs.phone = "Phone number is required";
  } else if (
    !/^\+?[0-9\-\s()]+$/.test(phone) ||
    phoneDigits < 7 ||
    phoneDigits > 15
  ) {
    errs.phone = "Enter a valid phone number, 7 to 15 digits";
  }

  if (!data.lookingFor) {
    errs.lookingFor = "Please select a service";
  }

  if (!data.message.trim()) {
    errs.message = "Message is required";
  }

  return errs;
}

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#23004F] focus-visible:ring-offset-2";

const CARD_LINK = `text-[#4B4B57] hover:text-[#23004F] hover:underline underline-offset-4 rounded-sm transition-colors ${FOCUS_RING}`;

function ContactCard({ icon: Icon, label, children }) {
  return (
    <li className="flex items-start gap-4 rounded-xl border border-gray-200 bg-white p-5 transition-colors hover:border-[#23004F]/40">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#23004F]/8 text-[#23004F]">
        <Icon size={20} aria-hidden="true" />
      </span>

      <div className="min-w-0 text-base leading-6">
        <h3 className="font-semibold text-[#23004F]">{label}</h3>
        {children}
      </div>
    </li>
  );
}

// Label + control + error message. `children` receives the shared control props.
function Field({ name, label, error, children }) {
  const errorId = `${name}-error`;

  return (
    <div>
      <label
        htmlFor={name}
        className="mb-1.5 block text-[15px] font-medium text-[#23004F]"
      >
        {label}{" "}
        <span className="text-red-600" aria-hidden="true">
          *
        </span>
      </label>

      {children({
        id: name,
        name,
        required: true,
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? errorId : undefined,
        className: `block w-full scroll-mt-17 rounded-lg border bg-white px-4 py-3 text-base text-gray-900 transition-shadow focus:outline-none focus:ring-3 ${
          error
            ? "border-red-600 focus:ring-red-600/20"
            : "border-gray-400 hover:border-gray-500 focus:border-[#23004F] focus:ring-[#23004F]/20"
        }`,
      })}

      {error && (
        <p
          id={errorId}
          className="mt-1.5 flex items-start gap-1.5 text-sm text-red-700"
        >
          <CircleAlert
            size={16}
            className="mt-0.5 shrink-0"
            aria-hidden="true"
          />
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactPage() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [openFaq, setOpenFaq] = useState(-1);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef(null);
  const successRef = useRef(null);

  useEffect(() => {
    if (submitted) successRef.current?.focus();
  }, [submitted]);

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

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    const validationErrors = validate(form);

    setErrors(validationErrors);
    setSubmitError("");
    setSubmitted(false);

    const firstInvalid = fieldOrder.find((name) => validationErrors[name]);

    if (firstInvalid) {
      formRef.current?.elements[firstInvalid]?.focus();
      return;
    }

    const payload = {
      name: `${form.firstName.trim()} ${form.lastName.trim()}`.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      message: `[${form.lookingFor}] ${form.message.trim()}`,
      // Optional opt-in: only send updates to people who ticked the box.
      updatesConsent: form.consent,
    };

    try {
      setIsSubmitting(true);

      await submitLeadForm(payload);

      setSubmitted(true);
      setForm(initialForm);
      setErrors({});
    } catch (err) {
      console.error("Lead form submission error:", err);

      setSubmitError(
        "Something went wrong while sending your message. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full bg-white" style={SANS}>
      <SEO
        title="Contact ZeGenX | Technology & Digital Solutions"
        description="Contact ZeGenX for web development, custom software, AI solutions, mobile app development, UI/UX design, digital marketing, and technology solutions for growing businesses."
        path="/contact"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />

      {/* Hero: top padding clears the fixed navbar */}
      <section
        className="relative overflow-hidden bg-[#23004F] px-5 pb-10 pt-[calc(var(--navbar-height)+3.25rem)] text-center sm:px-8 md:pb-14 md:pt-[calc(var(--navbar-height)+5rem)]"
        aria-labelledby="contact-page-title"
      >
        <img
          src={contactBg}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          width="1920"
          height="1080"
          decoding="async"
          draggable={false}
        />
        <div className="absolute inset-0 bg-[#23004F]/70" aria-hidden="true" />

        <div className="relative">
          <h1
            id="contact-page-title"
            className="text-4xl leading-tight text-white sm:text-5xl md:text-6xl"
            style={{
              fontFamily: "var(--font-garamond)",
              letterSpacing: "-0.02em",
            }}
          >
            Let&apos;s build something together
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-base text-white/90 sm:text-lg">
            Tell us about your project and our team will get in touch.
          </p>
        </div>
      </section>

      {/* Contact details + form */}
      <section className="px-5 py-12 sm:px-8 md:px-14 md:py-16 lg:px-20 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-[5fr_6fr] lg:gap-16">
          <div>
            <h2 className="text-[28px] leading-tight text-[#23004F] md:text-4xl">
              About ZeGenX
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[#4B4B57]">
              ZeGenX is a technology and digital solutions company. From web
              development and UI/UX design to AI, custom applications, SEO, and
              digital growth, we help businesses turn ideas into practical
              digital solutions.
            </p>

            <ul className="mt-8 grid gap-4">
              <ContactCard icon={Mail} label="Email">
                <a
                  href={`mailto:${COMPANY.email}`}
                  className={`${CARD_LINK} break-all`}
                >
                  {COMPANY.email}
                </a>
              </ContactCard>

              <ContactCard icon={Phone} label="Phone / WhatsApp">
                <p className="text-[#4B4B57]">{COMPANY.phoneDisplay}</p>
                <div className="mt-2 flex flex-wrap gap-3">
                  <a
                    href={`tel:${COMPANY.phone}`}
                    aria-label={`Call ${COMPANY.phoneDisplay}`}
                    className={`rounded-full border border-[#23004F]/40 px-4 py-1.5 text-[15px] font-medium text-[#23004F] transition-colors hover:bg-[#23004F] hover:text-white ${FOCUS_RING}`}
                  >
                    Call
                  </a>
                  <a
                    href={`https://wa.me/${COMPANY.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp ${COMPANY.phoneDisplay} (opens in a new tab)`}
                    className={`rounded-full border border-[#23004F]/40 px-4 py-1.5 text-[15px] font-medium text-[#23004F] transition-colors hover:bg-[#23004F] hover:text-white ${FOCUS_RING}`}
                  >
                    WhatsApp
                  </a>
                </div>
              </ContactCard>

              <ContactCard icon={MapPin} label="Address">
                <a
                  href={MAP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={CARD_LINK}
                >
                  {COMPANY_ADDRESS}
                  <span className="sr-only">
                    {" "}
                    (opens Google Maps in a new tab)
                  </span>
                </a>
              </ContactCard>
            </ul>

            <ul className="mt-8 flex flex-wrap gap-3" aria-label="Social media">
              {socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`ZeGenX on ${social.name} (opens in a new tab)`}
                    className={`flex h-11 w-11 items-center justify-center rounded-full border border-[#23004F]/40 text-[#23004F] transition-colors hover:bg-[#23004F] hover:text-white ${FOCUS_RING}`}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      fillRule="evenodd"
                      aria-hidden="true"
                    >
                      <path d={social.path} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form
            ref={formRef}
            onSubmit={handleSubmit}
            noValidate
            aria-labelledby="contact-form-heading"
            className="flex flex-col gap-5 self-start rounded-2xl border border-gray-200 bg-white p-5 shadow-[0_12px_40px_rgba(35,0,79,0.08)] sm:p-8"
          >
            <div>
              <h2
                id="contact-form-heading"
                className="text-[28px] leading-tight text-[#23004F]"
              >
                Send us a message
              </h2>
              <p className="mt-2 text-[15px] text-[#4B4B57]">
                Fields marked <span className="text-red-600">*</span> are
                required.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field
                name="firstName"
                label="First name"
                error={errors.firstName}
              >
                {(props) => (
                  <input
                    {...props}
                    type="text"
                    value={form.firstName}
                    onChange={handleChange}
                    autoComplete="given-name"
                  />
                )}
              </Field>

              <Field name="lastName" label="Last name" error={errors.lastName}>
                {(props) => (
                  <input
                    {...props}
                    type="text"
                    value={form.lastName}
                    onChange={handleChange}
                    autoComplete="family-name"
                  />
                )}
              </Field>

              <Field name="email" label="Email" error={errors.email}>
                {(props) => (
                  <input
                    {...props}
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                  />
                )}
              </Field>

              <Field name="phone" label="Phone" error={errors.phone}>
                {(props) => (
                  <input
                    {...props}
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    autoComplete="tel"
                  />
                )}
              </Field>
            </div>

            <Field name="lookingFor" label="Service" error={errors.lookingFor}>
              {(props) => (
                <div className="relative">
                  <select
                    {...props}
                    value={form.lookingFor}
                    onChange={handleChange}
                    className={`${props.className} appearance-none pr-11`}
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    {serviceOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={18}
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-600"
                    aria-hidden="true"
                  />
                </div>
              )}
            </Field>

            <Field name="message" label="Message" error={errors.message}>
              {(props) => (
                <textarea
                  {...props}
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  className={`${props.className} resize-y`}
                />
              )}
            </Field>

            <label
              htmlFor="consent"
              className="flex cursor-pointer items-start gap-3 text-[15px] leading-6 text-[#4B4B57]"
            >
              <input
                id="consent"
                type="checkbox"
                name="consent"
                checked={form.consent}
                onChange={handleChange}
                className={`mt-1 h-4 w-4 shrink-0 accent-[#23004F] ${FOCUS_RING}`}
              />
              <span>
                Send me updates from ZeGenX via email, WhatsApp, and other
                digital channels (optional).
              </span>
            </label>

            {submitted && (
              <p
                ref={successRef}
                tabIndex={-1}
                role="status"
                className="flex items-start gap-2.5 rounded-lg border border-green-700/30 bg-green-50 p-4 text-base text-green-800 focus:outline-none"
              >
                <CircleCheck
                  size={20}
                  className="mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                Thanks! Your message has been sent.
              </p>
            )}

            {submitError && (
              <p
                role="alert"
                className="flex items-start gap-2.5 rounded-lg border border-red-700/30 bg-red-50 p-4 text-base text-red-800"
              >
                <CircleAlert
                  size={20}
                  className="mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                {submitError}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className={`flex w-full items-center justify-center gap-2 rounded-full bg-[#23004F] px-8 py-3.5 text-base font-medium text-white transition-colors hover:bg-[#3A0A78] disabled:cursor-not-allowed disabled:opacity-70 ${FOCUS_RING}`}
            >
              {isSubmitting && (
                <LoaderCircle
                  size={18}
                  className="animate-spin"
                  aria-hidden="true"
                />
              )}
              {isSubmitting ? "Sending..." : "Send message"}
            </button>

            <p className="text-center text-sm text-[#4B4B57]">
              Read our{" "}
              <Link
                to="/privacy-policy"
                className={`rounded-sm text-[#23004F] underline underline-offset-4 ${FOCUS_RING}`}
              >
                Privacy Policy
              </Link>
              .
            </p>
          </form>
        </div>
      </section>

      {/* What happens next */}
      <section
        className="bg-[#F6F4FA] px-5 py-12 sm:px-8 md:px-14 md:py-16 lg:px-20"
        aria-labelledby="next-steps-heading"
      >
        <div className="mx-auto max-w-7xl">
          <h2
            id="next-steps-heading"
            className="text-[28px] leading-tight text-[#23004F] md:text-4xl"
          >
            What happens next
          </h2>

          <ol className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-4 md:block">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#23004F] text-base font-semibold text-white"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <div className="md:mt-4">
                  <h3 className="text-lg font-semibold text-[#23004F]">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-base leading-6 text-[#4B4B57]">
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section
        className="px-5 py-12 sm:px-8 md:px-14 md:py-16 lg:px-20 lg:py-20"
        aria-labelledby="contact-faq-heading"
      >
        <div className="mx-auto max-w-3xl">
          <h2
            id="contact-faq-heading"
            className="text-[28px] leading-tight text-[#23004F] md:text-4xl"
          >
            Frequently asked questions
          </h2>

          <div className="mt-6">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              const questionId = `contact-faq-question-${index}`;
              const answerId = `contact-faq-answer-${index}`;

              return (
                <div key={faq.q} className="border-b border-gray-200">
                  <h3>
                    <button
                      id={questionId}
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      className={`flex w-full items-center justify-between gap-4 rounded-sm py-5 text-left text-base font-medium text-[#23004F] ${FOCUS_RING}`}
                    >
                      {faq.q}
                      <ChevronDown
                        size={20}
                        className={`shrink-0 transition-transform duration-300 motion-reduce:transition-none ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <div
                    id={answerId}
                    inert={!isOpen}
                    className={`grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 pr-9 text-base leading-7 text-[#4B4B57]">
                        {faq.a}
                      </p>
                    </div>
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
