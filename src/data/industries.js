// ============================================================
// INDUSTRY PAGE CONTENT
// ============================================================
//
// `solutions` describe what ZeGenX can build, not past work. Add client claims
// only when they are real and approved.
//
// - icon: a name in INDUSTRY_ICONS in IndustrySection.jsx
// - service: a page under /services/
// - project: optional, the name of a matching project in clientProof.js that
//   has a `summary`. It appears under "Related projects".

export const industries = [
  {
    id: "healthcare",
    icon: "healthcare",
    name: "Healthcare",
    problems: [
      "Appointments booked by phone",
      "Patient details kept in many places",
      "Health information that is hard to find",
    ],
    solutions: [
      "Apps for booking and reminders",
      "Secure portals for staff and patients",
      "Clear, accessible websites",
    ],
    service: {
      label: "Custom app development",
      slug: "custom-app-development",
    },
  },
  {
    id: "education",
    icon: "education",
    name: "Education",
    problems: [
      "Course material spread across tools",
      "Learner progress that is hard to track",
      "Too much manual admin work",
    ],
    solutions: [
      "Learning platforms for courses and tests",
      "Progress reports for teachers",
      "Online enrolment and admin tools",
    ],
    service: { label: "LMS solutions", slug: "lms-solution" },
  },
  {
    id: "retail",
    icon: "retail",
    name: "Retail & E-commerce",
    problems: [
      "Products that are hard to find online",
      "Shoppers who leave before paying",
      "Stock and orders in separate systems",
    ],
    solutions: [
      "Online stores with search and filters",
      "Simple checkout with online payments",
      "Links between store, stock and orders",
    ],
    service: {
      label: "Web development services",
      slug: "web-development-services",
    },
    project: "VNK",
  },
  {
    id: "logistics",
    icon: "logistics",
    name: "Logistics",
    problems: [
      "Vehicle records on paper or spreadsheets",
      "Missed permit and insurance dates",
      "Slow updates from drivers",
    ],
    solutions: [
      "Fleet and document management systems",
      "Alerts before documents expire",
      "Mobile apps for daily driver reports",
    ],
    service: {
      label: "Custom app development",
      slug: "custom-app-development",
    },
    project: "Vahan Setu",
  },
  {
    id: "real-estate",
    icon: "realEstate",
    name: "Real Estate",
    problems: [
      "Property listings that go out of date",
      "Enquiries that get lost",
      "Buyers who need details quickly",
    ],
    solutions: [
      "Property websites with search and maps",
      "Tools to track enquiries and follow-ups",
      "Listing pages that are easy to update",
    ],
    service: {
      label: "Web development services",
      slug: "web-development-services",
    },
  },
  {
    id: "manufacturing",
    icon: "manufacturing",
    name: "Manufacturing",
    problems: [
      "Stock counts that do not match",
      "Orders and production tracked separately",
      "Reports that take too long to prepare",
    ],
    solutions: [
      "ERP systems for stock and orders",
      "Production tracking in one place",
      "Dashboards with up-to-date reports",
    ],
    service: {
      label: "ERP software development",
      slug: "erp-software-development",
    },
  },
];

export const adaptSteps = [
  {
    title: "Understand",
    text: "We learn how your business works, who your users are and what slows you down.",
  },
  {
    title: "Plan",
    text: "We agree the features, the systems to connect and an expected timeline.",
  },
  {
    title: "Build",
    text: "We build in stages and share progress, so you can give feedback early.",
  },
  {
    title: "Support",
    text: "We can maintain and improve your product after it goes live.",
  },
];
