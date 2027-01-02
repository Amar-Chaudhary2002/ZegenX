// ============================================================
// OUR STORY PAGE CONTENT
// ============================================================
//
// Rule: real, confirmed information only. Anything left empty stays hidden on
// the page, and appears once it is filled in.
//
// Kept elsewhere:
// - Team, projects and testimonials: src/data/clientProof.js
// - Tech stack: src/data/delivery.js

// Example: { year: "2020", city: "City name" }
export const founded = null;

// Why the company started. One string per paragraph.
export const whyWeStarted = [];

// { year, event }, oldest first
export const milestones = [];

// { value, label }, for example { value: "12", label: "Projects delivered" }
export const stats = [];

export const mission = {
  title: "Our mission",
  lead: "To refine every detail.",
  text: "We create digital experiences that reflect your goals, earn your customers' trust and help your business grow.",
};

export const vision = {
  title: "Our vision",
  lead: "To inspire innovation.",
  text: "We want every business we work with to use technology with confidence in a competitive digital world.",
};

// `icon` matches a name in VALUE_ICONS in AboutPage.jsx.
export const values = [
  {
    icon: "communication",
    title: "Clear communication",
    text: "We use plain language and share progress as we work.",
  },
  {
    icon: "quality",
    title: "Quality in the details",
    text: "We test key workflows and fix defects before release.",
  },
  {
    icon: "honesty",
    title: "Honest advice",
    text: "We recommend what fits your needs, not what sounds impressive.",
  },
  {
    icon: "support",
    title: "Long-term support",
    text: "We can maintain and improve your product after it goes live.",
  },
];

// A shorter version of `deliverySteps` in delivery.js.
export const processSteps = [
  {
    title: "Discover",
    text: "We learn about your goals and users, then agree the features and an expected timeline.",
  },
  {
    title: "Design",
    text: "We map user flows and share wireframes or prototypes for your feedback.",
  },
  {
    title: "Develop",
    text: "We build in stages and share progress, so changes surface early.",
  },
  {
    title: "Test",
    text: "We check key workflows across devices and browsers, and fix defects.",
  },
  {
    title: "Launch",
    text: "We support the release as your product goes live.",
  },
  {
    title: "Support",
    text: "We maintain and improve your product if you choose a support plan.",
  },
];
