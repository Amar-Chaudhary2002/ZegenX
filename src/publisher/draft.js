export const MAX_HERO_BYTES = 4 * 1024 * 1024;
export const MAX_DRAFT_BYTES = 256 * 1024;
export const IMAGE_TYPES = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/avif": "avif",
};

const displayDate = new Intl.DateTimeFormat("en-US", {
  timeZone: "UTC",
  year: "numeric",
  month: "long",
  day: "numeric",
});

export function slugFromTitle(title) {
  return title.normalize("NFKD")
    .replace(/\p{Mark}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 150)
    .replace(/-$/, "");
}

export function parseBody(body) {
  const blocks = [];
  let current;
  for (const line of body.split(/\r?\n/)) {
    if (!line.trim()) {
      current = undefined;
      continue;
    }
    const heading = /^(#{1,3})\s+(.+)$/.exec(line);
    if (heading) {
      blocks.push({ type: heading[1].length === 3 ? "h3" : "h2", text: heading[2] });
      current = undefined;
      continue;
    }
    const unordered = /^\s*(?:[-*] |•\s+)(\S.*)$/.exec(line);
    const ordered = /^\s*\d+\.\s+(\S.*)$/.exec(line);
    const type = unordered ? "ul" : ordered ? "ol" : "p";
    if (type === "p") {
      blocks.push({ type, text: line });
      current = undefined;
      continue;
    }
    if (current?.type !== type) {
      current = { type, items: [] };
      blocks.push(current);
    }
    current.items.push((unordered ?? ordered)[1]);
  }
  return blocks;
}

export function toArticle(draft, imageType) {
  if (!draft || typeof draft !== "object") throw new Error("Enter an article to publish.");
  for (const [field, label] of [
    ["title", "a title"], ["body", "the article text"],
  ]) {
    if (typeof draft[field] !== "string" || !draft[field].trim()) {
      throw new Error("Enter " + label + ".");
    }
  }
  const { tag, author, date: suppliedDate, imgAlt } = draft;
  for (const value of [tag, author, suppliedDate, imgAlt]) {
    if (value != null && typeof value !== "string") throw new Error("Article details must be text.");
  }
  let date;
  if (suppliedDate?.trim()) {
    date = new Date(suppliedDate + "T00:00:00Z");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(suppliedDate) || suppliedDate.startsWith("0000-") ||
        !Number.isFinite(+date) || date.toISOString().slice(0, 10) !== suppliedDate) {
      throw new Error("Enter a valid publication date.");
    }
  }
  const slug = typeof draft.slug === "string" && draft.slug.trim()
    ? draft.slug.trim()
    : slugFromTitle(draft.title);
  if (slug.length > 150 || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    throw new Error("Enter a URL slug using lowercase letters, numbers and single hyphens.");
  }
  const content = parseBody(draft.body);
  const excerpt = typeof draft.excerpt === "string" && draft.excerpt.trim()
    ? draft.excerpt.trim()
    : content.find((block) => block.type === "p")?.text;
  if (!excerpt) throw new Error("Enter an excerpt or add a paragraph to the article.");
  const article = {
    slug, title: draft.title.trim(), author: author?.trim() || null,
    ...(tag?.trim() ? { tag: tag.trim() } : {}),
    ...(date ? { date: displayDate.format(date), datePublished: suppliedDate } : {}),
    read: Math.ceil(draft.body.trim().split(/\s+/).length / 200) + " min",
    excerpt, content,
  };
  for (const field of ["metaTitle", "metaDescription"]) {
    if (typeof draft[field] === "string" && draft[field].trim()) article[field] = draft[field].trim();
  }
  if (imageType) {
    if (!Object.hasOwn(IMAGE_TYPES, imageType)) throw new Error("Choose a supported image file.");
    article.img = "/blogs/" + slug + "." + IMAGE_TYPES[imageType];
    article.imgAlt = imgAlt?.trim() || "";
  }
  return article;
}
