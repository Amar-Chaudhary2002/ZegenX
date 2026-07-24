// src/data/servicesData.js
//
// Import your per-service hero images here (same pattern you already use
// in ServicesSection.jsx for the small icons). Each `heroImage` below is a
// placeholder import path — swap it for your actual asset.
//
import ErpHero from "../assets/ERP.webp";
import socialHero from "../assets/socia.webp";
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
      "Our Custom ERP Software Development Company specializes in designing and delivering personalized ERP solutions that perfectly align with your unique business needs. Partner with us to transform your enterprise processes with cutting-edge technology crafted just for you.",
    features: [],
    heroImage: ErpHero,
  },
  {
    slug: "automated-testing",
    title: "Ensure Excellence With",
    highlight: "Quality Assurance Development",
    description:
      "Our Quality Assurance Development Company specializes in delivering flawless, high-performance software through rigorous testing and continuous improvement. We combine advanced QA methodologies, automation tools, and expert analysis to identify issues early, enhance reliability, and ensure optimal user experiences.",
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
    title: "Custom Web App Development Company Tailored",
    highlight: "to Your Business Needs",
    description:
      "Looking for a reliable custom web app development company to bring your unique ideas to life? At our custom web app development company, we don't just write code — we build digital experiences tailored to your vision. Let's connect and create something powerful together.",
    features: [],
    heroImage: webdevelopmentHero,
  },
  {
    slug: "digital-marketing-services",
    title: "Empowering Brand with Innovative",
    highlight: "Digital Marketing Services",
    description:
      "Unlock the power of Artificial Intelligence with tailored solutions from Zegenx Solutions Pvt. Ltd. From ideation to deployment, we specialize in building scalable AI products that drive business transformation.",
    features: [],
    heroImage: digitalHero,
  },
  {
    slug: "design-services",
    title: "Elevate Business with",
    highlight: "Top-Tier Custom Design Services",
    description:
      "Experience the power of personalized design with our Custom Design Services. We work closely with you to understand your goals and deliver innovative, tailor-made solutions that perfectly capture your brand's identity and style.",
    features: [],
    heroImage: designserviceHero,
  },
  {
    slug: "ai-development-services",
    title: "Accelerate Innovation with Custom",
    highlight: "AI Development Services",
    description:
      "Unlock the power of Artificial Intelligence with tailored solutions from Zegenx Solutions Pvt. Ltd. From ideation to deployment, we specialize in building scalable AI products that drive business transformation.",
    features: [],
    heroImage: aidevelopmentHero,
  },
  {
    slug: "custom-app-development",
    title: "Custom Apps Built for",
    highlight: "Performance",
    description:
      "Whether you're launching a startup, modernizing your business, or creating a customer-focused platform, we build feature-rich mobile applications that combine seamless functionality, modern design, and reliable performance across every device.",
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
