// Where each chapter's shape sits on screen: opposite the text on wide screens. On phones each shape sits in its
// chapter's stage (stage.ts moves it there every frame), so only its brightness matters here.
// Units are world units at the shapes' depth; (0, 0) is the centre of the screen.
import type { SectionKey } from "@/content/types";
import { CAMERA, PHONE_MAX_WIDTH, SIDE_WINDOWS_MIN_WIDTH } from "./constants";

export interface Placement {
  x: number;
  y: number;
  z: number;
  scale: number;
  /** Brightness, 0..1. */
  dim: number;
}

const at = (x: number, y = 0, scale = 1, dim = 1, z = 0): Placement => ({ x, y, z, scale, dim });

/** Each chapter's placement for a viewport of this size (CSS pixels). */
export function placements(width: number, height: number): Record<SectionKey, Placement> {
  // Half the visible width at the shapes' depth.
  const halfWidth = Math.tan(((CAMERA.fov / 2) * Math.PI) / 180) * CAMERA.distance * (width / height);
  // The hero rings start here; every frame they're moved onto the portrait's orbit (see orbit.ts).
  const rings = (dim: number) => at(halfWidth * 0.5, 0.3, 2.1, dim);

  if (width > PHONE_MAX_WIDTH) {
    return {
      hero: rings(0.85),
      about: at(-3.8),
      stack: at(3.8, 0, 0.95),
      work: at(-4.2),
      // Beside the project list when there's room; otherwise behind it, pushed back and dimmed.
      projects: width > SIDE_WINDOWS_MIN_WIDTH ? at(halfWidth * 0.62, -0.1, 0.74) : at(0, -0.3, 0.72, 0.45, -3),
      education: at(-3.6, 0.1, 1, 0.95),
      contact: at(3.8),
    };
  }
  // Phones: in the stages, nothing sits behind text, so every shape shows at full brightness.
  const staged = at(0, 0, 0.5, 0.95);
  return {
    hero: rings(0.75),
    about: staged,
    stack: staged,
    work: staged,
    projects: staged,
    education: staged,
    contact: staged,
  };
}
