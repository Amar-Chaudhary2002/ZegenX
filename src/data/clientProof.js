import vnk from "../assets/vnk.webp";
import flowrich from "../assets/flowrich.webp";
import taviar from "../assets/taviar.webp";
import qrchats from "../assets/qrchats.webp";
import redeemfly from "../assets/redeemfly.webp";

// ============================================================
// CLIENTS, CASE STUDIES, TESTIMONIALS AND TEAM
// ============================================================
//
// Rule: real, approved information only. Anything left empty stays hidden on
// the site, so nothing unfinished or invented is ever published.
//
// To publish a case study, fill in `caseStudy` for a client:
//
//   caseStudy: {
//     problem: "What the client needed to fix",
//     solution: "What ZeGenX built",
//     tech: ["React", "Node.js"],
//     result: "The outcome the client has confirmed",
//     screenshot: importedImage, // optional
//     url: "https://...",        // optional live link
//   },

export const clients = [
  { name: "VNK", logo: vnk, caseStudy: null },
  { name: "FlowRich", logo: flowrich, caseStudy: null },
  { name: "Taviar", logo: taviar, caseStudy: null },
  { name: "QRChats", logo: qrchats, caseStudy: null },
  { name: "RedeemFly", logo: redeemfly, caseStudy: null },
];

export const caseStudies = clients.filter(
  ({ caseStudy }) =>
    caseStudy?.problem && caseStudy?.solution && caseStudy?.result,
);

// { name, role, company, quote, storyLabel (optional), story (optional) }
// Shown on the Our Story page from the first entry, and in the homepage
// carousel once there are three.
const testimonialEntries = [];

export const testimonials = testimonialEntries.filter(
  ({ name, company, quote }) => name && company && quote,
);

// { name, role, bio (optional), photo (optional), linkedin (optional) }
// Shown on the Our Story page once there is an entry.
export const team = [];
