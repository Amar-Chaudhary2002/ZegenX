import sharp from "sharp";
import {
  readdirSync,
  mkdirSync,
  existsSync,
  copyFileSync,
  renameSync,
} from "fs";
import path from "path";

const dir = "src/assets";
const backupDir = "src/assets/_backup2";
if (!existsSync(backupDir)) mkdirSync(backupDir, { recursive: true });

// prefix : { w = 1x display width, q = quality }
// The served image is the @2x (w*2). We size so @2x is not larger than needed.
const targets = {
  tech: { w: 380, q: 72 }, // displayed ~651x366 -> @2x=760 wide is plenty
  redeemfly: { w: 48, q: 80 }, // displayed 28x28 -> @2x=96 wide
};

const files = readdirSync(dir).filter((f) => /\.(png|jpe?g|webp)$/i.test(f));

for (const [prefix, cfg] of Object.entries(targets)) {
  const file = files.find((f) => f.startsWith(prefix) && !f.includes("@2x"));
  if (!file) {
    console.log(`SKIP (not found): ${prefix}`);
    continue;
  }

  const input = path.join(dir, file);

  // back up the original once
  copyFileSync(input, path.join(backupDir, file));

  // create the resized @2x version to a temp file, then replace the original in place
  const tmp = path.join(dir, "_tmp_" + file);
  await sharp(input)
    .resize({ width: cfg.w * 2, withoutEnlargement: true })
    .webp({ quality: cfg.q })
    .toFile(tmp);
  renameSync(tmp, input);

  console.log(
    `OK: ${file} -> resized to ${cfg.w * 2}px wide (backed up in _backup2)`,
  );
}

console.log("\nDone. Originals backed up in src/assets/_backup2/");
