import ErpHero from "../assets/ERP.webp";
import digitalHero from "../assets/digital-marketing.webp";
import webdevelopmentHero from "../assets/web-development.webp";
import designserviceHero from "../assets/design-services.webp";
import appdevelopmentHero from "../assets/custom-app-development.webp";
import aidevelopmentHero from "../assets/AI-Development-Services.webp";
import automatedtestingHero from "../assets/Automated-testing.webp";
import lmsHero from "../assets/lms-web.webp";
import itSupportHero from "../assets/it-consulting-support.webp";

// Each service also carries its page content (audience, problems, process,
// proof, faqs, related). Rules: describe only what ZeGenX genuinely offers,
// no invented statistics or testimonials. `proof` stays empty until you have
// real, approved case studies: { title, text, to }. `related` = internal links.

const servicesData = [
  // ============================================================
  // ERP SOFTWARE DEVELOPMENT
  // ============================================================

  {
    slug: "erp-software-development",

    title: "Streamline Your Business With",

    highlight: "ERP Software Development",

    description:
      "ZeGenX provides ERP software development solutions tailored to business workflows, operational requirements, and reporting needs. We help businesses plan connected systems that centralize information, streamline processes, and support better operational visibility. Each solution is shaped around the organization's requirements and integration needs.",

    features: [
      {
        title: "Custom ERP Solutions",
        text: "Modules built around the way your teams work, starting with the workflows that matter most.",
      },
      {
        title: "Business Process Automation",
        text: "Approvals, notifications and routine updates that run without manual follow-up.",
      },
      {
        title: "Workflow & Data Management",
        text: "One shared record for orders, stock, customers and tasks, with access set by role.",
      },
      {
        title: "Reporting & Analytics",
        text: "Reports and dashboards drawn from live data instead of merged spreadsheets.",
      },
    ],

    audience:
      "For organizations whose operations rely on spreadsheets or disconnected tools and need a connected system.",
    problems: [
      "Business data is spread across spreadsheets and separate tools.",
      "Departments work in different systems, so information is duplicated or delayed.",
      "Reporting takes manual effort and gives limited visibility.",
      "Standard software does not match the way your workflows actually run.",
    ],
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
    proof: [],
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
    related: [
      "lms-solution",
      "ai-development-services",
      "web-development-services",
    ],

    heroImage: ErpHero,
  },

  // ============================================================
  // AUTOMATED TESTING
  // ============================================================

  {
    slug: "automated-testing",

    title: "Improve Software Quality With",

    highlight: "Test Automation & QA",

    description:
      "ZeGenX provides software testing and QA automation services to help businesses assess application quality and identify defects throughout development. Depending on project requirements, testing can cover automated checks, end-to-end workflows, and release validation to support more consistent software delivery.",

    features: [
      {
        title: "QA Automation",
        text: "Repeatable checks for the workflows you test on every release.",
      },
      {
        title: "End-to-End Testing",
        text: "Complete user journeys, such as sign-up or checkout, tested as a customer would use them.",
      },
      {
        title: "Software Quality Assurance",
        text: "Test plans, defect tracking and clear reports your developers can act on.",
      },
      {
        title: "Testing for Development & Releases",
        text: "Checks timed to your release process, so problems surface before launch.",
      },
    ],

    audience:
      "For software teams that want more consistent testing as their applications and releases grow.",
    problems: [
      "Bugs reach production because testing is rushed or inconsistent.",
      "Manual regression testing slows down every release.",
      "It is unclear which parts of the application are actually covered by tests.",
      "Test results are hard to read, so teams cannot act on them quickly.",
    ],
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
    proof: [],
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
    related: [
      "web-development-services",
      "custom-app-development",
      "design-services",
    ],

    heroImage: automatedtestingHero,
  },

  // ============================================================
  // WEB DEVELOPMENT
  // ============================================================

  {
    slug: "web-development-services",

    title: "Build Digital Experiences With",

    highlight: "Custom Web Development",

    description:
      "ZeGenX develops business websites and web applications tailored to organizational goals, user needs, and technical requirements. From business websites and e-commerce platforms to custom web applications, we focus on responsive experiences, practical functionality, integrations, and performance suited to each project.",

    features: [
      {
        title: "Business Website Development",
        text: "Clear, structured sites that explain your offer and make it easy to enquire.",
      },
      {
        title: "Custom Web Applications",
        text: "Portals, dashboards and internal tools built for a specific process.",
      },
      {
        title: "E-Commerce Development",
        text: "Product catalogues, carts, checkout and payment integration.",
      },
      {
        title: "Responsive & Performance-Focused Development",
        text: "Layouts that work across screen sizes, with attention to loading speed.",
      },
    ],

    audience:
      "For businesses launching a new website or improving an existing platform or web application.",
    problems: [
      "A website that does not clearly explain what your business offers or who it is for.",
      "Pages that load slowly or are hard to use on mobile devices.",
      "Manual, repetitive processes that a custom web application could handle.",
      "Forms, payments, CRM or internal tools that do not share data with each other.",
    ],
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
    proof: [],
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
    related: [
      "design-services",
      "automated-testing",
      "ai-development-services",
    ],

    heroImage: webdevelopmentHero,
  },

  // ============================================================
  // DIGITAL MARKETING
  // ============================================================

  {
    slug: "digital-marketing-services",

    title: "Reach the Right Audience With",

    highlight: "Digital Marketing Services",

    description:
      "ZeGenX helps businesses plan digital marketing activities around their audiences, services, and growth objectives. Depending on the engagement, services can include search engine optimization, content marketing, social media marketing, and paid advertising, supported by relevant campaign measurement and reporting.",

    features: [
      {
        title: "Search Engine Optimization",
        text: "Technical fixes, on-page improvements and content planned around what customers search for.",
      },
      {
        title: "Content & Digital Marketing",
        text: "Articles, landing pages and emails that follow a consistent plan.",
      },
      {
        title: "Social Media Marketing",
        text: "Content calendars, post creation and campaign planning for the channels your audience uses.",
      },
      {
        title: "Paid Advertising Campaigns",
        text: "Google and Meta campaigns with agreed budgets, targeting and conversion tracking.",
      },
    ],

    audience:
      "For businesses that want a clear, measurable plan for reaching the right audience online.",
    problems: [
      "Your website is hard to find for the services you offer.",
      "It is unclear which marketing channels suit your audience and goals.",
      "Campaign results are not measured or reported in a useful way.",
      "Content is published without a consistent plan or purpose.",
    ],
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
    proof: [],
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
    related: [
      "web-development-services",
      "design-services",
      "ai-development-services",
    ],

    heroImage: digitalHero,
  },

  // ============================================================
  // UI/UX AND PRODUCT DESIGN
  // ============================================================

  {
    slug: "design-services",

    title: "Create Better Digital Experiences With",

    highlight: "UI/UX Design Services",

    description:
      "ZeGenX helps businesses design user-focused digital experiences for websites, mobile applications, and digital products. Our design approach can include user flows, wireframes, interface design, prototypes, and design systems, aligned with the product's audience, brand, and technical requirements.",

    features: [
      {
        title: "UI/UX Design",
        text: "User flows and interfaces designed around the tasks people need to finish.",
      },
      {
        title: "Website Interface Design",
        text: "Page layouts and reusable components that match your brand.",
      },
      {
        title: "Mobile App Design",
        text: "Screens and navigation designed for touch and for Android and iOS conventions.",
      },
      {
        title: "Wireframes & Prototypes",
        text: "Early layouts and clickable prototypes you can review before development.",
      },
    ],

    audience:
      "For teams building a new digital product or improving an existing website or app experience.",
    problems: [
      "Users struggle to find things or finish key tasks.",
      "The interface looks inconsistent across pages or screens.",
      "Designers and developers are not working from the same plan.",
      "You want to test an idea with a prototype before investing in development.",
    ],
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
    proof: [],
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
    related: [
      "web-development-services",
      "custom-app-development",
      "automated-testing",
    ],

    heroImage: designserviceHero,
  },

  // ============================================================
  // AI DEVELOPMENT AND AUTOMATION
  // ============================================================

  {
    slug: "ai-development-services",

    title: "Solve Business Challenges With",

    highlight: "AI Development & Automation",

    description:
      "ZeGenX helps businesses explore AI-powered applications, system integrations, and workflow automation based on practical business needs. Solutions are planned around the intended use case, available data, existing systems, and operational goals, with appropriate testing and human oversight where needed.",

    features: [
      {
        title: "Custom AI Solutions",
        text: "Tools built for a defined use case, using the data you already have.",
      },
      {
        title: "Workflow Automation",
        text: "Repetitive steps such as data entry, routing and follow-ups handled automatically.",
      },
      {
        title: "AI-Powered Applications",
        text: "Assistants, search and document tools added to a new or existing product.",
      },
      {
        title: "AI & Business System Integration",
        text: "AI connected to your CRM, website or internal tools, with human review where needed.",
      },
    ],

    audience:
      "For organizations exploring AI-powered applications or automation for repetitive, information-heavy work.",
    problems: [
      "Repetitive manual tasks take time that your team could use elsewhere.",
      "Useful information is scattered across documents and systems.",
      "It is unclear where AI would genuinely help, and where it would not.",
      "AI output needs testing and human review before it can be trusted in a workflow.",
    ],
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
    proof: [],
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
    related: [
      "erp-software-development",
      "web-development-services",
      "automated-testing",
    ],

    heroImage: aidevelopmentHero,
  },

  // ============================================================
  // MOBILE APP DEVELOPMENT
  // ============================================================

  {
    slug: "custom-app-development",

    title: "Turn Your App Idea Into Reality With",

    highlight: "Mobile App Development",

    description:
      "ZeGenX helps businesses plan and develop mobile applications around user needs, product goals, and technical requirements. Depending on project scope, development can cover Android, iOS, or cross-platform applications, including interface design, core functionality, integrations, and testing.",

    features: [
      {
        title: "Android App Development",
        text: "Apps for Android phones and tablets, from first screens to store release.",
      },
      {
        title: "iOS App Development",
        text: "Apps for iPhone and iPad, prepared for App Store submission.",
      },
      {
        title: "Cross-Platform Applications",
        text: "One shared codebase for Android and iOS when it suits your features and budget.",
      },
      {
        title: "Mobile App Testing & Integration",
        text: "Device testing, plus connections to your backend, payments and other services.",
      },
    ],

    audience:
      "For businesses and founders planning a new mobile app or improving an existing one.",
    problems: [
      "The app idea is clear, but the features and priorities are not yet defined.",
      "The user journey is confusing, so people drop off before finishing key tasks.",
      "It is unclear whether Android, iOS or a cross-platform approach suits your users.",
      "The app needs to connect with existing systems, data or payment tools.",
    ],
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
    proof: [],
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
    related: [
      "design-services",
      "automated-testing",
      "web-development-services",
    ],

    heroImage: appdevelopmentHero,
  },

  // ============================================================
  // LMS DEVELOPMENT
  // ============================================================

  {
    slug: "lms-solution",

    title: "Build Engaging Learning Experiences With",

    highlight: "LMS Development",

    description:
      "ZeGenX helps educational institutions and businesses plan learning management systems around their training and administration requirements. Depending on the project scope, platforms can support course management, learner administration, assessments, and other learning features that fit the organization's needs.",

    features: [
      {
        title: "Custom LMS Development",
        text: "A learning platform shaped around your courses, roles and administration.",
      },
      {
        title: "Online Course Management",
        text: "Create, organise and update courses, lessons and learning materials.",
      },
      {
        title: "Learner & Assessment Management",
        text: "Enrolments, quizzes, results and progress tracked in one place.",
      },
      {
        title: "Learning Platform Integrations",
        text: "Connections to tools such as payments, video or your existing business systems.",
      },
    ],

    audience:
      "For educational institutions and businesses that want to deliver and manage courses online.",
    problems: [
      "Courses and learner records are managed manually or across several tools.",
      "It is hard to track learner progress and assessment results.",
      "Off-the-shelf platforms do not fit your training or administration process.",
      "The learning platform needs to connect with other business systems.",
    ],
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
    proof: [],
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
    related: [
      "erp-software-development",
      "web-development-services",
      "design-services",
    ],

    heroImage: lmsHero,
  },

  // ============================================================
  // IT CONSULTING, CLOUD, SECURITY AND SUPPORT
  // ============================================================

  {
    slug: "it-consulting-support",

    title: "Keep Your Systems Running With",

    highlight: "IT Consulting & Support",

    description:
      "ZeGenX helps businesses plan cloud moves, improve website and application security, and maintain products after launch. We review what you use today, explain the options in plain language, and agree the work and support arrangement that fits your needs.",

    features: [
      {
        title: "Cloud Migration & Hosting",
        text: "A plan for moving websites, applications and data, including order of work and rollback.",
      },
      {
        title: "Security Guidance",
        text: "A review of access, updates, backups and common website risks, with prioritised fixes.",
      },
      {
        title: "Maintenance & Support",
        text: "Software updates, bug fixes and technical assistance under an agreed support plan.",
      },
      {
        title: "Technology Planning",
        text: "Practical advice on which tools to keep, replace or connect, and in what order.",
      },
    ],

    audience:
      "For businesses that need help choosing, securing or maintaining the technology they rely on.",
    problems: [
      "Hosting has grown over time and nobody is sure what runs where.",
      "Updates and backups are irregular, or depend on one person.",
      "You are considering a cloud move but the cost, risk and order of work are unclear.",
      "Your website or application is live, but no one is responsible for maintaining it.",
    ],
    process: [
      {
        title: "Review",
        text: "We look at your current systems, hosting, access and pain points.",
      },
      {
        title: "Recommendations",
        text: "We share prioritised options, with the trade-offs explained.",
      },
      {
        title: "Implementation",
        text: "We carry out the agreed changes in stages to limit disruption.",
      },
      {
        title: "Ongoing support",
        text: "We maintain and improve the setup if you choose a support plan.",
      },
    ],
    proof: [],
    faqs: [
      {
        q: "Can you support a website or application you did not build?",
        a: "Often, yes. We review the code, hosting and access first, then confirm what we can support.",
      },
      {
        q: "Which cloud provider should we use?",
        a: "It depends on your application, budget, data location and in-house skills. We compare suitable options with you before recommending one.",
      },
      {
        q: "What does a support plan cover?",
        a: "Typically updates, bug fixes and technical assistance. The exact scope and response times are agreed in writing before the plan starts.",
      },
      {
        q: "Can you guarantee our systems will never be breached?",
        a: "No provider can. We focus on reducing common risks and on making recovery easier through access control, updates and backups.",
      },
    ],
    related: [
      "web-development-services",
      "erp-software-development",
      "automated-testing",
    ],

    heroImage: itSupportHero,
  },
];

export default servicesData;
