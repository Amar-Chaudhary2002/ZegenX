import { unzip } from "fflate";
import { IMAGE_TYPES } from "./draft";
import { prepareImage } from "./publisherApi";
import { readPdf } from "./readPdf";

const MAX_ARCHIVE_BYTES = 128 * 1024 * 1024;
const MAX_EXPANDED_BYTES = 256 * 1024 * 1024;
const imageTypes = Object.fromEntries(Object.entries(IMAGE_TYPES).map(([mime, ext]) => [ext, mime]));
imageTypes.jpeg = "image/jpeg";

function fileType(name) {
  const extension = name.split(".").at(-1).toLowerCase();
  return extension === "pdf" ? "application/pdf" : Object.hasOwn(imageTypes, extension) ? imageTypes[extension] : null;
}

async function unpack(file) {
  if (file.size > MAX_ARCHIVE_BYTES) throw new Error("This ZIP exceeds 128 MiB. Divide it into smaller archives.");
  const bytes = new Uint8Array(await file.arrayBuffer());
  let total = 0;
  let tooLarge = false;
  const files = await new Promise((resolve, reject) => unzip(bytes, {
    filter({ name, originalSize }) {
      if (!fileType(name) || /(?:^|\/)(?:__MACOSX\/|\.)/.test(name)) return false;
      total += originalSize;
      if (total > MAX_EXPANDED_BYTES) tooLarge = true;
      return !tooLarge;
    },
  }, (error, entries) => {
    if (error) reject(new Error("This ZIP could not be read. Open the archive or export it again."));
    else if (tooLarge) reject(new Error("The PDFs and images exceed 256 MiB when opened. Divide the ZIP into smaller archives."));
    else resolve(entries);
  }));
  return Object.entries(files).sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }));
}

export async function readArchive(file, progress) {
  const entries = await unpack(file);
  const pages = [];
  const starts = [];
  const externalImages = [];
  const warnings = [];
  let pdfCount = 0;
  for (const [path, bytes] of entries) {
    const name = path.split(/[\\/]/).at(-1);
    const type = fileType(name);
    if (!type) continue;
    const input = new File([bytes], name, { type });
    if (type === "application/pdf") {
      progress("Reading " + name + "…");
      let result;
      try {
        result = await readPdf(input, () => {});
      } catch (error) {
        warnings.push("Could not import " + name + ": " + error.message);
        continue;
      }
      pdfCount++;
      const offset = pages.length;
      starts.push(...result.starts.map((start) => start + offset));
      for (const page of result.pages) {
        const number = page.number + offset;
        const images = page.images.map(({ file: image, id }) => ({
          id: "pdf-" + offset + "-" + id, label: name + " · page " + page.number + " · " + image.name,
          file: image,
        }));
        pages.push({ ...page, number, sourceName: name, images });
      }
    } else {
      try {
        externalImages.push({ id: "zip-" + externalImages.length, label: path, file: await prepareImage(input) });
      } catch (error) {
        warnings.push("Could not import " + name + ": " + error.message);
      }
    }
  }
  if (!pdfCount) throw new Error(warnings[0] || "The ZIP does not contain any readable PDFs.");
  return { pages, starts, externalImages, warnings, pdfCount };
}
