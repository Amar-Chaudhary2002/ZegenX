import sharp from "sharp";
import { readdirSync, mkdirSync, existsSync } from "fs";
import path from "path";

const dir = "src/assets";
const outDir = "src/assets/optimized";
if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });

const targets = {
  casaImg: { w: 760, q: 72 },
  tech: { w: 760, q: 72 },
  "img-1": { w: 270, q: 75 },
  "img-2": { w: 180, q: 75 },
  "img-3": { w: 216, q: 75 },
  "hero-image": { w: 750, q: 74 },
  advantages: { w: 760, q: 74 },
  logo: { w: 96, q: 80 },
  "zegenx-logo": { w: 96, q: 80 },
  "brands-scaled": { w: 88, q: 80 },
};

const files = readdirSync(dir).filter((f) => /\.(png|jpe?g|webp)$/i.test(f));

for (const [prefix, cfg] of Object.entries(targets)) {
  const file = files.find((f) => f.startsWith(prefix));
  if (!file) {
    console.log(`SKIP (not found): ${prefix}`);
    continue;
  }

  const input = path.join(dir, file);
  const base = prefix;

  await sharp(input)
    .resize({ width: cfg.w, withoutEnlargement: true })
    .webp({ quality: cfg.q })
    .toFile(path.join(outDir, `${base}.webp`));

  await sharp(input)
    .resize({ width: cfg.w * 2, withoutEnlargement: true })
    .webp({ quality: cfg.q })
    .toFile(path.join(outDir, `${base}@2x.webp`));

  console.log(`OK: ${file} -> ${base}.webp + ${base}@2x.webp`);
}

console.log("\nDone. Optimized files are in src/assets/optimized/");
