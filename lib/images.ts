// Responsive image files made by `npm run images` (scripts/optimize-images.mjs) from the sizes in images.config.json.
// The static export can't resize images on request, so every size is a file in public/.
import config from "./images.config.json";

export interface ImageSet {
  avif: string;
  webp: string;
  /** Fallback for browsers without <picture> support: the largest WebP. */
  src: string;
  width: number;
  height: number;
}

const publicPath = (outDir: string) => outDir.replace(/^public/, "");

function imageSet(base: string, widths: readonly number[], width: number, height: number): ImageSet {
  const srcSet = (ext: string) => widths.map((w) => `${base}-${w}.${ext} ${w}w`).join(", ");
  return { avif: srcSet("avif"), webp: srcSet("webp"), src: `${base}-${widths.at(-1)}.webp`, width, height };
}

/** The square portrait. */
export function portraitImage(): ImageSet {
  const { outDir, name, widths } = config.portrait;
  const largest = widths.at(-1)!;
  return imageSet(`${publicPath(outDir)}/${name}`, widths, largest, largest);
}

/** A project's home-page screenshot. */
export function screenshotImage(projectId: string): ImageSet {
  const { outDir, widths, width, height } = config.screenshots;
  return imageSet(`${publicPath(outDir)}/${projectId}`, widths, width, height);
}

/** A project's logo (public/projects/logos). */
export const projectLogoSrc = (project: { logo: string }) => `/projects/logos/${project.logo}`;

/** A school's crest (public/education). */
export const crestSrc = (entry: { logo: string }) => `/education/${entry.logo}`;
