// Builds the web-ready portrait files from assets/portrait.png.
// Run `npm run images` after replacing the source photo, then commit the output.
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const SOURCE = "assets/portrait.png";
const OUT_DIR = "public/images";
const WIDTHS = [256, 384, 512, 640];

await mkdir(OUT_DIR, { recursive: true });

// The hero shows the photo in a circle, so crop it square once here.
const square = sharp(SOURCE).resize({ width: 842, height: 842, fit: "cover", position: "centre" });
const base = await square.toBuffer();

for (const width of WIDTHS) {
  const resized = sharp(base).resize(width, width);
  const avif = await resized.clone().avif({ quality: 55, effort: 6 }).toFile(`${OUT_DIR}/portrait-${width}.avif`);
  const webp = await resized.clone().webp({ quality: 78, effort: 6 }).toFile(`${OUT_DIR}/portrait-${width}.webp`);
  console.log(`portrait-${width}: avif ${(avif.size / 1024).toFixed(1)} KB, webp ${(webp.size / 1024).toFixed(1)} KB`);
}

// Used by the share image and apple icon, which need JPEG or PNG.
const og = await sharp(base).resize(480, 480).jpeg({ quality: 82, mozjpeg: true }).toFile("assets/portrait-480.jpg");
console.log(`assets/portrait-480.jpg: ${(og.size / 1024).toFixed(1)} KB`);
