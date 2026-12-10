// Hover focus: hovering a role lights its step's marker; hovering a project lights its browser window. The page marks
// those elements with data-particle-role / data-particle-project; one pair of delegated listeners finds them.
import type { Vector4 } from "three";
import { FOCUS_EASE, PROJECT_ATTRIBUTE, ROLE_ATTRIBUTE } from "./constants";

export interface HoverFocus {
  /** Eases the focus in or out and writes it as (role, amount, project, amount). Call once per frame. */
  update(uniform: Vector4): void;
  dispose(): void;
}

const ROLE_SELECTOR = `[${ROLE_ATTRIBUTE}]`;
const PROJECT_SELECTOR = `[${PROJECT_ATTRIBUTE}]`;

/** The index on the nearest marked ancestor of the target, or -1. */
function markedIndex(target: EventTarget | null, selector: string, attribute: string): number {
  if (!(target instanceof Element)) return -1;
  const n = Number(target.closest(selector)?.getAttribute(attribute) ?? NaN);
  return Number.isInteger(n) && n >= 0 ? n : -1;
}

export function createHoverFocus(): HoverFocus {
  let role = -1;
  let project = -1;
  // While fading out, the last focused id stays lit.
  let lastRole = -1;
  let lastProject = -1;
  let roleAmount = 0;
  let projectAmount = 0;

  const onOver = (e: PointerEvent) => {
    role = markedIndex(e.target, ROLE_SELECTOR, ROLE_ATTRIBUTE);
    project = markedIndex(e.target, PROJECT_SELECTOR, PROJECT_ATTRIBUTE);
  };
  // No related target: the pointer left the window (or a touch ended).
  const onOut = (e: PointerEvent) => {
    if (e.relatedTarget) return;
    role = -1;
    project = -1;
  };
  document.addEventListener("pointerover", onOver, { passive: true });
  document.addEventListener("pointerout", onOut, { passive: true });

  return {
    update(uniform) {
      if (role >= 0) lastRole = role;
      if (project >= 0) lastProject = project;
      roleAmount += ((role >= 0 ? 1 : 0) - roleAmount) * FOCUS_EASE;
      projectAmount += ((project >= 0 ? 1 : 0) - projectAmount) * FOCUS_EASE;
      uniform.set(lastRole, roleAmount, lastProject, projectAmount);
    },
    dispose() {
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
    },
  };
}
