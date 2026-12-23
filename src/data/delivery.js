// How ZeGenX runs projects: delivery steps, technology and ways to engage.

export const deliverySteps = [
  {
    title: "Discovery",
    text: "We learn about your goals, users, existing systems and constraints.",
  },
  {
    title: "Scope and plan",
    text: "We agree the features, deliverables and an expected timeline before work begins.",
  },
  {
    title: "Design",
    text: "We map user flows and share wireframes or prototypes for your feedback.",
  },
  {
    title: "Build",
    text: "We develop in stages and share progress, so changes surface early.",
  },
  {
    title: "Test",
    text: "We check key workflows across devices and browsers, and fix defects before release.",
  },
  {
    title: "Launch and support",
    text: "We support the release, then maintain and improve it if you choose a support plan.",
  },
];

// List only tools the team really works with.
export const techStack = [
  { group: "Front end", items: ["React", "Tailwind CSS", "Vite"] },
  { group: "Back end and automation", items: ["Node.js", "Python", "n8n"] },
  { group: "Cloud and delivery", items: ["GitHub", "Netlify"] },
  {
    group: "Quality assurance",
    items: ["End-to-end tests", "Regression checks", "Release validation"],
  },
  { group: "Mobile", items: ["Android", "iOS", "Cross-platform"] },
];

export const engagementModels = [
  {
    title: "Discovery call",
    bestFor: "You have a goal and need direction",
    text: "Tell us what you want to achieve. We discuss your requirements and suggest where to start.",
  },
  {
    title: "Fixed-scope project",
    bestFor: "Your requirements are clear",
    text: "We agree the deliverables, timeline and cost up front, then build to that plan.",
  },
  {
    title: "Monthly retainer",
    bestFor: "You have ongoing work",
    text: "Regular development, design or marketing work, with priorities reviewed together.",
  },
  {
    title: "Support plan",
    bestFor: "Your product is already live",
    text: "Maintenance, updates, bug fixes and technical assistance after launch.",
  },
];
