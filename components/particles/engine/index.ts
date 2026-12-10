// The particle field: one cloud of points that takes a shape for each chapter of the page and morphs between them as
// you scroll. Plain three.js, no React: <ParticleField> loads this module on demand, starts it and later disposes it.
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  LinearSRGBColorSpace,
  MathUtils,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  Vector2,
  Vector3,
  Vector4,
  WebGLRenderer,
} from "three";
import type { OrbitRing, SectionKey } from "@/content/types";
import {
  CAMERA,
  CHAPTER_SELECTOR,
  GL_CLASS,
  INTRO_MS,
  MAX_FRAME_SECONDS,
  MORPH_BLEND,
  MORPH_RATE,
  PALETTE,
  PHONE_MAX_WIDTH,
  POINTER_AWAY,
  SWAY,
} from "./constants";
import { createHoverFocus } from "./focus";
import { createOrbitTracker } from "./orbit";
import { placements } from "./placement";
import { createPointerPush } from "./pointer";
import { chooseQuality, frameRateCheck } from "./quality";
import { createChapterScroll } from "./scroll";
import { fragmentShader, shapeAttribute, vertexShader, type ShaderLayout } from "./shaders";
import { createStageTracker, measureShape } from "./stage";
import { orbitRings, particleGroups, SHAPE_BY_CHAPTER, steps, windows, type ShapeInput } from "./shapes";

export interface ParticleFieldConfig {
  /** The hero's logo rings: the particle rings turn at the same speeds, in the same directions. */
  orbit: readonly OrbitRing[];
  /** Steps on the staircase (one per role). */
  roleCount: number;
  /** Browser windows in the projects shape (one per project). */
  projectCount: number;
  /** Shapes still show and follow the scroll, but nothing moves on its own: no intro, sway, spin or twinkle. */
  reducedMotion: boolean;
}

interface Chapter {
  key: SectionKey;
  element: HTMLElement;
}

const hasShape = (key: string | undefined): key is SectionKey => !!key && Object.hasOwn(SHAPE_BY_CHAPTER, key);

/** The page's chapters, in page order. */
function readChapters(): Chapter[] {
  return [...document.querySelectorAll<HTMLElement>(CHAPTER_SELECTOR)].flatMap((element) => {
    const key = element.dataset.chapter;
    return hasShape(key) ? [{ key, element }] : [];
  });
}

/** A colour design token. The shader writes the token's values as they are (no colour conversion), like the CSS. */
function tokenColor({ token, fallback }: { token: string; fallback: string }): Color {
  const value = getComputedStyle(document.documentElement).getPropertyValue(token).trim();
  return new Color().setStyle(value || fallback, LinearSRGBColorSpace);
}

const ease = (t: number) => t * t * (3 - 2 * t);

/** Starts the field on this canvas. Returns a function that stops it and frees everything it made. */
export function startParticleField(canvas: HTMLCanvasElement, config: ParticleFieldConfig): () => void {
  const chapters = readChapters();
  if (chapters.length === 0) return () => {};

  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: false, alpha: true });
  } catch {
    return () => {}; // no usable WebGL 2: the page reads fine without the field
  }
  const { reducedMotion } = config;
  const quality = chooseQuality();
  renderer.setPixelRatio(quality.pixelRatio);
  const scene = new Scene();
  const camera = new PerspectiveCamera(CAMERA.fov, 1, CAMERA.near, CAMERA.far);
  camera.position.set(0, 0, CAMERA.distance);

  // ---------- Shapes: one per chapter, in page order ----------
  const count = quality.particles;
  const roleCount = Math.max(1, config.roleCount);
  const projectCount = Math.max(1, config.projectCount);
  const input: ShapeInput = {
    count,
    groups: particleGroups(count, roleCount, projectCount),
    roleCount,
    projectCount,
    orbit: config.orbit,
    spin: new Float32Array(count),
  };
  const shapes = chapters.map(({ key }) => SHAPE_BY_CHAPTER[key]);
  const layout: ShaderLayout = {
    shapes: shapes.length,
    orbit: shapes.indexOf(orbitRings),
    steps: shapes.indexOf(steps),
    windows: shapes.indexOf(windows),
  };

  const geometry = new BufferGeometry();
  const positions = shapes.map((shape) => shape(input));
  positions.forEach((points, slot) => geometry.setAttribute(shapeAttribute(slot), new BufferAttribute(points, 3)));
  geometry.setAttribute(
    "aRand",
    new BufferAttribute(
      Float32Array.from({ length: count }, () => Math.random()),
      1,
    ),
  );
  geometry.setAttribute("aGroups", new BufferAttribute(input.groups, 2));
  geometry.setAttribute("aSpin", new BufferAttribute(input.spin, 1)); // filled by orbitRings above

  const uniforms = {
    uW: { value: shapes.map((_, slot) => (slot === 0 ? 1 : 0)) }, // each shape's weight
    uOff: { value: shapes.map(() => new Vector4(0, 0, 0, 1)) }, // each shape's offset (xyz) and scale (w)
    uDim: { value: shapes.map(() => 1) }, // each shape's brightness
    uTime: { value: 0 },
    uMouse: { value: new Vector3(POINTER_AWAY, POINTER_AWAY, 0) },
    uPR: { value: renderer.getPixelRatio() },
    uSize: { value: quality.pointSize },
    uRot: { value: new Vector2() }, // sway: tilt (x), turn (y)
    uFocus: { value: new Vector4(-1, 0, -1, 0) }, // role, amount, project, amount
    uIntro: { value: reducedMotion ? 0 : 1 }, // 1 = scattered, 0 = assembled
    uViolet: { value: tokenColor(PALETTE.violet) },
    uPink: { value: tokenColor(PALETTE.pink) },
    uGreen: { value: tokenColor(PALETTE.green) },
  };
  const material = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms,
    vertexShader: vertexShader(layout),
    fragmentShader,
  });
  const points = new Points(geometry, material);
  points.frustumCulled = false;
  scene.add(points);

  // ---------- The page ----------
  const chapterScroll = createChapterScroll(chapters.map(({ element }) => element));
  const orbitTracker = createOrbitTracker(camera);
  const stageTracker = createStageTracker(
    camera,
    chapters.map(({ element }) => element),
    positions.map(measureShape),
  );
  let onPhone = false;
  const focus = createHoverFocus();
  const pointer = createPointerPush(camera);

  const resize = () => {
    const width = innerWidth;
    const height = innerHeight;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    onPhone = width <= PHONE_MAX_WIDTH;
    const placed = placements(width, height);
    chapters.forEach(({ key }, slot) => {
      const { x, y, z, scale, dim } = placed[key];
      uniforms.uOff.value[slot].set(x, y, z, scale);
      uniforms.uDim.value[slot] = dim;
    });
    orbitTracker.measure();
    chapterScroll.measure();
  };
  addEventListener("resize", resize, { passive: true });
  resize();

  // A device that can't keep up in the first seconds drops to 1× resolution.
  const checkFrameRate = frameRateCheck(() => {
    if (renderer.getPixelRatio() <= 1) return;
    renderer.setPixelRatio(1);
    uniforms.uPR.value = 1;
  });

  // ---------- Animation ----------
  const lastSlot = shapes.length - 1;
  const startedAt = performance.now();
  let shown = chapterScroll.progress(scrollY, innerHeight); // the shape on screen: a chapter index, fractional mid-morph
  let lastFrame = -1;
  let raf = 0;

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const frameSeconds = lastFrame < 0 ? 0 : (now - lastFrame) / 1000;
    lastFrame = now;
    checkFrameRate(frameSeconds);
    const dt = Math.min(frameSeconds, MAX_FRAME_SECONDS);
    const t = (now - startedAt) / 1000;

    // Scroll → shape weights: the shown shape eases towards the scroll position, then blends two neighbours.
    const target = chapterScroll.progress(scrollY, innerHeight);
    shown += (target - shown) * (reducedMotion ? 1 : 1 - Math.exp(-dt * MORPH_RATE));
    const i = Math.floor(shown);
    const f = ease(MathUtils.smoothstep(shown - i, MORPH_BLEND.from, MORPH_BLEND.to));
    const w = uniforms.uW.value;
    w.fill(0);
    w[Math.min(i, lastSlot)] += 1 - f;
    w[Math.min(i + 1, lastSlot)] += f;
    if (layout.orbit >= 0 && w[layout.orbit] > 0) orbitTracker.track(uniforms.uOff.value[layout.orbit]);
    // Phones: every other shape showing sits in its chapter's stage.
    if (onPhone) {
      for (let slot = 0; slot <= lastSlot; slot++) {
        if (slot !== layout.orbit && w[slot] > 0) stageTracker.track(slot, uniforms.uOff.value[slot]);
      }
    }

    focus.update(uniforms.uFocus.value);
    pointer.update(uniforms.uMouse.value);

    // Reduced motion keeps time, intro and sway at zero: the shapes hold still.
    if (!reducedMotion) {
      uniforms.uTime.value = t;
      uniforms.uIntro.value = Math.max(0, 1 - (now - startedAt) / INTRO_MS);
      const windowsHold = layout.windows >= 0 ? w[layout.windows] : 0;
      uniforms.uRot.value.set(
        Math.sin(t * SWAY.tilt.speed) * SWAY.tilt.amount,
        Math.sin(t * SWAY.turn.speed) * SWAY.turn.amount * (1 - windowsHold) +
          Math.sin(t * SWAY.windowsTurn.speed) * SWAY.windowsTurn.amount * windowsHold,
      );
    }
    renderer.render(scene, camera);
  };

  // Nothing renders while the tab is hidden.
  const onVisibility = () => {
    if (document.hidden) {
      cancelAnimationFrame(raf);
      raf = 0;
    } else if (!raf) {
      lastFrame = -1;
      raf = requestAnimationFrame(frame);
    }
  };
  document.addEventListener("visibilitychange", onVisibility);

  document.documentElement.classList.add(GL_CLASS);
  if (!document.hidden) raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    removeEventListener("resize", resize);
    document.removeEventListener("visibilitychange", onVisibility);
    chapterScroll.dispose();
    focus.dispose();
    pointer.dispose();
    scene.remove(points);
    geometry.dispose();
    material.dispose();
    renderer.dispose();
    document.documentElement.classList.remove(GL_CLASS);
  };
}
