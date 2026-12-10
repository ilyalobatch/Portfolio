// Keeps the hero's particle rings on the portrait's logo orbit: same centre, same size, through every breakpoint and
// the orbit's entrance zoom.
import type { PerspectiveCamera, Vector4 } from "three";
import { ORBIT_ATTRIBUTE } from "@/components/sections/hero/orbit";

/** The orbit's outer ring radius, a px length set in its CSS (it changes with the breakpoints). */
const OUTER_RADIUS_PROPERTY = "--R1";

export interface OrbitTracker {
  /** Re-reads the ring radius. Call on resize. */
  measure(): void;
  /** Moves and scales the rings (their shape offset: xyz, w = scale) onto the orbit as it is on screen now. */
  track(offset: Vector4): void;
}

export function createOrbitTracker(camera: PerspectiveCamera): OrbitTracker {
  const el = document.querySelector<HTMLElement>(`[${ORBIT_ATTRIBUTE}]`);
  let outerRadius = 0; // px

  return {
    measure() {
      outerRadius = el ? parseFloat(getComputedStyle(el).getPropertyValue(OUTER_RADIUS_PROPERTY)) || 0 : 0;
    },
    track(offset) {
      if (!el || !outerRadius || !el.offsetWidth) return;
      const rect = el.getBoundingClientRect(); // includes the entrance zoom, so the rings grow with it
      // World units per CSS pixel at the shapes' depth.
      const perPx = (2 * Math.tan(((camera.fov / 2) * Math.PI) / 180) * camera.position.z) / innerHeight;
      offset.set(
        (rect.left + rect.width / 2 - innerWidth / 2) * perPx,
        (innerHeight / 2 - (rect.top + rect.height / 2)) * perPx,
        0,
        outerRadius * (rect.width / el.offsetWidth) * perPx,
      );
    },
  };
}
