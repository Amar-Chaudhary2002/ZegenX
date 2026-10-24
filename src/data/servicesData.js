import ErpHero from "../assets/ERP.webp";
import digitalHero from "../assets/digital-marketing.webp";
import webdevelopmentHero from "../assets/web-development.webp";
import designserviceHero from "../assets/design-services.webp";
import appdevelopmentHero from "../assets/custom-app-development.webp";
import aidevelopmentHero from "../assets/AI-Development-Services.webp";
import automatedtestingHero from "../assets/Automated-testing.webp";
import lmsHero from "../assets/lms-web.webp";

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
];

export default servicesData;
