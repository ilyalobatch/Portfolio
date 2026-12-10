"use client";

import { useEffect, useRef } from "react";
import type { OrbitRing } from "@/content/types";
import { GL_CLASS, NO_PARTICLES_CLASS } from "./engine/constants";
import styles from "./ParticleField.module.css";

interface ParticleFieldProps {
  /** The hero's logo rings: the particle rings turn with them. */
  orbit: readonly OrbitRing[];
  roleCount: number;
  projectCount: number;
}

/** The longest the field waits for an idle moment after load, and its delay where idle callbacks don't exist. */
const IDLE_TIMEOUT_MS = 2000;
const NO_IDLE_DELAY_MS = 200;

type NavigatorWithConnection = Navigator & { connection?: { saveData?: boolean } };

/** Free checks only (no WebGL context): data saver is off and the browser has WebGL 2 at all. */
function mayRender(): boolean {
  return !(navigator as NavigatorWithConnection).connection?.saveData && typeof WebGL2RenderingContext !== "undefined";
}

/**
 * WebGL 2 on real graphics hardware, not a slow software fallback. Creating the test context can take hundreds of
 * milliseconds on machines without a GPU, so this runs only after load and idle, never during hydration.
 */
function hasFastWebGL(): boolean {
  const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  gl?.getExtension("WEBGL_lose_context")?.loseContext(); // free the test context right away
  return gl !== null;
}

/** Runs `task` once the page has loaded and the browser is idle, so the field never competes with the content. */
function afterLoadAndIdle(task: () => void): () => void {
  let idle = 0;
  let timer = 0;
  const schedule = () => {
    if (typeof window.requestIdleCallback === "function") {
      idle = requestIdleCallback(task, { timeout: IDLE_TIMEOUT_MS });
    } else {
      timer = window.setTimeout(task, NO_IDLE_DELAY_MS); // Safari has no idle callbacks
    }
  };
  if (document.readyState === "complete") schedule();
  else addEventListener("load", schedule, { once: true });
  return () => {
    removeEventListener("load", schedule);
    if (idle) cancelIdleCallback(idle);
    clearTimeout(timer);
  };
}

/**
 * The particle field behind the page. Decorative: the canvas stays empty until the page has loaded, and stays empty
 * without WebGL 2 or with data saver on. three.js lives in ./engine, loaded on demand as its own chunk.
 */
export function ParticleField({ orbit, roleCount, projectCount }: ParticleFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // Without the field the phone stages collapse (html.no-particles): at once when it's certain from free checks,
    // otherwise as soon as the deferred checks fail.
    const root = document.documentElement;
    const withoutField = () => root.classList.add(NO_PARTICLES_CLASS);
    if (!mayRender()) {
      withoutField();
      return () => root.classList.remove(NO_PARTICLES_CLASS);
    }
    let disposed = false;
    let stop: (() => void) | undefined;

    const start = async () => {
      if (!hasFastWebGL()) return withoutField();
      const { startParticleField } = await import("./engine");
      if (disposed) return;
      const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
      stop = startParticleField(canvas, { orbit, roleCount, projectCount, reducedMotion });
      if (!root.classList.contains(GL_CLASS)) withoutField(); // the engine couldn't start (no usable WebGL 2)
    };
    // If the engine chunk fails to load, the page simply goes without the field.
    const cancel = afterLoadAndIdle(() => void start().catch(withoutField));

    return () => {
      disposed = true;
      cancel();
      stop?.();
      root.classList.remove(NO_PARTICLES_CLASS);
    };
  }, [orbit, roleCount, projectCount]);

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />;
}
