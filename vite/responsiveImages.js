// Vite plugin that makes smaller copies of images at build time. The original
// files are never changed; the copies go to node_modules/.cache.
//
//   import photo from "../assets/photo.webp?responsive";
//   import icon from "../assets/icon.webp?responsive=40;64;96";
//   import backdrop from "../assets/dark.webp?responsive=800;1600&quality=60";
//
// gives { src, srcSet, width, height } for imageProps() in src/utils/image.js.
//
// It also provides "virtual:generated-articles": the posts from the publishing
// dashboard, with the same images and with each post's text loaded on demand.

import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readFile, rename, stat, writeFile } from "node:fs/promises";
import { availableParallelism } from "node:os";
import path from "node:path";
import process from "node:process";
import sharp from "sharp";

const WIDTHS = [400, 640, 800, 1080, 1440, 1920];
const QUALITY = 84;
const VERSION = 1; // Change this when the way copies are made changes.

const QUERY = /\?responsive(?:=([\d;]+))?(?:&quality=(\d+))?$/;
const LIST_ID = "virtual:generated-articles";
const POST_ID = "virtual:generated-article/";

// Only a few images are resized at once, to keep memory use low.
function createLimit(max) {
  const waiting = [];
  let active = 0;

  return async (task) => {
    if (active >= max) await new Promise((resolve) => waiting.push(resolve));
    active += 1;
    try {
      return await task();
    } finally {
      active -= 1;
      waiting.shift()?.();
    }
  };
}

const limit = createLimit(Math.min(4, availableParallelism()));

export default function responsiveImages() {
  let config;
  let cacheDir;
  let catalogPath;

  const readCatalog = async () =>
    JSON.parse(await readFile(catalogPath, "utf8"));

  async function resize(file, source, width, quality, hash) {
    const name = path.parse(file).name.slice(0, 60);
    const output = path.join(cacheDir, `${hash}-${width}`, `${name}.webp`);

    if (!existsSync(output)) {
      const data = await limit(() =>
        sharp(source)
          .rotate()
          .resize({ width })
          .webp({ quality, smartSubsample: true, effort: 5 })
          .toBuffer(),
      );
      await mkdir(path.dirname(output), { recursive: true });
      // Rename last, so a stopped build never leaves half a file behind.
      const temporary = `${output}.${process.pid}.tmp`;
      await writeFile(temporary, data);
      await rename(temporary, output);
    }

    return { file: output, width, size: (await stat(output)).size };
  }

  async function getCopies(file, widths, quality) {
    const source = await readFile(file);
    const meta = await sharp(source).metadata();
    const { width, height } = meta.autoOrient;

    // Resizing would stop an animation, so animated files are left alone.
    if (meta.pages > 1) return { width, height, copies: [] };

    const hash = createHash("sha256")
      .update(`${VERSION}:${quality}:`)
      .update(source)
      .digest("hex")
      .slice(0, 16);

    const largest = Math.min(width, widths.at(-1));
    const targets = [...widths.filter((item) => item < largest), largest];
    const made = await Promise.all(
      targets.map((target) => resize(file, source, target, quality, hash)),
    );

    // A copy is only worth using when it is smaller than the original.
    const isWebFormat = meta.format === "webp" || meta.format === "heif";
    const copies = made.filter(
      (copy) => !isWebFormat || copy.size < source.length * 0.9,
    );
    if (isWebFormat && copies.length < made.length && width <= widths.at(-1)) {
      copies.push({ file, width });
    }

    return { width, height, copies };
  }

  return {
    name: "responsive-images",
    enforce: "pre",

    configResolved(resolved) {
      config = resolved;
      cacheDir = path.join(config.root, "node_modules/.cache/responsive-images");
      catalogPath = path.join(config.root, "src/data/generatedArticles.json");
    },

    resolveId(id) {
      if (id === LIST_ID || id.startsWith(POST_ID)) return `\0${id}`;
      return null;
    },

    async load(id) {
      if (id === `\0${LIST_ID}`) {
        this.addWatchFile(catalogPath);
        const posts = await readCatalog();
        const images = [];

        const entries = posts.map(({ content, ...post }) => {
          const fields = [`...${JSON.stringify(post)}`];
          if (post.img) fields.push(`img: ${addImage(images, post.img)}`);
          if (content?.length) {
            const postId = JSON.stringify(POST_ID + post.slug);
            fields.push(`loadContent: () => import(${postId})`);
          }
          return `{ ${fields.join(", ")} }`;
        });

        return `${images.join("\n")}\nexport default [${entries.join(",\n")}];`;
      }

      if (id.startsWith(`\0${POST_ID}`)) {
        this.addWatchFile(catalogPath);
        const slug = id.slice(POST_ID.length + 1);
        const post = (await readCatalog()).find((item) => item.slug === slug);
        const images = [];

        const blocks = post.content.map((block) =>
          block.type === "image"
            ? `{ ...${JSON.stringify(block)}, src: ${addImage(images, block.src)} }`
            : JSON.stringify(block),
        );

        return `${images.join("\n")}\nexport default [${blocks.join(",\n")}];`;
      }

      const query = id.match(QUERY);
      if (!query) return null;

      const file = id.slice(0, query.index);
      const widths = query[1]?.split(";").map(Number) ?? WIDTHS;
      const quality = Number(query[2] ?? QUALITY);
      this.addWatchFile(file);

      const { width, height, copies } = await getCopies(file, widths, quality);
      const toUrl = (item) =>
        JSON.stringify(`${item.split(path.sep).join("/")}?url&no-inline`);

      // Files in public/ keep their address; the rest get a hashed one.
      const publicPath = path.relative(config.publicDir, file);
      const isPublic = !publicPath.startsWith("..") && !path.isAbsolute(publicPath);

      const lines = copies.map(
        (copy, index) => `import copy${index} from ${toUrl(copy.file)};`,
      );
      if (!isPublic) lines.push(`import src from ${toUrl(file)};`);

      const srcSet = copies.map(
        (copy, index) => `copy${index} + " ${copy.width}w"`,
      );
      const src = isPublic
        ? JSON.stringify(`/${publicPath.split(path.sep).join("/")}`)
        : "src";

      lines.push(
        `export default { src: ${src}, srcSet: ${
          srcSet.length ? `[${srcSet.join(", ")}].join(", ")` : "undefined"
        }, width: ${width}, height: ${height} };`,
      );
      return lines.join("\n");
    },
  };

  // Adds an import for an image in public/ and returns the name to use for it.
  // Any other address, such as one on a CDN, is used as it is.
  function addImage(images, url) {
    const file = path.join(config.publicDir, url);
    if (!url.startsWith("/") || !existsSync(file)) return JSON.stringify(url);

    const name = `image${images.length}`;
    const request = `${file.split(path.sep).join("/")}?responsive`;
    images.push(`import ${name} from ${JSON.stringify(request)};`);
    return name;
  }
}
