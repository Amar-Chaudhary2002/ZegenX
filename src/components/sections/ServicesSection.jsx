// "use client";
// import { useState } from "react";
// import { ArrowUpRight, ChevronDown } from "lucide-react";
// import aiIcon from "../../assets/ai.webp";
// import appDevelopmentIcon from "../../assets/app-development.webp";
// import worldWideWebIcon from "../../assets/world-wide-web.webp";
// import erpSystemIcon from "../../assets/erp-system.webp";
// import webDesignIcon from "../../assets/web-design.webp";
// import socialMediaIcon from "../../assets/social-media.webp";
// import manufacturingIcon from "../../assets/manufacturing.webp";
// import seoIcon from "../../assets/seo.webp";
// import contentMarketingIcon from "../../assets/content-marketing.webp";
// import lmsSolutionIcon from "../../assets/lms-solution.webp";

// const services = [
//   {
//     title: "AI Development Services",
//     description:
//       "Custom AI Solutions | Artificial Intelligence Development | AI Software...",
//     iconSrc: aiIcon,
//   },
//   {
//     title: "Custom App Development",
//     description:
//       "Custom Mobile App Development | Enterprise Mobile App Development | App Solutions...",
//     iconSrc: appDevelopmentIcon,
//   },
//   {
//     title: "Web Development Services",
//     description:
//       "Custom Web Development | Website Development Services | Web Application...",
//     iconSrc: worldWideWebIcon,
//   },
//   {
//     title: "ERP Software Development",
//     description:
//       "Custom ERP Development | Enterprise ERP Solutions | ERP Application...",
//     iconSrc: erpSystemIcon,
//   },
//   {
//     title: "Design Services",
//     description:
//       "UI/UX Design Services | Web Design Services | Mobile App Design...",
//     iconSrc: webDesignIcon,
//   },
//   {
//     title: "Digital Marketing Services",
//     description:
//       "Online Marketing Services | Digital Marketing Agency | Internal Marketing...",
//     iconSrc: socialMediaIcon,
//   },
//   {
//     title: "Automated Testing",
//     description:
//       "Test Automation Services | Software Test Automation | QA Automation...",
//     iconSrc: manufacturingIcon,
//   },
//   {
//     title: "SEO Optimization",
//     description:
//       "We help your business get found by the right audience through practical SEO strategies that improve search rankings, increase organic traffic, and support long-term business growth.",
//     iconSrc: seoIcon,
//   },
//   {
//     title: "Digital Branding",
//     description:
//       "Your brand tells a story. We create memorable identities that reflect your values, connect with your audience, and leave a lasting impression wherever your business appears.",
//     iconSrc: contentMarketingIcon,
//   },
//   {
//     title: "LMS Solution",
//     description:
//       "Empower education and workforce training with scalable LMS solutions featuring course management, assessments, progress tracking, and an engaging learning experience.",
//     iconSrc: lmsSolutionIcon,
//   },
// ];

// const stats = [
//   { value: "120+", label: "Creative Projects\nDelivered" },
//   { value: "98%", label: "Client\nSatisfaction Rate" },
//   { value: "50+", label: "Brands Scaled\nDigitally" },
//   { value: "24/7", label: "Creative & Tech\nSupport" },
// ];

// const VISIBLE_COUNT = 4;

// function ServiceCard({ service, index, isNew }) {
//   return (
//     <div
//       className="group relative rounded-2xl border border-black/10 bg-white p-6 shadow-sm
//                  flex flex-col justify-between min-h-[230px] sm:min-h-[260px]
//                  cursor-pointer overflow-hidden
//                  transition-all duration-300 ease-out
//                  hover:-translate-y-1 hover:shadow-md"
//       style={{
//         ...(isNew
//           ? {
//               animation: `fadeSlideIn 0.45s ease-out both`,
//               animationDelay: `${(index % VISIBLE_COUNT) * 70}ms`,
//             }
//           : {}),
//       }}
//     >
//       {/* Top row: icon + arrow */}
//       <div className="flex items-start justify-between">
//         {service.iconSrc ? (
//           <img
//             src={service.iconSrc}
//             alt={service.title}
//             className="w-14 h-14 object-contain shrink-0"
//           />
//         ) : (
//           // Placeholder until a WebP icon is supplied
//           <div className="w-14 h-14 rounded-full bg-gray-100 shrink-0" />
//         )}

//         <ArrowUpRight
//           size={20}
//           strokeWidth={1.75}
//           className="text-black shrink-0 transition-transform duration-300 ease-out
//                      group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
//         />
//       </div>

//       {/* Text */}
//       <div className="mt-6">
//         <h3
//           className="text-black font-bold text-lg md:text-xl mb-2"
//           style={{ fontFamily: "var(--font-sans)" }}
//         >
//           {service.title}
//         </h3>
//         <p
//           className="text-gray-500 text-sm leading-relaxed line-clamp-2"
//           style={{ fontFamily: "var(--font-sans)" }}
//         >
//           {service.description}
//         </p>
//       </div>
//     </div>
//   );
// }

// export default function ServicesSection() {
//   const [expanded, setExpanded] = useState(false);
//   const visibleServices = expanded
//     ? services
//     : services.slice(0, VISIBLE_COUNT);

//   return (
//     <>
//       <style>{`
//         @keyframes fadeSlideIn {
//           from { opacity: 0; transform: translateY(16px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
//       `}</style>

//       {/* ── Services Section ── */}
//       <section className="bg-white w-full px-5 sm:px-8 md:px-14 py-10 sm:py-12 md:py-14">
//         <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8 sm:mb-10">
//           <div>
//             <h2
//               className="text-black mb-2"
//               style={{
//                 fontFamily: '"Helvetica Neue", sans-serif',
//                 fontWeight: 400,
//                 fontStyle: "normal",
//                 fontSize: "clamp(24px, 6vw, 40px)",
//                 lineHeight: "1.1",
//                 letterSpacing: "0",
//               }}
//             >
//               Explore all the services
//             </h2>
//             <p
//               className="text-[#676767] text-sm max-w-2xl mb-0 md:mb-2"
//               style={{ fontFamily: "var(--font-sans)" }}
//             >
//               Discover a range of premium picks—explore our categories and find
//               what suits your needs the best
//             </p>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
//           {visibleServices.map((service, i) => (
//             <ServiceCard
//               key={service.title}
//               service={service}
//               index={i}
//               isNew={expanded && i >= VISIBLE_COUNT}
//             />
//           ))}
//         </div>

//         <div className="flex justify-center mt-10">
//           <button
//             onClick={() => setExpanded((prev) => !prev)}
//             className="group flex items-center gap-2 text-sm font-medium text-black
//                        border border-black/15 rounded-full px-6 py-2.5
//                        hover:bg-black hover:text-white hover:border-black
//                        transition-colors duration-300"
//             style={{ fontFamily: "var(--font-sans)" }}
//           >
//             {expanded ? "View less" : "View more"}
//             <ChevronDown
//               size={16}
//               strokeWidth={1.5}
//               className={`transition-transform duration-300 ${
//                 expanded ? "rotate-180" : ""
//               }`}
//             />
//           </button>
//         </div>
//       </section>

//       {/* ── Stats Section ── */}
//       <section className="bg-white w-full px-5 sm:px-8 md:px-14 py-10 sm:py-12 md:py-14 border-t border-gray-100">
//         <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8 lg:gap-10">
//           <div className="w-full lg:w-[35%]">
//             <h2
//               className="text-black mb-3 sm:mb-4"
//               style={{
//                 fontFamily: '"Helvetica Neue", sans-serif',
//                 fontWeight: 400,
//                 fontStyle: "normal",
//                 fontSize: "clamp(22px, 5vw, 38px)",
//                 lineHeight: "1.2",
//                 letterSpacing: "0.5px",
//               }}
//             >
//               ZeGenX – Empowering Brands with Creativity and Technology.
//             </h2>
//             <p
//               className="text-[#676767] text-sm max-w-2xl mb-0"
//               style={{
//                 fontFamily: "var(--font-sans)",
//                 letterSpacing: "0.2px",
//                 lineHeight: "1.5",
//               }}
//             >
//               ZeGenX is a next-generation marketing and IT company helping
//               brands build powerful digital identities, scalable tech solutions,
//               and high-performing online experiences. From branding and UI/UX to
//               development, SEO, and digital growth.
//             </p>
//           </div>

//           <div className="w-full flex-1 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-6">
//             {stats.map((stat, i) => (
//               <div key={i} className="flex flex-col items-center text-center">
//                 <span
//                   className="text-black font-medium mb-1"
//                   style={{
//                     fontFamily: "var(--font-sans)",
//                     fontSize: "clamp(26px, 5vw, 44px)",
//                     lineHeight: 1,
//                   }}
//                 >
//                   {stat.value}
//                 </span>
//                 <span
//                   className="text-[#676767] text-xs text-center leading-relaxed whitespace-pre-line"
//                   style={{ fontFamily: "var(--font-sans)" }}
//                 >
//                   {stat.label}
//                 </span>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }

"use client";
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import aiIcon from "../../assets/ai.webp";
import appDevelopmentIcon from "../../assets/app-development.webp";
import worldWideWebIcon from "../../assets/world-wide-web.webp";
import erpSystemIcon from "../../assets/erp-system.webp";
import webDesignIcon from "../../assets/web-design.webp";
import socialMediaIcon from "../../assets/social-media.webp";
import manufacturingIcon from "../../assets/manufacturing.webp";
import seoIcon from "../../assets/seo.webp";
import contentMarketingIcon from "../../assets/content-marketing.webp";
import lmsSolutionIcon from "../../assets/lms-solution.webp";

const services = [
  {
    slug: "ai-development-services",
    title: "AI Development Services",
    description:
      "Custom AI Solutions | Artificial Intelligence Development | AI Software...",
    iconSrc: aiIcon,
  },
  {
    slug: "custom-app-development",
    title: "Custom App Development",
    description:
      "Custom Mobile App Development | Enterprise Mobile App Development | App Solutions...",
    iconSrc: appDevelopmentIcon,
  },
  {
    slug: "web-development-services",
    title: "Web Development Services",
    description:
      "Custom Web Development | Website Development Services | Web Application...",
    iconSrc: worldWideWebIcon,
  },
  {
    slug: "erp-software-development",
    title: "ERP Software Development",
    description:
      "Custom ERP Development | Enterprise ERP Solutions | ERP Application...",
    iconSrc: erpSystemIcon,
  },
  {
    slug: "design-services",
    title: "Design Services",
    description:
      "UI/UX Design Services | Web Design Services | Mobile App Design...",
    iconSrc: webDesignIcon,
  },
  {
    slug: "digital-marketing-services",
    title: "Digital Marketing Services",
    description:
      "Online Marketing Services | Digital Marketing Agency | Internal Marketing...",
    iconSrc: socialMediaIcon,
  },
  {
    slug: "automated-testing",
    title: "Automated Testing",
    description:
      "Test Automation Services | Software Test Automation | QA Automation...",
    iconSrc: manufacturingIcon,
  },
  {
    slug: "seo-optimization",
    title: "SEO Optimization",
    description:
      "We help your business get found by the right audience through practical SEO strategies that improve search rankings, increase organic traffic, and support long-term business growth.",
    iconSrc: seoIcon,
  },
  {
    slug: "digital-branding",
    title: "Digital Branding",
    description:
      "Your brand tells a story. We create memorable identities that reflect your values, connect with your audience, and leave a lasting impression wherever your business appears.",
    iconSrc: contentMarketingIcon,
  },
  {
    slug: "lms-solution",
    title: "LMS Solution",
    description:
      "Empower education and workforce training with scalable LMS solutions featuring course management, assessments, progress tracking, and an engaging learning experience.",
    iconSrc: lmsSolutionIcon,
  },
];

const stats = [
  { value: "120+", label: "Creative Projects\nDelivered" },
  { value: "98%", label: "Client\nSatisfaction Rate" },
  { value: "50+", label: "Brands Scaled\nDigitally" },
  { value: "24/7", label: "Creative & Tech\nSupport" },
];

const VISIBLE_COUNT = 4;

function ServiceCard({ service, index, isNew }) {
  return (
    <Link
      to={`/services/${service.slug}`}
      className="group relative rounded-2xl border border-black/10 bg-white p-6 shadow-sm
                 flex flex-col justify-between min-h-[230px] sm:min-h-[260px]
                 cursor-pointer overflow-hidden
                 transition-all duration-300 ease-out
                 hover:-translate-y-1 hover:shadow-md"
      style={{
        ...(isNew
          ? {
              animation: `fadeSlideIn 0.45s ease-out both`,
              animationDelay: `${(index % VISIBLE_COUNT) * 70}ms`,
            }
          : {}),
      }}
    >
      {/* Top row: icon + arrow */}
      <div className="flex items-start justify-between">
        {service.iconSrc ? (
          <img
            src={service.iconSrc}
            alt={service.title}
            className="w-14 h-14 object-contain shrink-0"
          />
        ) : (
          <div className="w-14 h-14 rounded-full bg-gray-100 shrink-0" />
        )}

        <ArrowUpRight
          size={20}
          strokeWidth={1.75}
          className="text-black shrink-0 transition-transform duration-300 ease-out
                     group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </div>

      {/* Text */}
      <div className="mt-6">
        <h3
          className="text-black font-bold text-lg md:text-xl mb-2"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          {service.title}
        </h3>
        <p
          className="text-gray-500 text-sm leading-relaxed line-clamp-2"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          {service.description}
        </p>
      </div>
    </Link>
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
        </div>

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
