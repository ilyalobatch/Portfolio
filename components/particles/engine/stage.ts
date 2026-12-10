// Phones: each chapter's shape sits centred in the stage at the top of its section and scrolls with it; between
// chapters the particles travel from one stage to the next. Like the hero's orbit tracking, but fitted to a box.
import type { PerspectiveCamera, Vector4 } from "three";
import { STAGE_ATTRIBUTE, STAGE_FILL } from "./constants";

/** A shape's centre and half size, in its own units. */
export interface ShapeBounds {
  cx: number;
  cy: number;
  halfWidth: number;
  halfHeight: number;
}

/** The 2D bounds of a shape's points (x, y, z triples). Measured once per shape. */
export function measureShape(positions: Float32Array): ShapeBounds {
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (let k = 0; k < positions.length; k += 3) {
    minX = Math.min(minX, positions[k]);
    maxX = Math.max(maxX, positions[k]);
    minY = Math.min(minY, positions[k + 1]);
    maxY = Math.max(maxY, positions[k + 1]);
  }
  return { cx: (minX + maxX) / 2, cy: (minY + maxY) / 2, halfWidth: (maxX - minX) / 2, halfHeight: (maxY - minY) / 2 };
}

export interface StageTracker {
  /** Moves and scales shape `slot` (its offset: xyz, w = scale) into its chapter's stage as it is on screen now. */
  track(slot: number, offset: Vector4): void;
}

/** `chapters` and `bounds` are indexed by shape slot (page order). */
export function createStageTracker(
  camera: PerspectiveCamera,
  chapters: readonly HTMLElement[],
  bounds: readonly ShapeBounds[],
): StageTracker {
  const stages = chapters.map((chapter) => chapter.querySelector<HTMLElement>(`:scope > [${STAGE_ATTRIBUTE}]`));

  return {
    track(slot, offset) {
      const stage = stages[slot];
      const shape = bounds[slot];
      if (!stage || !shape || !stage.offsetHeight) return;
      const rect = stage.getBoundingClientRect();
      // World units per CSS pixel at the shapes' depth.
      const perPx = (2 * Math.tan(((camera.fov / 2) * Math.PI) / 180) * camera.position.z) / innerHeight;
      const scale = Math.min(
        (rect.width * perPx * STAGE_FILL) / (2 * shape.halfWidth),
        (rect.height * perPx * STAGE_FILL) / (2 * shape.halfHeight),
      );
      offset.set(
        (rect.left + rect.width / 2 - innerWidth / 2) * perPx - shape.cx * scale,
        (innerHeight / 2 - (rect.top + rect.height / 2)) * perPx - shape.cy * scale,
        0,
        scale,
      );
    },
  };
}
