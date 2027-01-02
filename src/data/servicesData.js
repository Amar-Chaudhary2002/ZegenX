import {
  Bot,
  ClipboardCheck,
  Globe,
  GraduationCap,
  Megaphone,
  Palette,
  Smartphone,
  Workflow,
} from "lucide-react";

import aiImage from "../assets/AI-Development-Services.webp?responsive";
import appImage from "../assets/custom-app-development.webp?responsive";
import designImage from "../assets/design-services.webp?responsive";
import erpImage from "../assets/ERP.webp?responsive";
import lmsImage from "../assets/lms-web.webp?responsive";
import marketingImage from "../assets/digital-marketing.webp?responsive";
import testingImage from "../assets/Automated-testing.webp?responsive";
import webImage from "../assets/web-development.webp?responsive";

// ============================================================
// SERVICES
// ============================================================
//
// The one source for the Services menu, home page cards, footer links and the
// pages at /services/:slug. Shown in this order everywhere.
//
// - slug: the page URL. Changing it breaks existing links and search results.
// - tagline: short line in the menu and on "Other services" cards
// - summary: home page card
// - intro: two short lines in the page hero
// - image, features: the picture and tick list in the page hero
// - audience, problems: "Challenges we help solve"
// - offers: examples of the work, so they don't repeat `features`
// - projects: names from `caseStudies` in clientProof.js that really match this
//   service. Leave it empty to hide "Our work".
// - technologies: names from `techStack` in delivery.js. Leave it empty to hide
//   the section.
// - seo: page title, meta description and keyword targets
//
// Describe only what ZeGenX really offers: no invented clients, statistics,
// prices or timelines. Blog keyword links are in serviceLinks.js.

const servicesData = [
  {
    slug: "ai-development-services",
    name: "AI Development Services",
    icon: Bot,
    tagline: "Custom AI solutions, automation and smart applications",
    summary:
      "Build practical AI solutions, intelligent automation, and AI-powered applications designed around your business needs.",
    intro:
      "We build AI tools and automation around a clear business need. We start with the problem, then choose the right approach.",
    image: {
      src: aiImage,
      alt: "Hands typing on a laptop behind a glowing AI chip graphic",
    },
    features: [
      "Custom AI Solutions",
      "Workflow Automation",
      "AI-Powered Applications",
      "AI & Business System Integration",
    ],
    audience:
      "For organizations exploring AI-powered applications or automation for repetitive, information-heavy work.",
    problems: [
      "Repetitive manual tasks take time that your team could use elsewhere.",
      "Useful information is scattered across documents and systems.",
      "It is unclear where AI would genuinely help, and where it would not.",
      "AI output needs testing and human review before it can be trusted in a workflow.",
    ],
    offers: [
      {
        title: "Assistants and search",
        text: "Help people find answers in your documents and website content.",
      },
      {
        title: "Document handling",
        text: "Read key details from documents and pass them to the right system.",
      },
      {
        title: "Request sorting",
        text: "Send new messages and requests to the right person.",
      },
      {
        title: "Human review steps",
        text: "Let your team check AI results before they are used.",
      },
    ],
    projects: [],
    process: [
      {
        title: "Use-case discovery",
        text: "We define the problem, the desired outcome and how success will be judged.",
      },
      {
        title: "Data & systems review",
        text: "We look at the data you have and the systems the solution must work with.",
      },
      {
        title: "Build & integrate",
        text: "We develop the application or automation and connect it to your workflow.",
      },
      {
        title: "Evaluate & refine",
        text: "We test with realistic scenarios and include human review where it is needed.",
      },
    ],
    technologies: ["Node.js", "Python", "n8n", "GitHub"],
    faqs: [
      {
        q: "Do we need a lot of data to start?",
        a: "It depends on the use case. We review the data you already have before recommending an approach.",
      },
      {
        q: "Can AI connect to our existing systems?",
        a: "Integrations are scoped per project. Tell us which tools and systems you use and we will discuss what is feasible.",
      },
      {
        q: "How accurate will the solution be?",
        a: "We do not promise guaranteed outcomes. We test against realistic examples and recommend human oversight wherever mistakes would matter.",
      },
    ],
    seo: {
      title: "AI Development & Automation Services | ZeGenX",
      description:
        "Explore AI development and workflow automation solutions tailored to your business needs, data, systems, and operational goals.",
      serviceType: "AI Development",
      primaryKeyword: "AI Development Services",
      secondaryKeywords: [
        "AI Integration",
        "Workflow Automation",
        "Business Process Automation",
      ],
    },
  },
  {
    slug: "automated-testing",
    name: "Automated Testing",
    icon: ClipboardCheck,
    tagline: "QA automation and end-to-end testing",
    summary:
      "Improve software quality with automated QA, end-to-end testing, and reliable testing workflows for digital products.",
    intro:
      "We help you find problems before your users do. We test the parts of your software that matter most.",
    image: {
      src: testingImage,
      alt: "Illustration of a laptop showing a software testing dashboard",
    },
    features: [
      "QA Automation",
      "End-to-End Testing",
      "Software Quality Assurance",
      "Testing for Development & Releases",
    ],
    audience:
      "For software teams that want more consistent testing as their applications and releases grow.",
    problems: [
      "Bugs reach production because testing is rushed or inconsistent.",
      "Manual regression testing slows down every release.",
      "It is unclear which parts of the application are actually covered by tests.",
      "Test results are hard to read, so teams cannot act on them quickly.",
    ],
    offers: [
      {
        title: "Regression checks",
        text: "Make sure a new change has not broken something that worked before.",
      },
      {
        title: "Device and browser checks",
        text: "See how your product behaves on different screens and browsers.",
      },
      {
        title: "Key user tasks",
        text: "Check the steps people rely on, such as sign-up, forms and checkout.",
      },
      {
        title: "Written defect reports",
        text: "Get the steps to repeat each problem, so it is easier to fix.",
      },
    ],
    projects: [],
    process: [
      {
        title: "Review",
        text: "We review your application, release process and current testing approach.",
      },
      {
        title: "Test planning",
        text: "We agree the scope, priority workflows and the types of tests needed.",
      },
      {
        title: "Automation",
        text: "We build automated checks and end-to-end tests for the agreed workflows.",
      },
      {
        title: "Reporting",
        text: "We report defects and results clearly so your team can act on them.",
      },
    ],
    technologies: [],
    faqs: [
      {
        q: "What types of testing do you cover?",
        a: "Depending on project requirements, testing can cover automated checks, end-to-end workflows and release validation.",
      },
      {
        q: "Which tools and frameworks do you use?",
        a: "We choose tools that fit your technology stack. Share your stack and we will discuss suitable options.",
      },
      {
        q: "Can you test an application that is already live?",
        a: "Yes. We can review a live application and discuss where automated testing would add the most value.",
      },
    ],
    seo: {
      title: "Software Test Automation & QA Services | ZeGenX",
      description:
        "Improve software quality with test automation, end-to-end testing, and QA workflows tailored to your application and release process.",
      serviceType: "Automated Testing",
      primaryKeyword: "Test Automation Services",
      secondaryKeywords: [
        "QA Automation",
        "Software Testing Services",
        "End-to-End Testing",
      ],
    },
  },
  {
    slug: "custom-app-development",
    name: "Custom App Development",
    icon: Smartphone,
    tagline: "Android, iOS and cross-platform mobile apps",
    summary:
      "Create scalable Android and iOS applications with modern interfaces, reliable functionality, and performance-focused development.",
    intro:
      "We plan, design and build mobile apps around your users. We can support you from the first idea to launch.",
    image: {
      src: appImage,
      alt: "Illustration of a phone and tablet app under construction",
    },
    features: [
      "Android App Development",
      "iOS App Development",
      "Cross-Platform Applications",
      "Mobile App Testing & Integration",
    ],
    audience:
      "For businesses and founders planning a new mobile app or improving an existing one.",
    problems: [
      "The app idea is clear, but the features and priorities are not yet defined.",
      "The user journey is confusing, so people drop off before finishing key tasks.",
      "It is unclear whether Android, iOS or a cross-platform approach suits your users.",
      "The app needs to connect with existing systems, data or payment tools.",
    ],
    offers: [
      {
        title: "Accounts and profiles",
        text: "Let people sign in and manage their details.",
      },
      {
        title: "Shopping and payments",
        text: "Add product lists, a cart and online payments.",
      },
      {
        title: "Notifications",
        text: "Tell users about offers, orders or important updates.",
      },
      {
        title: "Admin dashboards",
        text: "Manage the app's content and records from the web.",
      },
    ],
    projects: ["RedeemFly", "VNK", "Vahan Setu"],
    process: [
      {
        title: "Requirements & planning",
        text: "We define the audience, core features, integrations and priorities.",
      },
      {
        title: "UX & interface design",
        text: "We map user journeys and design the screens before development.",
      },
      {
        title: "Development",
        text: "We build the app features and integrations in agreed stages.",
      },
      {
        title: "Testing & launch",
        text: "We test on devices, prepare for release and discuss maintenance.",
      },
    ],
    technologies: ["Android", "iOS", "Cross-platform", "Node.js", "GitHub"],
    faqs: [
      {
        q: "Do you build Android, iOS or cross-platform apps?",
        a: "Depending on project scope, we can develop Android, iOS or cross-platform apps. We will discuss which fits your users, features and budget.",
      },
      {
        q: "Can you help if I only have an idea?",
        a: "Yes. We can help shape the requirements, user flows and feature priorities before development starts.",
      },
      {
        q: "What affects the cost and timeline?",
        a: "Mainly the number of features, platforms, integrations and design complexity. We provide an estimate after understanding your requirements.",
      },
    ],
    seo: {
      title: "Mobile App Development Services | ZeGenX",
      description:
        "Plan and build mobile applications around your users and business goals. Discuss your app requirements, features, and delivery approach with ZeGenX.",
      serviceType: "Mobile App Development",
      primaryKeyword: "Mobile App Development Services",
      secondaryKeywords: [
        "Android App Development",
        "iOS App Development",
        "Cross-Platform App Development",
      ],
    },
  },
  {
    slug: "design-services",
    name: "Design Services",
    icon: Palette,
    tagline: "UI/UX, website, mobile app and product design",
    summary:
      "Design intuitive websites, mobile apps, and digital products with user-focused UI/UX and consistent visual experiences.",
    intro:
      "We design websites and apps that are clear and easy to use. You can review each stage before development starts.",
    image: {
      src: designImage,
      alt:
        "Illustration of a desk with design software on two screens and color samples",
    },
    features: [
      "UI/UX Design",
      "Website Interface Design",
      "Mobile App Design",
      "Wireframes & Prototypes",
    ],
    audience:
      "For teams building a new digital product or improving an existing website or app experience.",
    problems: [
      "Users struggle to find things or finish key tasks.",
      "The interface looks inconsistent across pages or screens.",
      "Designers and developers are not working from the same plan.",
      "You want to test an idea with a prototype before investing in development.",
    ],
    offers: [
      {
        title: "User flows",
        text: "Map the steps people take to finish a task.",
      },
      {
        title: "Design systems",
        text: "Keep colors, text styles and buttons the same on every screen.",
      },
      {
        title: "Redesigns",
        text: "Improve a website or app that you already have.",
      },
      {
        title: "Dashboards and admin screens",
        text: "Arrange busy screens so the key information is easy to find.",
      },
    ],
    projects: ["Vahan Setu"],
    process: [
      {
        title: "Goals & research",
        text: "We clarify your users, product goals and constraints.",
      },
      {
        title: "Flows & wireframes",
        text: "We map user flows and sketch layouts before visual design.",
      },
      {
        title: "Interface & prototypes",
        text: "We design the interface and build prototypes you can review.",
      },
      {
        title: "Developer handoff",
        text: "We prepare designs and guidance so development can proceed smoothly.",
      },
    ],
    technologies: [],
    faqs: [
      {
        q: "What do your design services include?",
        a: "Depending on the project, they can include user flows, wireframes, interface design, prototypes and design systems.",
      },
      {
        q: "Can you redesign an existing product?",
        a: "Yes. We can review the current experience and discuss which improvements matter most.",
      },
      {
        q: "Do you work with our developers?",
        a: "We can discuss collaborating with your team so that designs match your technical requirements.",
      },
    ],
    seo: {
      title: "UI/UX Design Services for Digital Products | ZeGenX",
      description:
        "Create clearer digital experiences with user-focused UI/UX design, wireframes, and prototypes tailored to your product and business goals.",
      serviceType: "UI/UX Design",
      primaryKeyword: "UI/UX Design Services",
      secondaryKeywords: [
        "Product Design",
        "Website User Experience",
        "App Interface Design",
      ],
    },
  },
  {
    slug: "digital-marketing-services",
    name: "Digital Marketing",
    icon: Megaphone,
    tagline: "SEO, content, social media and paid advertising",
    summary:
      "Grow your online presence through SEO, performance marketing, social media, and conversion-focused digital strategies.",
    intro:
      "We help the right people find your business online. We plan around your audience and share clear reports.",
    image: {
      src: marketingImage,
      alt:
        "Illustration of a person at a laptop with charts, ads and social media icons",
    },
    features: [
      "Search Engine Optimization",
      "Content & Digital Marketing",
      "Social Media Marketing",
      "Paid Advertising Campaigns",
    ],
    audience:
      "For businesses that want a clear, measurable plan for reaching the right audience online.",
    problems: [
      "Your website is hard to find for the services you offer.",
      "It is unclear which marketing channels suit your audience and goals.",
      "Campaign results are not measured or reported in a useful way.",
      "Content is published without a consistent plan or purpose.",
    ],
    offers: [
      {
        title: "Keyword research",
        text: "Find the words your customers use when they search.",
      },
      {
        title: "Page improvements",
        text: "Improve the titles, headings and links on your key pages.",
      },
      {
        title: "Articles and posts",
        text: "Plan useful topics and publish them on a regular schedule.",
      },
      {
        title: "Visit and enquiry tracking",
        text: "See which pages and campaigns bring people to you.",
      },
    ],
    projects: [],
    process: [
      {
        title: "Audit & goals",
        text: "We review your website, audience and current marketing, and agree on goals.",
      },
      {
        title: "Strategy",
        text: "We plan suitable channels, topics and priorities around your business.",
      },
      {
        title: "Execution",
        text: "We carry out SEO, content, social media or paid campaigns, depending on the engagement.",
      },
      {
        title: "Measurement & reporting",
        text: "We track agreed metrics and share regular reports with next actions.",
      },
    ],
    technologies: [],
    faqs: [
      {
        q: "Which digital marketing services do you offer?",
        a: "Depending on the engagement, we can support search engine optimization, content marketing, social media marketing and paid advertising.",
      },
      {
        q: "Can you guarantee rankings or traffic?",
        a: "No. Search and campaign results depend on many factors outside anyone's control. We focus on a realistic plan, quality work and transparent reporting.",
      },
      {
        q: "How do you measure results?",
        a: "We use tools such as Google Search Console and analytics to track visibility, visits and enquiries, and agree the key metrics with you at the start.",
      },
    ],
    seo: {
      title: "Digital Marketing Services for Businesses | ZeGenX",
      description:
        "Plan digital marketing around your audience and business goals with suitable channels, campaign measurement, and reporting.",
      serviceType: "Digital Marketing",
      primaryKeyword: "Digital Marketing Services",
      secondaryKeywords: [
        "Digital Marketing for Businesses",
        "Content Marketing",
        "PPC Management",
        "Social Media Marketing",
      ],
    },
  },
  {
    slug: "erp-software-development",
    name: "ERP Software Development",
    icon: Workflow,
    tagline: "Custom ERP systems for business operations",
    summary:
      "Streamline business operations with custom ERP solutions for workflows, data management, reporting, and integrations.",
    intro:
      "We build ERP systems that bring your daily work into one place. Each system is planned around how your team works.",
    image: {
      src: erpImage,
      alt: "Illustration of business dashboards on a desktop and a laptop",
    },
    features: [
      "Custom ERP Solutions",
      "Business Process Automation",
      "Workflow & Data Management",
      "Reporting & Analytics",
    ],
    audience:
      "For organizations whose operations rely on spreadsheets or disconnected tools and need a connected system.",
    problems: [
      "Business data is spread across spreadsheets and separate tools.",
      "Departments work in different systems, so information is duplicated or delayed.",
      "Reporting takes manual effort and gives limited visibility.",
      "Standard software does not match the way your workflows actually run.",
    ],
    offers: [
      {
        title: "Sales and orders",
        text: "Follow each order from the first enquiry to delivery.",
      },
      {
        title: "Stock and purchasing",
        text: "See what you have, what you need and what is on the way.",
      },
      {
        title: "Staff access and approvals",
        text: "Give each person the right access and approval steps.",
      },
      {
        title: "Documents and renewals",
        text: "Store important documents and track when they expire.",
      },
    ],
    projects: ["Vahan Setu"],
    process: [
      {
        title: "Process mapping",
        text: "We document your current workflows, users and reporting needs.",
      },
      {
        title: "Solution design",
        text: "We define modules, data flows and integrations around your requirements.",
      },
      {
        title: "Build & integrate",
        text: "We develop the system and connect it to the tools you already use.",
      },
      {
        title: "Testing & rollout",
        text: "We test with real workflows and plan a controlled rollout.",
      },
    ],
    technologies: [
      "React",
      "Tailwind CSS",
      "Vite",
      "Node.js",
      "Python",
      "n8n",
      "GitHub",
      "Netlify",
    ],
    faqs: [
      {
        q: "Do you build custom ERP systems or customize existing ones?",
        a: "Our focus is custom ERP solutions shaped around your workflows. Tell us what you use today and we can discuss the best route.",
      },
      {
        q: "Can the ERP integrate with our existing software?",
        a: "Integration needs are scoped during planning, based on the systems and data you want to connect.",
      },
      {
        q: "Can we start with a few modules?",
        a: "Often, yes. Starting with the highest-priority workflows is a common way to plan a phased rollout.",
      },
    ],
    seo: {
      title: "ERP Software Solutions & Development | ZeGenX",
      description:
        "Explore ERP solutions for business workflows, systems integration, and operational needs. Discuss your requirements with ZeGenX.",
      serviceType: "ERP Software Development",
      primaryKeyword: "ERP Software Development",
      secondaryKeywords: [
        "ERP Implementation",
        "Business Workflow Systems",
        "ERP Systems Integration",
      ],
    },
  },
  {
    slug: "lms-solution",
    name: "LMS Solutions",
    icon: GraduationCap,
    tagline: "Custom learning management systems",
    summary:
      "Deliver structured online learning with custom LMS platforms for courses, assessments, learner management, and certifications.",
    intro:
      "We build learning platforms for schools, training teams and businesses. Each one is planned around your courses and learners.",
    image: {
      src: lmsImage,
      alt:
        "Illustration of a learning platform on a desktop and a laptop, with books beside them",
    },
    features: [
      "Custom LMS Development",
      "Online Course Management",
      "Learner & Assessment Management",
      "Learning Platform Integrations",
    ],
    audience:
      "For educational institutions and businesses that want to deliver and manage courses online.",
    problems: [
      "Courses and learner records are managed manually or across several tools.",
      "It is hard to track learner progress and assessment results.",
      "Off-the-shelf platforms do not fit your training or administration process.",
      "The learning platform needs to connect with other business systems.",
    ],
    offers: [
      {
        title: "Lessons and materials",
        text: "Share videos, documents and reading in a clear order.",
      },
      {
        title: "Quizzes and assignments",
        text: "Set work, collect answers and give feedback.",
      },
      {
        title: "Progress tracking",
        text: "Show learners and teachers what is done and what is left.",
      },
      {
        title: "Staff training",
        text: "Give new and existing staff one place to learn.",
      },
    ],
    projects: [],
    process: [
      {
        title: "Requirements",
        text: "We define your learners, course formats, assessments and administration needs.",
      },
      {
        title: "Platform design",
        text: "We plan the learner and administrator experience and the feature set.",
      },
      {
        title: "Development",
        text: "We build the platform features and any needed integrations.",
      },
      {
        title: "Testing & launch",
        text: "We test with realistic scenarios and prepare the platform for launch.",
      },
    ],
    technologies: [
      "React",
      "Tailwind CSS",
      "Vite",
      "Node.js",
      "Python",
      "GitHub",
      "Netlify",
    ],
    faqs: [
      {
        q: "Which features can an LMS include?",
        a: "Depending on project scope, features can include course management, learner administration and assessments. We confirm the exact feature set during planning.",
      },
      {
        q: "Can the LMS connect with our other systems?",
        a: "Integrations are scoped per project. Share the tools you use and we will discuss what is possible.",
      },
      {
        q: "Is the platform only for schools?",
        a: "No. It can serve educational institutions as well as businesses running staff or customer training.",
      },
    ],
    seo: {
      title: "Learning Management System Development | ZeGenX",
      description:
        "Explore learning platform features for courses, learners, assessments, and administration. Discuss your LMS requirements with ZeGenX.",
      serviceType: "LMS Development",
      primaryKeyword: "Learning Management System Development",
      secondaryKeywords: [
        "Custom LMS Development",
        "E-Learning Platforms",
        "Learning Administration Systems",
      ],
    },
  },
  {
    slug: "web-development-services",
    name: "Web Development Services",
    icon: Globe,
    tagline: "Business websites, online stores and web applications",
    summary:
      "Build fast, responsive websites, e-commerce platforms, and custom web applications designed for business growth.",
    intro:
      "We build websites and web applications that work well on every device. Each one is planned around your goals and users.",
    image: {
      src: webImage,
      alt:
        "Illustration of a developer at a desk surrounded by code and web page windows",
    },
    features: [
      "Business Website Development",
      "Custom Web Applications",
      "E-Commerce Development",
      "Responsive & Performance-Focused Development",
    ],
    audience:
      "For businesses launching a new website or improving an existing platform or web application.",
    problems: [
      "A website that does not clearly explain what your business offers or who it is for.",
      "Pages that load slowly or are hard to use on mobile devices.",
      "Manual, repetitive processes that a custom web application could handle.",
      "Forms, payments, CRM or internal tools that do not share data with each other.",
    ],
    offers: [
      {
        title: "Landing pages",
        text: "Focus on one offer and one clear next step.",
      },
      {
        title: "Booking and enquiry forms",
        text: "Make it easy for people to contact you or book a time.",
      },
      {
        title: "Customer portals",
        text: "Give customers a private place for their orders and documents.",
      },
      {
        title: "Website improvements",
        text: "Update the structure, speed or features of a site you already have.",
      },
    ],
    projects: ["VNK", "Vahan Setu"],
    process: [
      {
        title: "Discovery",
        text: "We learn about your goals, audience, content and technical requirements.",
      },
      {
        title: "Planning & design",
        text: "We define the structure, features and user flows before development begins.",
      },
      {
        title: "Development",
        text: "We build responsive pages and application features, with integrations where needed.",
      },
      {
        title: "Testing & launch",
        text: "We test across devices and browsers, then support the release.",
      },
    ],
    technologies: [
      "React",
      "Tailwind CSS",
      "Vite",
      "Node.js",
      "GitHub",
      "Netlify",
    ],
    faqs: [
      {
        q: "What types of websites do you build?",
        a: "Depending on your needs, we build business websites, e-commerce sites and custom web applications. Share your requirements and we will suggest a suitable approach.",
      },
      {
        q: "How long does a web project take?",
        a: "Timelines depend on scope, content readiness and integrations. We confirm a realistic schedule after reviewing your requirements.",
      },
      {
        q: "Can you improve an existing website?",
        a: "Yes. We can review an existing site and discuss improvements to structure, performance or functionality.",
      },
    ],
    seo: {
      title: "Web Development Services for Businesses | ZeGenX",
      description:
        "Build a website or web application tailored to your business goals. ZeGenX delivers custom web development, integrations, and ongoing support.",
      serviceType: "Web Development",
      primaryKeyword: "Web Development Services",
      secondaryKeywords: [
        "Custom Website Development",
        "Business Website Development",
        "Web Application Development",
      ],
    },
  },
];

export default servicesData;
