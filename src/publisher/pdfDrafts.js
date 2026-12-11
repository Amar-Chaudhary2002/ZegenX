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

export function draftsFromPages(pages, starts) {
  return starts.map((pageNumber, index) => {
    const last = (starts[index + 1] ?? pages.length + 1) - 1;
    const section = pages.slice(pageNumber - 1, last);
    const firstPage = section.find((page) => page.lines.length) ?? section[0];
    const titles = headlineLines(firstPage);
    const titleLines = titles.length ? titles : removeFooters(firstPage.lines).slice(0, 1);
    const size = bodySize(section.flatMap((page) => page.lines));
    const body = section.map((page) => {
      const lines = removeFooters(page.lines).filter((line) => !titleLines.includes(line));
      return asText(lines, size);
    }).filter(Boolean).join("\n\n");
    const candidates = section.flatMap((page) => page.images);
    return {
      id: "page-" + pageNumber, first: pageNumber, last,
      title: titleLines.map(({ text }) => text).join(" "), body,
      hero: candidates[0]?.file ?? null,
    };
  });
}
