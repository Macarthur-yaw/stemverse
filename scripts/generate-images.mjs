// Renders the SVG sources in /assets into the images the site serves:
//   assets/illustrations/*.svg -> public/images/*.webp  (photo slots; swap for real photos later)
//   assets/og-image.svg        -> public/og-image.png   (social share card, 1200 x 630)
//   app/icon.svg               -> app/apple-icon.png    (iOS home-screen icon, 180 x 180)
// Run with: pnpm images

import { readdir, readFile, mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const from = (...p) => path.join(root, ...p);

async function illustrations() {
  const dir = from("assets", "illustrations");
  const outDir = from("public", "images");
  await mkdir(outDir, { recursive: true });
  for (const file of await readdir(dir)) {
    if (!file.endsWith(".svg")) continue;
    const out = path.join(outDir, file.replace(/\.svg$/, ".webp"));
    await sharp(await readFile(path.join(dir, file)), { density: 144 })
      .resize(800, 600)
      .webp({ quality: 82 })
      .toFile(out);
    console.log("✓", path.relative(root, out));
  }
}

async function ogImage() {
  const out = from("public", "og-image.png");
  await sharp(await readFile(from("assets", "og-image.svg")))
    .resize(1200, 630)
    .png({ compressionLevel: 9 })
    .toFile(out);
  console.log("✓", path.relative(root, out));
}

async function appleIcon() {
  const out = from("app", "apple-icon.png");
  // iOS rounds the corners itself, so draw the tile as a full square.
  const svg = (await readFile(from("app", "icon.svg"), "utf8")).replace(/ rx="[\d.]+"/, "");
  await sharp(Buffer.from(svg), { density: 600 })
    .resize(180, 180)
    .png()
    .toFile(out);
  console.log("✓", path.relative(root, out));
}

await Promise.all([illustrations(), ogImage(), appleIcon()]);
