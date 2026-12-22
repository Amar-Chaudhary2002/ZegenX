import { getDocument, GlobalWorkerOptions, OPS, Util } from "pdfjs-dist";
import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import { MAX_HERO_BYTES } from "./draft";
import { suggestPageStarts } from "./pdfDrafts";

GlobalWorkerOptions.workerSrc = workerUrl;

function transformPoint(point, matrix) {
  Util.applyTransform(point, matrix);
  return point;
}

function pageLines(items, viewport) {
  const rows = [];
  for (const item of items) {
    if (!item.str?.trim()) continue;
    const [x, y] = transformPoint([item.transform[4], item.transform[5]], viewport.transform);
    const size = Math.round(Math.hypot(item.transform[2], item.transform[3]));
    rows.push({ x, y, size, width: item.width, text: item.str });
  }
  rows.sort((a, b) => a.y - b.y || a.x - b.x);
  const groups = [];
  for (const row of rows) {
    if (!groups.length || Math.abs(row.y - groups.at(-1)[0].y) > 2) groups.push([]);
    groups.at(-1).push(row);
  }
  return groups.map((group) => {
    group.sort((a, b) => a.x - b.x);
    let text = "";
    let end;
    for (const item of group) {
      if (end !== undefined && item.x - end > 1.5 && !text.endsWith(" ")) text += " ";
      text += item.text;
      end = item.x + item.width;
    }
    return {
      x: group[0].x, y: group[0].y, size: Math.max(...group.map(({ size }) => size)),
      text: text.trim(), pageHeight: viewport.height,
    };
  });
}

function imageBoxes(operators, viewport) {
  let matrix = [1, 0, 0, 1, 0, 0];
  const stack = [];
  const boxes = [];
  operators.fnArray.forEach((operation, i) => {
    const args = operators.argsArray[i];
    switch (operation) {
      case OPS.save:
        stack.push(matrix);
        break;
      case OPS.paintFormXObjectBegin:
        stack.push(matrix);
        if (args?.[0]) matrix = Util.transform(matrix, args[0]);
        break;
      case OPS.restore:
      case OPS.paintFormXObjectEnd:
        if (stack.length) matrix = stack.pop();
        break;
      case OPS.transform:
        matrix = Util.transform(matrix, args);
        break;
      case OPS.paintImageXObject:
      case OPS.paintInlineImageXObject: {
        const transform = Util.transform(viewport.transform, matrix);
        const points = [[0, 0], [0, 1], [1, 0], [1, 1]].map((point) => transformPoint(point, transform));
        const xs = points.map(([x]) => x);
        const ys = points.map(([, y]) => y);
        const x = Math.max(0, Math.floor(Math.min(...xs)));
        const y = Math.max(0, Math.floor(Math.min(...ys)));
        const w = Math.min(viewport.width, Math.ceil(Math.max(...xs))) - x;
        const h = Math.min(viewport.height, Math.ceil(Math.max(...ys))) - y;
        if (w >= 160 && h >= 110 && w * h < viewport.width * viewport.height * .95) {
          boxes.push({ x, y, w, h });
        }
        break;
      }
    }
  });
  return boxes.sort((a, b) => b.w * b.h - a.w * a.h);
}

async function extractImages(page, number) {
  const viewport = page.getViewport({ scale: 1.5 });
  const boxes = imageBoxes(await page.getOperatorList(), viewport);
  if (!boxes.length) return [];
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(viewport.width);
  canvas.height = Math.ceil(viewport.height);
  await page.render({ canvas, viewport }).promise;
  const images = [];
  for (const [index, { x, y, w, h }] of boxes.entries()) {
    const crop = document.createElement("canvas");
    const scale = Math.min(1, 1600 / Math.max(w, h));
    crop.width = Math.ceil(w * scale);
    crop.height = Math.ceil(h * scale);
    crop.getContext("2d").drawImage(canvas, x, y, w, h, 0, 0, crop.width, crop.height);
    const blob = await new Promise((resolve) => crop.toBlob(resolve, "image/webp", .86));
    crop.width = crop.height = 0;
    if (blob?.type === "image/webp" && blob.size <= MAX_HERO_BYTES) {
      const id = number + "-" + (index + 1);
      images.push({ id, page: number, file: new File([blob], "pdf-image-" + id + ".webp", { type: blob.type }) });
    }
  }
  canvas.width = canvas.height = 0;
  return images;
}

async function outlineStarts(pdf) {
  const outline = await pdf.getOutline();
  if (!outline || outline.length < 2) return [];
  const pages = [];
  for (const entry of outline) {
    const destination = typeof entry.dest === "string" ? await pdf.getDestination(entry.dest) : entry.dest;
    const ref = destination?.[0];
    if (ref) {
      const index = Number.isInteger(ref) ? ref : await pdf.getPageIndex(ref);
      pages.push(index + 1);
    }
  }
  return pages;
}

export async function readPdf(file, onProgress) {
  const task = getDocument({
    data: await file.arrayBuffer(), isEvalSupported: false, enableXfa: false,
    stopAtErrors: true,
  });
  try {
    const pdf = await task.promise;
    const pages = [];
    for (let number = 1; number <= pdf.numPages; number++) {
      onProgress(number, pdf.numPages);
      const page = await pdf.getPage(number);
      const viewport = page.getViewport({ scale: 1 });
      const text = await page.getTextContent();
      pages.push({
        number, height: viewport.height, lines: pageLines(text.items, viewport),
        images: await extractImages(page, number),
      });
      page.cleanup();
    }
    if (!pages.some((page) => page.lines.length)) {
      throw new Error("This PDF has no selectable text. Export it as a text PDF and try again.");
    }
    return { pages, starts: suggestPageStarts(pages, await outlineStarts(pdf)) };
  } finally {
    await task.destroy();
  }
}
