import { Link, useNavigate } from "react-router-dom";
import aboutBg from "../../assets/about-bg.webp";
import { testimonials } from "../../data/clientProof";
import { COMPANY } from "../../data/companyInfo";
import { SERVICE_LINKS } from "../../data/serviceLinks";
import servicesData from "../../data/servicesData";
import TeamSection from "./TeamSection";

// Hero gradient you provided
const HERO_GRADIENT =
  "linear-gradient(180deg, #0D0016 0%, #1F0235 91.7%, #48027C 100%), linear-gradient(0deg, rgba(0,0,0,0.4), rgba(0,0,0,0.4))";

// Shared type scale — fixed size on every screen. Font families are left untouched.
const BODY_PX = "16px";
const BTN_PX = "15px";

const services = servicesData.map(({ slug, highlight }) => ({
  slug,
  name: highlight,
  description: SERVICE_LINKS.find((link) => link.slug === slug)?.description,
}));

export default function AboutPage() {
  const navigate = useNavigate();

  return (
    <div className="w-full bg-white">
      {/* ── Hero ── */}
      <section className="relative w-full min-h-[80vh] md:min-h-[90vh] flex items-end justify-center overflow-hidden pb-16 md:pb-20 pt-38">
        <img
          src={aboutBg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />

        <div
          className="absolute inset-0"
          style={{
            background: HERO_GRADIENT,
            opacity: 0.9,
          }}
        />

        <div className="relative z-10 text-center px-4 max-w-5xl">
          <h1
            className="text-white text-6xl sm:text-7xl md:text-8xl mb-8"
            style={{
              fontFamily: "var(--font-garamond)",
              letterSpacing: "-0.02em",
            }}
          >
            About Us
          </h1>

          <p
            className="text-white font-normal leading-relaxed max-w-5xl mx-auto mb-10 sm:mb-10"
            style={{
              fontFamily: "var(--font-Helvetica Neue)",
              fontSize: BODY_PX,
            }}
          >
            {COMPANY.legalName} is a forward-thinking company dedicated to delivering innovative IT solutions and
            strategic digital marketing services. We help startups, small
            businesses, and enterprises accelerate growth through custom
            software development, website and mobile app development, cloud
            solutions, SEO, branding, and digital marketing. Our client-focused
            approach combines technology, creativity, and data-driven strategies
            to deliver measurable results. Committed to quality, innovation, and
            customer satisfaction, we build reliable, scalable, and future-ready
            solutions that empower businesses to strengthen their digital
            presence, improve operational efficiency, and achieve long-term
            success in an ever-evolving digital world.
          </p>
        </div>
      </section>

      {/* ── Explore services ── */}
      <section className="px-6 sm:px-8 md:px-14 lg:px-20 py-14 md:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-10">
            <div>
              <h2
                className="text-black mb-3"
                style={{
                  fontFamily: '"Helvetica Neue", sans-serif',
                  fontWeight: 400,
                  fontStyle: "normal",
                  fontSize: "clamp(26px, 5vw, 40px)",
                  lineHeight: "1.1",
                  letterSpacing: "0",
                }}
              >
                Explore all the services
              </h2>

              <p
                className="text-[#676767] max-w-1xl mx-auto"
                style={{
                  fontFamily: "var(--font-Helvetica Neue)",
                  fontSize: BODY_PX,
                }}
              >
                From a first website to cloud, security and long-term support,
                choose the service you need or combine several in one project.
              </p>
            </div>
          </div>

          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  to={`/services/${service.slug}`}
                  className="block h-full rounded-2xl border border-[#23004F]/10 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(35,0,79,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#23004F]"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  <h3 className="text-xl font-semibold text-[#23004F]">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-base leading-6 text-[#676767]">
                    {service.description}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Vision / Mission band ── */}
      <section
        className="px-6 sm:px-8 md:px-14 py-12 md:py-16"
        style={{ backgroundColor: "#23004F" }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <h2
            className="text-white text-2xl sm:text-3xl md:text-4xl leading-snug mb-8"
            style={{ fontFamily: "var(--font-Helvetica Neue)" }}
          >
            Our <span style={{ color: "#EEAD58" }}>vision</span> is to inspire
            innovation,
            <br className="hidden sm:block" /> and{" "}
            <span style={{ color: "#EEAD58" }}>mission</span> is to refine every
            detail.
          </h2>

          <p
            className="text-white/80 mb-6 text-center leading-7 max-w-xl mx-auto"
            style={{
              fontFamily: "var(--font-Helvetica Neue)",
              fontSize: BODY_PX,
            }}
          >
            At ZeGenX, we don't just design websites or develop technology—we
            create digital experiences that reflect your vision, earn customer
            trust, and help your business thrive in a competitive digital
            landscape.
          </p>
        </div>
      </section>

      <TeamSection />

      {/* ── Project CTA ── */}
      <section className="px-6 sm:px-8 md:px-14 lg:px-20 pb-14 md:pb-20 pt-15">
        <div
          className="max-w-7xl mx-auto rounded-2xl px-7 sm:px-10 md:px-14 py-10 md:py-14 flex flex-col md:flex-row md:items-center justify-between gap-6"
          style={{ backgroundColor: "#23004F" }}
        >
          <div>
            <h3
              className="text-white text-2xl sm:text-3xl md:text-4xl leading-snug mb-2"
              style={{ fontFamily: "var(--font-Helvetica Neue)" }}
            >
              Have a project in mind?
            </h3>

            <p
              className="text-white/80 mb-6 text-start leading-7 max-w-xl mx-auto"
              style={{
                fontFamily: "var(--font-Helvetica Neue)",
                fontSize: BODY_PX,
              }}
            >
              Tell us what you want to build or improve. We will discuss your
              requirements and suggest where to start.
            </p>
          </div>

          <button
            onClick={() => navigate("/contact")}
            className="self-start md:self-auto bg-white text-[#23004F] font-medium px-7 py-3 rounded-full hover:bg-white/90 transition shrink-0"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: BTN_PX,
            }}
          >
            Contact us
          </button>
        </div>
      </section>

      {/* ── Client testimonials (hidden until there are approved ones) ── */}
      {testimonials.length > 0 && (
      <section className="px-6 sm:px-8 md:px-14 lg:px-20 py-14 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2
            className="text-black mb-5 text-center"
            style={{
              fontFamily: '"Helvetica Neue", sans-serif',
              fontWeight: 400,
              fontStyle: "normal",
              fontSize: "clamp(26px, 5vw, 40px)",
              lineHeight: "1.1",
              letterSpacing: "0",
            }}
          >
            What our clients say
          </h2>

          <p
            className="text-[#676767] text-center max-w-2xl mx-auto mb-8 sm:mb-10"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: BODY_PX,
            }}
          >
            Feedback from the people we have built for.
          </p>

          {/* Responsive testimonial grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12 lg:gap-x-5 items-stretch">
            {testimonials.map((t, i) => (
              <article
                key={t.name}
                className="group min-w-0 flex flex-col h-full"
              >
                {/* ── Testimonial visual card ── */}
                <div
                  className="
                    relative
                    overflow-hidden
                    rounded-2xl
                    aspect-16/10
                    sm:aspect-4/3
                    lg:aspect-16/11
                    mb-5
                    bg-[#23004F]
                    transition-transform
                    duration-300
                    group-hover:-translate-y-1
                  "
                >
                  {/* Base gradient */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        i === 0
                          ? "linear-gradient(135deg, #23004F 0%, #4A177A 55%, #8E4DCA 100%)"
                          : i === 1
                            ? "linear-gradient(135deg, #16002E 0%, #3D2360 55%, #B16BE0 100%)"
                            : i === 2
                              ? "linear-gradient(135deg, #23004F 0%, #51236E 55%, #EEAD58 140%)"
                              : "linear-gradient(135deg, #180027 0%, #40205E 55%, #8C57B5 100%)",
                    }}
                  />

                  {/* Soft glow */}
                  <div
                    className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-white/10 blur-2xl"
                    aria-hidden="true"
                  />

                  <div
                    className="absolute -bottom-16 -left-16 w-40 h-40 rounded-full bg-[#EEAD58]/10 blur-2xl"
                    aria-hidden="true"
                  />

                  {/* Decorative rings */}
                  <div
                    className="absolute -right-8 -top-8 w-32 h-32 rounded-full border border-white/10"
                    aria-hidden="true"
                  />

                  <div
                    className="absolute -right-2 -top-2 w-20 h-20 rounded-full border border-white/10"
                    aria-hidden="true"
                  />

                  {/* Content */}
                  <div className="relative z-10 h-full flex flex-col justify-between p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-4">
                      <span
                        className="
                          inline-flex
                          items-center
                          rounded-full
                          border border-white/15
                          bg-white/5
                          px-3
                          py-1.5
                          text-[10px]
                          sm:text-xs
                          tracking-[0.16em]
                          uppercase
                          text-white/70
                        "
                        style={{
                          fontFamily: "var(--font-sans)",
                        }}
                      >
                        Client Story
                      </span>

                      <span
                        className="
                          text-[#EEAD58]
                          text-5xl
                          sm:text-6xl
                          leading-none
                          select-none
                        "
                        style={{
                          fontFamily: "Georgia, serif",
                        }}
                        aria-hidden="true"
                      >
                        “
                      </span>
                    </div>

                    <div className="max-w-[92%]">
                      <p
                        className="
                          text-white
                          text-base
                          sm:text-[17px]
                          leading-6
                          sm:leading-7
                          font-medium
                        "
                        style={{
                          fontFamily: "var(--font-sans)",
                        }}
                      >
                        {t.storyLabel || t.company}
                      </p>

                    </div>
                  </div>
                </div>

                {/* ── Story ── */}
                <div className="flex flex-col grow pt-1">
                  {t.story && (
                    <p
                      className="text-gray-600 leading-6 sm:leading-7 mb-4"
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontSize: BODY_PX,
                      }}
                    >
                      {t.story}
                    </p>
                  )}

                  {/* Quote */}
                  <div className="relative pl-4 mb-5">
                    <div
                      className="absolute left-0 top-1 bottom-1 w-0.5 rounded-full bg-[#EEAD58]"
                      aria-hidden="true"
                    />

                    <p
                      className="text-gray-800 text-sm sm:text-[15px] leading-6 italic"
                      style={{
                        fontFamily: "var(--font-sans)",
                      }}
                    >
                      “{t.quote}”
                    </p>
                  </div>
                </div>

                {/* ── Client ── */}
                <div className="flex items-center gap-3 pt-3 mt-auto">
                  <span
                    className="
                      flex
                      items-center
                      justify-center
                      w-9
                      h-9
                      rounded-full
                      bg-linear-to-br
                      from-purple-300
                      to-purple-500
                      text-white
                      text-xs
                      font-semibold
                      shrink-0
                    "
                    style={{
                      fontFamily: "var(--font-sans)",
                    }}
                  >
                    {t.name
                      .split(" ")
                      .map((word) => word[0])
                      .join("")}
                  </span>

                  <div className="min-w-0">
                    <span
                      className="
                        block
                        text-gray-900
                        font-medium
                        truncate
                      "
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontSize: BODY_PX,
                      }}
                    >
                      {t.name}
                    </span>

                    <span
                      className="block text-gray-500 text-xs mt-0.5"
                      style={{
                        fontFamily: "var(--font-sans)",
                      }}
                    >
                      {[t.role, t.company].filter(Boolean).join(", ")}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      )}
    </div>
  );
}
