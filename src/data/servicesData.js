import ErpHero from "../assets/ERP.webp";
import digitalHero from "../assets/digital-marketing.webp";
import webdevelopmentHero from "../assets/web-development.webp";
import designserviceHero from "../assets/design-services.webp";
import appdevelopmentHero from "../assets/custom-app-development.webp";
import aidevelopmentHero from "../assets/AI-Development-Services.webp";
import automatedtestingHero from "../assets/Automated-testing.webp";
import lmsHero from "../assets/lms-web.webp";

const servicesData = [
  {
    slug: "erp-software-development",
    title: "Streamline Your Business With",
    highlight: "ERP Software Development",
    description:
      "Our Custom ERP Software Development Company specializes in designing and delivering personalized ERP solutions that align with your unique business needs. Partner with us to transform your enterprise processes with technology crafted for your workflows.",
    features: [],
    heroImage: ErpHero,
  },

  {
    slug: "automated-testing",
    title: "Ensure Software Quality With",
    highlight: "Automated Testing Services",
    description:
      "Our automated testing services help deliver reliable, high-performance software through rigorous testing and continuous quality improvement. We combine test automation, advanced QA methodologies, and expert analysis to identify issues early and improve product reliability.",
    features: [
      "Expert QA Solutions",
      "End-to-End Testing",
      "Advanced Testing Tools",
      "Agile & DevOps Ready",
    ],
    heroImage: automatedtestingHero,
  },

  {
    slug: "web-development-services",
    title: "Custom Web Development Tailored",
    highlight: "to Your Business Needs",
    description:
      "Looking for a reliable web development company to bring your unique ideas to life? We build modern digital experiences tailored to your business goals, combining scalable technology, responsive design, and reliable performance.",
    features: [],
    heroImage: webdevelopmentHero,
  },

  {
    slug: "digital-marketing-services",
    title: "Grow Your Business With",
    highlight: "Digital Marketing Services",
    description:
      "Our digital marketing services help businesses grow their online presence through performance marketing, social media marketing, search marketing, and data-driven campaigns designed to generate measurable results.",
    features: [],
    heroImage: digitalHero,
  },

  {
    slug: "design-services",
    title: "Elevate Your Business With",
    highlight: "Custom Design Services",
    description:
      "Experience the power of personalized design with our custom design services. We work closely with you to understand your goals and deliver innovative, tailor-made solutions that capture your brand identity and improve the user experience.",
    features: [],
    heroImage: designserviceHero,
  },

  {
    slug: "ai-development-services",
    title: "Accelerate Innovation With Custom",
    highlight: "AI Development Services",
    description:
      "Unlock the power of Artificial Intelligence with tailored solutions from ZeGenX. From ideation to deployment, we specialize in building scalable AI products, automation solutions, and intelligent applications that drive business transformation.",
    features: [],
    heroImage: aidevelopmentHero,
  },

  {
    slug: "custom-app-development",
    title: "Custom Apps Built for",
    highlight: "Performance",
    description:
      "Whether you're launching a startup, modernizing your business, or creating a customer-focused platform, we build feature-rich mobile applications that combine seamless functionality, modern design, and reliable performance across devices.",
    features: [],
    heroImage: appdevelopmentHero,
  },

  {
    slug: "lms-solution",
    title: "Transform the Way You",
    highlight: "Teach and Train",
    description:
      "From online courses and virtual classrooms to assessments and certifications, we create secure, user-friendly LMS platforms that help educators and businesses deliver knowledge anytime, anywhere, on any device.",
    features: [],
    heroImage: lmsHero,
  },
];

export default servicesData;
