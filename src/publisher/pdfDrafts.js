import { slugFromTitle } from "./draft.js";

function bodySize(lines) {
  const sizes = lines.filter((line) => line.text.length > 30).map((line) => line.size).sort((a, b) => a - b);
  return sizes[Math.floor(sizes.length / 2)] || 12;
}

function removeFooters(lines) {
  return lines.filter(({ text, y, pageHeight }) =>
    !(y > pageHeight * .85 && /(?:^|\s)page\s+\d+(?:\s+of\s+\d+)?\s*$/i.test(text)),
  );
}

const blogMarker = /\b(?:blog|article)\s+(?:no\.?\s*)?#?\d+\b/i;
const titledBlogMarker = /^(?:blog|article)\s+(?:no\.?\s*)?#?\d+\s*[:—–-]\s*\S/i;
const numberedHeading = /^\d+[.)]\s/;
const zeGenXHeader = /^ZEGENX\s*\/\s*BLOG$/i;
const metadataField = /^(SEO title|Meta description|Suggested URL|Primary keyword|Secondary keywords)\s*:\s*(.*)$/i;

function suppliedMetadata(page, lines) {
  if (!page.lines.slice(0, 3).some(({ text }) => zeGenXHeader.test(text))) return null;
  const header = lines.findIndex(({ text }) => zeGenXHeader.test(text));
  const firstField = lines.findIndex(({ text }, index) => index > header && metadataField.test(text));
  const introduction = lines.findIndex(({ text }, index) => index > firstField && /^introduction$/i.test(text));
  if (header < 0 || firstField <= header + 1 || introduction <= firstField) return null;

  const fields = new Map();
  let active;
  for (const { text } of lines.slice(firstField, introduction)) {
    const match = metadataField.exec(text);
    if (match) {
      active = match[1].toLowerCase();
      fields.set(active, match[2]);
    } else if (active) {
      fields.set(active, (fields.get(active) + " " + text).trim());
    }
  }
  const title = lines.slice(header + 1, firstField).map(({ text }) => text).join(" ");
  return {
    title,
    bodyStart: introduction,
    metaTitle: fields.get("seo title"),
    metaDescription: fields.get("meta description"),
    slug: /^\/(?:blogs|insights)\/([a-z0-9]+(?:-[a-z0-9]+)*)\/?$/.exec(fields.get("suggested url"))?.[1],
  };
}

function headlineLines(page) {
  const main = removeFooters(page.lines);
  const top = main.filter((line) => line.y < page.height * .40);
  const labelledTitle = top.find(({ text }) => titledBlogMarker.test(text));
  if (labelledTitle) return [labelledTitle];
  const candidates = top.filter(({ text }) => !blogMarker.test(text) && !numberedHeading.test(text));
  const largest = Math.max(...candidates.map(({ size }) => size));
  if (largest < Math.max(16, bodySize(main) * 1.35)) return [];
  const start = candidates.find((line) => line.size >= largest * .95);
  const index = main.indexOf(start);
  const title = [start];
  for (const line of main.slice(index + 1)) {
    const previous = title.at(-1);
    if (line.size < largest * .93 || line.y - previous.y > largest * 1.6) break;
    title.push(line);
  }
  return title;
}

export function suggestPageStarts(pages, outlineStarts = []) {
  const labelled = pages.filter((page) => suppliedMetadata(page, removeFooters(page.lines)));
  if (labelled.length) return Array.from(new Set([1, ...labelled.map(({ number }) => number)]));
  const starts = new Set([1, ...outlineStarts]);
  for (const page of pages.slice(1)) {
    const marked = page.lines.some((line) => line.y < page.height * .40 && blogMarker.test(line.text));
    const title = headlineLines(page);
    if (marked && title.length) starts.add(page.number);
    else if (title.length && title[0].size >= bodySize(page.lines) * 1.65) starts.add(page.number);
  }
  return Array.from(starts).sort((a, b) => a - b);
}

function asText(lines, size) {
  const paragraphs = [];
  let last;
  for (const line of lines) {
    const heading = line.size > size * 1.22 && line.text.length < 140;
    const list = /^\s*(?:[-*•]|\d+[.)])\s+/.test(line.text);
    if (!last || heading || list || last.heading || line.y - last.y > line.size * 1.6 ||
        Math.abs(line.x - last.x) > 22 || line.size !== last.size) {
      paragraphs.push(heading ? "## " + line.text : line.text);
    } else {
      const current = paragraphs.at(-1);
      paragraphs[paragraphs.length - 1] = current.endsWith("-") ? current + line.text : current + " " + line.text;
    }
    last = { ...line, heading };
  }
  return paragraphs.join("\n");
}

export function draftsFromPages(pages, starts, externalImages = []) {
  const drafts = starts.map((pageNumber, index) => {
    const last = (starts[index + 1] ?? pages.length + 1) - 1;
    const section = pages.slice(pageNumber - 1, last);
    const firstPage = section.find((page) => page.lines.length) ?? section[0];
    const visibleLines = removeFooters(firstPage.lines);
    const supplied = suppliedMetadata(firstPage, visibleLines);
    const titles = supplied ? [] : headlineLines(firstPage);
    const titleLines = titles.length ? titles : visibleLines.slice(0, 1);
    const size = bodySize(section.flatMap((page) => page.lines));
    const body = section.map((page) => {
      const lines = page === firstPage && supplied
        ? visibleLines.slice(supplied.bodyStart)
        : removeFooters(page.lines).filter((line) => !titleLines.includes(line));
      return asText(lines, size);
    }).filter(Boolean).join("\n\n");
    const candidates = section.flatMap((page) => page.images);
    return {
      id: "page-" + pageNumber, first: pageNumber, last,
      title: supplied?.title || titleLines.map(({ text }) => text).join(" "), body,
      ...(supplied && { metaTitle: supplied.metaTitle, metaDescription: supplied.metaDescription, slug: supplied.slug }),
      hero: candidates[0]?.file ?? null,
      sourceName: section[0].sourceName,
    };
  });

  const imagesByName = new Map();
  for (const { file } of externalImages) {
    const basename = file.name.replace(/\.[^.]+$/, "");
    const variants = new Set([slugFromTitle(basename), slugFromTitle(basename.replace(/^\d+[ _.-]+/, ""))]);
    for (const key of variants) imagesByName.set(key, [...(imagesByName.get(key) ?? []), file]);
  }
  const matches = drafts.map(({ title, metaTitle, slug }) => {
    const keys = new Set([slugFromTitle(title), slugFromTitle(metaTitle || ""), slug || ""]);
    return new Set([...keys].flatMap((key) => key ? (imagesByName.get(key) ?? []) : []));
  });
  const used = new Map();
  for (const match of matches) {
    for (const file of match) used.set(file, (used.get(file) ?? 0) + 1);
  }
  return drafts.map((draft, index) => {
    const match = matches[index];
    const [file] = match;
    return match.size === 1 && used.get(file) === 1 ? { ...draft, hero: file } : draft;
  });
}
