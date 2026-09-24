// Save as: src/utils/linkify.js
import { SERVICE_LINKS } from "../data/serviceLinks";

const escapeRegex = (s) => s.replace(/[.*+?^${}()[\]\\|/]/g, "\\$&");

// Every keyword paired with its service, longest phrases first
const entries = SERVICE_LINKS.flatMap((service) =>
  service.keywords.map((keyword) => ({ keyword, service })),
).sort((a, b) => b.keyword.length - a.keyword.length);

const lookup = new Map(
  entries.map((e) => [e.keyword.toLowerCase(), e.service]),
);

// Group 1 = the keyword; an optional plural ("s" / "es") is allowed after it.
const pattern = new RegExp(
  `(?<![\\w-])(${entries.map((e) => escapeRegex(e.keyword)).join("|")})(?:es|s)?(?![\\w-])`,
  "gi",
);

// Returns null (nothing linked) or an array of strings and { text, service }
function linkifyText(text, used) {
  if (typeof text !== "string") return null;

  const parts = [];
  let last = 0;

  for (const match of text.matchAll(pattern)) {
    const service = lookup.get(match[1].toLowerCase());
    if (!service || used.has(service.slug)) continue;

    used.add(service.slug);
    if (match.index > last) parts.push(text.slice(last, match.index));
    parts.push({ text: match[0], service });
    last = match.index + match[0].length;
  }

  if (!parts.length) return null;
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

export function linkifyBlocks(blocks) {
  if (!Array.isArray(blocks)) return blocks;
  const used = new Set(); // one link per service per article

  return blocks.map((block) => {
    switch (block.type) {
      case "p":
      case "quote":
        return { ...block, parts: linkifyText(block.text, used) };
      case "ul":
      case "ol":
        return {
          ...block,
          itemParts: (block.items || []).map((item) => linkifyText(item, used)),
        };
      default:
        return block; // headings, images, faq, cta are never linked
    }
  });
}
