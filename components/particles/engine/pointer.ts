// The cursor pushes particles aside. Only a mouse does: on touch screens a finger is scrolling, not pointing.
import { Plane, Raycaster, Vector2, Vector3, type PerspectiveCamera } from "three";
import { POINTER_AWAY, POINTER_EASE } from "./constants";

export interface PointerPush {
  /** Eases towards the cursor and writes its point on the shapes' plane. Call once per frame. */
  update(uniform: Vector3): void;
  dispose(): void;
}

export function createPointerPush(camera: PerspectiveCamera): PointerPush {
  const target = new Vector3(POINTER_AWAY, POINTER_AWAY, 0);
  const current = target.clone();
  const ray = new Raycaster();
  const ndc = new Vector2();
  const plane = new Plane(new Vector3(0, 0, 1), 0);

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    ndc.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    ray.ray.intersectPlane(plane, target);
  };
  // No related target: the cursor left the window.
  const onOut = (e: PointerEvent) => {
    if (!e.relatedTarget) target.set(POINTER_AWAY, POINTER_AWAY, 0);
  };
  addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("pointerout", onOut, { passive: true });

  return {
    update(uniform) {
      uniform.copy(current.lerp(target, POINTER_EASE));
    },
    dispose() {
      removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
    },
  };
}
