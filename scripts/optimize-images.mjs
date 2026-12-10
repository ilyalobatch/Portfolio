// Builds the web-ready image files: the square portrait and each project's home-page screenshot, as AVIF and WebP
// in every width listed in lib/images.config.json (the page's <picture> elements read the same file).
// Run `npm run images` after replacing a source in assets/, then commit the output.
import { mkdir, readdir, readFile } from "node:fs/promises";
import { basename, extname, join } from "node:path";
import sharp from "sharp";

const config = JSON.parse(await readFile(new URL("../lib/images.config.json", import.meta.url), "utf8"));
const kb = (bytes) => `${(bytes / 1024).toFixed(1)} KB`;

async function writeSizes(image, outBase, widths, height = (w) => w) {
  for (const width of widths) {
    const resized = image.clone().resize(width, height(width), { fit: "cover", position: "top" });
    const avif = await resized.clone().avif({ quality: 55, effort: 6 }).toFile(`${outBase}-${width}.avif`);
    const webp = await resized.clone().webp({ quality: 78, effort: 6 }).toFile(`${outBase}-${width}.webp`);
    console.log(`${basename(outBase)}-${width}: avif ${kb(avif.size)}, webp ${kb(webp.size)}`);
  }
}

// Portrait: shown in circles, so cropped square once here.
{
  const { source, outDir, name, widths } = config.portrait;
  await mkdir(outDir, { recursive: true });
  const square = await sharp(source).resize({ width: 842, height: 842, fit: "cover", position: "centre" }).toBuffer();
  await writeSizes(sharp(square), join(outDir, name), widths);

  // The share image needs a JPEG.
  const og = await sharp(square)
    .resize(480, 480)
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile("assets/portrait-480.jpg");
  console.log(`assets/portrait-480.jpg: ${kb(og.size)}`);
}

// Screenshots: one per project, named by project id, kept at the page's aspect ratio.
{
  const { sourceDir, outDir, widths, width, height } = config.screenshots;
  await mkdir(outDir, { recursive: true });
  for (const file of await readdir(sourceDir)) {
    if (![".png", ".jpg", ".jpeg", ".webp"].includes(extname(file))) continue;
    const id = basename(file, extname(file));
    await writeSizes(sharp(join(sourceDir, file)), join(outDir, id), widths, (w) => Math.round((w * height) / width));
  }
}
