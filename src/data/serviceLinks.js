// Save as: src/data/serviceLinks.js
//
// One entry per service in the Services menu (8 total).
// - `slug` must match the /services/:slug route.
// - Keywords are matched case-insensitively, longest phrase first.
// - Plurals ("s" / "es") are matched automatically, so write the singular.
// - Each service is linked only once per article (first match).

export const SERVICE_LINKS = [
  {
    slug: "ai-development-services",
    description:
      "Custom AI solutions, automation, and intelligent applications.",
    keywords: [
      "AI development",
      "AI automation",
      "AI solution",
      "AI-powered",
      "AI-assisted",
      "applied AI",
      "artificial intelligence",
    ],
  },
  {
    slug: "automated-testing",
    description: "QA automation, end-to-end testing, and continuous quality.",
    keywords: [
      "automated testing",
      "software testing",
      "end-to-end testing",
      "security testing",
      "QA testing",
      "QA team",
      "quality assurance",
      "testing process",
    ],
  },
  {
    slug: "custom-app-development",
    description: "Android, iOS, and scalable mobile applications.",
    keywords: [
      "mobile app development",
      "app development",
      "mobile application",
      "mobile app",
      "Android and iOS",
    ],
  },
  {
    slug: "design-services",
    description: "UI/UX, website, mobile app, and product design.",
    keywords: [
      "UI/UX design",
      "user interface design",
      "web design",
      "UI/UX",
      "branding",
    ],
  },
  {
    slug: "digital-marketing-services",
    description: "SEO, performance marketing, and social media.",
    keywords: [
      "digital marketing",
      "SEO optimization",
      "SEO services",
      "SEO strategy",
      "search engine optimization",
      "local SEO",
      "technical SEO",
      "performance marketing",
      "social media marketing",
    ],
  },
  {
    slug: "erp-software-development",
    description: "Custom ERP solutions for business operations.",
    keywords: [
      "ERP integration",
      "ERP software",
      "ERP system",
      "ERP solution",
      "ERP",
    ],
  },
  {
    slug: "lms-solution",
    description: "Custom learning management systems and platforms.",
    keywords: [
      "learning management system",
      "LMS platform",
      "LMS solution",
      "LMS",
    ],
  },
  {
    slug: "web-development-services",
    description: "Business websites, e-commerce, and web applications.",
    keywords: [
      "custom website development",
      "website development",
      "web development",
      "custom web application",
      "web application",
      "e-commerce website",
      "e-commerce platform",
    ],
  },
];
