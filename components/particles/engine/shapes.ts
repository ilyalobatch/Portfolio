// The seven shapes, one per chapter. Each returns `count` points (x, y, z) drawn around the origin, a few units
// across; placement.ts moves and scales them on screen. Particle i of every shape is the same particle, so the field
// morphs by blending the shapes point by point.
import { ORBIT_INNER_RATIO } from "@/components/sections/hero/orbit";
import type { OrbitRing, SectionKey } from "@/content/types";
import { ROLE_MARKER_SHARE, WINDOW_COLUMNS } from "./constants";

type Vec3 = [number, number, number];
type Vec2 = [number, number];

export interface ShapeInput {
  /** Particles per shape. */
  count: number;
  /** Per particle: [role marker (oldest role = 0) or -1, project window]. See particleGroups(). */
  groups: Float32Array;
  roleCount: number;
  projectCount: number;
  /** The hero's logo rings, outermost first. */
  orbit: readonly OrbitRing[];
  /** Per particle: how fast it turns about the orbit's centre (radians per second). Filled by orbitRings(). */
  spin: Float32Array;
}

export type Shape = (input: ShapeInput) => Float32Array;

// ---------- Helpers ----------
const rnd = Math.random;
const TURN = Math.PI * 2;
const DEG = Math.PI / 180;
/** A random offset in -a/2..a/2. */
const jit = (a: number) => (rnd() - 0.5) * a;
/** -1..1, peaked at 0. */
const bell = () => (rnd() + rnd() + rnd() - 1.5) / 1.5;
const pick = <T>(items: readonly T[]): T => items[Math.floor(rnd() * items.length)];

const rotX = ([x, y, z]: Vec3, a: number): Vec3 => [
  x,
  y * Math.cos(a) - z * Math.sin(a),
  y * Math.sin(a) + z * Math.cos(a),
];
const rotY = ([x, y, z]: Vec3, a: number): Vec3 => [
  x * Math.cos(a) + z * Math.sin(a),
  y,
  -x * Math.sin(a) + z * Math.cos(a),
];
const rotZ = ([x, y, z]: Vec3, a: number): Vec3 => [
  x * Math.cos(a) - y * Math.sin(a),
  x * Math.sin(a) + y * Math.cos(a),
  z,
];
const add = (a: Vec3, b: Vec3): Vec3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const lerp = (a: Vec3, b: Vec3, t: number): Vec3 => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

/** A random point inside the triangle abc. */
function inTriangle(a: Vec3, b: Vec3, c: Vec3): Vec3 {
  let u = rnd();
  let v = rnd();
  if (u + v > 1) [u, v] = [1 - u, 1 - v];
  return [
    a[0] + (b[0] - a[0]) * u + (c[0] - a[0]) * v,
    a[1] + (b[1] - a[1]) * u + (c[1] - a[1]) * v,
    a[2] + (b[2] - a[2]) * u + (c[2] - a[2]) * v,
  ];
}

/** A random point inside a ball of this radius, around the origin. */
function inBall(radius: number): Vec3 {
  const theta = rnd() * TURN;
  const u = rnd() * 2 - 1;
  const c = Math.sqrt(1 - u * u);
  const r = radius * Math.cbrt(rnd());
  return [c * Math.cos(theta) * r, u * r, c * Math.sin(theta) * r];
}

/** A random point on the outline of a w × h rectangle, centred on the origin. */
function onRect(w: number, h: number): Vec2 {
  let t = rnd() * 2 * (w + h);
  if (t < w) return [t - w / 2, h / 2];
  if ((t -= w) < h) return [w / 2, h / 2 - t];
  if ((t -= h) < w) return [w / 2 - t, -h / 2];
  return [-w / 2, -h / 2 + (t - w)];
}

// ---------- Particle groups ----------
/**
 * Which role marker and which project window each particle belongs to: [role or -1, project] per particle. The first
 * particles form the role markers (an equal share each); every particle belongs to one project window, in turn.
 */
export function particleGroups(count: number, roleCount: number, projectCount: number): Float32Array {
  const groups = new Float32Array(count * 2);
  const perMarker = Math.floor(count * ROLE_MARKER_SHARE);
  for (let i = 0; i < count; i++) {
    groups[i * 2] = i < perMarker * roleCount ? Math.floor(i / perMarker) : -1;
    groups[i * 2 + 1] = i % projectCount;
  }
  return groups;
}

// ---------- Hero: the orbit around the portrait ----------
/**
 * How each ring is drawn, outermost first (any further ring looks like the last): its share of the particles, how
 * thick it is, and how many brighter arcs show it turning.
 */
const RING_LOOKS = [
  { share: 0.4, thickness: 0.03, arcs: 3 },
  { share: 0.3, thickness: 0.026, arcs: 2 },
];
/** Faint dust between and just around the rings, drifting slowly clockwise. */
const DUST = { share: 0.3, from: 0.52, width: 0.7, period: 110 };

/** Radians per second; positive turns counterclockwise (y points up). */
const turnRate = (period: number, direction: OrbitRing["direction"]) =>
  ((direction === "clockwise" ? -1 : 1) * TURN) / period;

/**
 * The logo rings: the outer ring has radius 1 and each further ring is ORBIT_INNER_RATIO of the one outside it, like
 * the CSS rings. Each particle turns at its ring's speed (spin), so particles and logos travel together.
 */
export const orbitRings: Shape = ({ count, orbit, spin }) => {
  const out = new Float32Array(count * 3);
  const rings = orbit.map((ring, i) => ({
    ...RING_LOOKS[Math.min(i, RING_LOOKS.length - 1)],
    radius: ORBIT_INNER_RATIO ** i,
    turn: turnRate(ring.period, ring.direction),
  }));
  const total = rings.reduce((sum, ring) => sum + ring.share, DUST.share);
  for (let i = 0; i < count; i++) {
    // Pick a ring by its share; past the last ring's share, the particle is dust.
    let k = rnd() * total;
    const ring = rings.find((r) => (k -= r.share) < 0);
    const radius = ring ? ring.radius + bell() * ring.thickness : DUST.from + rnd() ** 0.8 * DUST.width;
    const arcs = ring?.arcs ?? 0;
    spin[i] = ring ? ring.turn : turnRate(DUST.period, "clockwise");
    let a: number;
    do {
      a = rnd() * TURN;
    } while (arcs && rnd() > 0.3 + 0.7 * (0.5 + 0.5 * Math.cos(arcs * a)) ** 3);
    out.set([Math.cos(a) * radius, Math.sin(a) * radius, jit(0.05)], i * 3);
  }
  return out;
};

// ---------- Overview: the globe ----------
/** Odesa's latitude. Longitudes are measured from Odesa's, so it faces the viewer. */
const HOME_LATITUDE = 46.5;
const PARALLELS = [-60, -40, -20, 0, 20, 40, 60];

/** A wireframe Earth tilted to show Odesa, with a bright marker there and a level orbit around it. */
export const globe: Shape = ({ count }) => {
  const out = new Float32Array(count * 3);
  const R = 2.6;
  const at = (lat: number, lon: number): Vec3 => [
    R * Math.cos(lat * DEG) * Math.sin(lon * DEG),
    R * Math.sin(lat * DEG),
    R * Math.cos(lat * DEG) * Math.cos(lon * DEG),
  ];
  const home = at(HOME_LATITUDE, 0);
  for (let i = 0; i < count; i++) {
    const r = i % 100;
    const isOrbit = r >= 4 && r < 10;
    let p: Vec3;
    if (r < 4) p = add(home, inBall(0.16));
    else if (isOrbit) {
      const t = rnd() * TURN;
      p = rotX(rotZ([3.45 * Math.cos(t), 0, 3.45 * Math.sin(t)], 0.32), 0.18);
    } else if (r < 58)
      p = at(rnd() * 180 - 90, Math.floor(rnd() * 12) * 30 + jit(0.6)); // meridians
    else if (r < 93)
      p = at(pick(PARALLELS) + jit(0.6), rnd() * 360); // parallels
    else p = at(Math.asin(rnd() * 2 - 1) / DEG, rnd() * 360);
    out.set(isOrbit ? p : rotX(p, 0.49), i * 3); // the orbit stays level; the globe tilts Odesa forward
  }
  return out;
};

// ---------- Stack: layers ----------
/** Three plates stacked like the stack icon, seen from slightly above. */
export const layers: Shape = ({ count }) => {
  const out = new Float32Array(count * 3);
  const S = 1.7;
  for (let i = 0; i < count; i++) {
    const y = (1 - (i % 3)) * 1.05;
    let x: number;
    let z: number;
    if (rnd() < 0.55) [x, z] = onRect(S * 2, S * 2);
    else [x, z] = [jit(S * 2), jit(S * 2)];
    out.set(rotX(rotY([x, y + jit(0.04), z], Math.PI / 4), 0.62), i * 3);
  }
  return out;
};

// ---------- Experience: the staircase ----------
/** One step per role (oldest at the bottom left); each role's marker glows above its step. */
export const steps: Shape = ({ count, groups, roleCount }) => {
  const out = new Float32Array(count * 3);
  const W = 0.95;
  const RISE = 0.6;
  const D = 1.4;
  const x0 = -((roleCount - 1) * W) / 2;
  const ground = -((roleCount - 1) * RISE) / 2 - RISE;
  for (let i = 0; i < count; i++) {
    const role = groups[i * 2];
    let p: Vec3;
    if (role >= 0) {
      const d = inBall(0.2);
      p = [x0 + role * W + d[0], ground + (role + 1) * RISE + 0.42 + d[1], d[2]];
    } else {
      const k = i % roleCount;
      const cx = x0 + k * W;
      const top = ground + (k + 1) * RISE;
      const r = rnd();
      if (r < 0.42)
        p = [cx + jit(W), top, jit(D)]; // tread
      else if (r < 0.72)
        p = [cx + jit(W), ground + rnd() * (top - ground), D / 2]; // front face
      else if (r < 0.86)
        p = [cx - W / 2, top - rnd() * RISE, jit(D)]; // riser
      else p = [cx + jit(W), top, (rnd() < 0.5 ? -1 : 1) * (D / 2)]; // tread edges
    }
    out.set(rotX(rotY(p, -0.38), 0.2), i * 3);
  }
  return out;
};

// ---------- Projects: browser windows ----------
/** One browser window per project, in rows of WINDOW_COLUMNS, like the frames around the screenshots. */
export const windows: Shape = ({ count, groups, projectCount }) => {
  const out = new Float32Array(count * 3);
  const w = 1.5;
  const h = 1.0;
  const bar = 0.2;
  const columns = Math.min(projectCount, WINDOW_COLUMNS);
  const rows = Math.ceil(projectCount / columns);
  for (let i = 0; i < count; i++) {
    const k = groups[i * 2 + 1];
    const cx = ((k % columns) - (columns - 1) / 2) * 1.75;
    const cy = ((rows - 1) / 2 - Math.floor(k / columns)) * 1.24;
    const r = rnd();
    let x: number;
    let y: number;
    if (r < 0.4) [x, y] = onRect(w, h);
    else if (r < 0.5)
      [x, y] = [jit(w), h / 2 - bar]; // under the title bar
    else if (r < 0.56) {
      // the three dots
      const a = rnd() * TURN;
      const rr = 0.035 * Math.sqrt(rnd());
      [x, y] = [-w / 2 + 0.12 + Math.floor(rnd() * 3) * 0.1 + Math.cos(a) * rr, h / 2 - bar / 2 + Math.sin(a) * rr];
    } else if (r < 0.76)
      [x, y] = [-w / 2 + 0.1 + rnd() * 0.6, h / 2 - bar - 0.08 - rnd() * 0.48]; // image
    else {
      // three lines of text beside the image, and a footer line
      const line = Math.floor(rnd() * 4);
      [x, y] =
        line < 3
          ? [-w / 2 + 0.8 + rnd() * (w - 0.95 - line * 0.15), h / 2 - bar - 0.14 - line * 0.15]
          : [-w / 2 + 0.1 + rnd() * (w - 0.2), -h / 2 + 0.13];
    }
    out.set([cx + x, cy + y, jit(0.05)], i * 3);
  }
  return out;
};

// ---------- Education: the graduation cap ----------
/** The square board, the band under it, the button on top and the tassel hanging from a corner. */
export const cap: Shape = ({ count }) => {
  const out = new Float32Array(count * 3);
  const B = 1.7;
  const corner: Vec3 = [B * 0.98, 0.6, B * 0.98];
  for (let i = 0; i < count; i++) {
    const r = rnd();
    let p: Vec3;
    if (r < 0.46) {
      const [x, z] = rnd() < 0.45 ? onRect(B * 2, B * 2) : [jit(B * 2), jit(B * 2)];
      p = [x, 0.55 + jit(0.03), z]; // board
    } else if (r < 0.8) {
      const a = rnd() * TURN;
      const y = rnd() < 0.25 ? -0.5 : 0.5 - rnd();
      p = [Math.cos(a) * 1.05, y, Math.sin(a) * 1.05]; // band
    } else if (r < 0.84) {
      const d = inBall(0.12);
      p = [d[0], 0.62 + Math.abs(d[1]), d[2]]; // button
    } else if (r < 0.93)
      p = lerp([0, 0.6, 0], corner, rnd()); // cord to a corner
    else if (r < 0.97)
      p = [corner[0] + jit(0.03), 0.6 - rnd() * 1.1, corner[2] + jit(0.03)]; // hanging
    else p = [corner[0] + jit(0.16), -0.5 - rnd() * 0.35, corner[2] + jit(0.16)]; // tuft
    out.set(rotX(rotY(p, Math.PI / 4 + 0.15), 0.42), i * 3);
  }
  return out;
};

// ---------- Contact: the paper plane ----------
/** A paper plane (send), with a dotted flight path behind it. */
export const paperPlane: Shape = ({ count }) => {
  const out = new Float32Array(count * 3);
  const nose: Vec3 = [2.2, 0.15, 0];
  const tail: Vec3 = [-1.5, 0.25, 0];
  const wingL: Vec3 = [-1.65, 0.45, 1.55];
  const wingR: Vec3 = [-1.65, 0.45, -1.55];
  const keel: Vec3 = [-1.45, -0.7, 0];
  for (let i = 0; i < count; i++) {
    const r = rnd();
    let p: Vec3;
    if (r < 0.31) p = inTriangle(nose, tail, wingL);
    else if (r < 0.62) p = inTriangle(nose, tail, wingR);
    else if (r < 0.78) p = inTriangle(nose, tail, keel);
    else if (r < 0.9)
      p = lerp(nose, pick([wingL, wingR, keel]), rnd()); // edges
    else {
      const t = (Math.floor(rnd() * 6) * 2 + rnd()) / 12; // dashes
      p = [-1.8 - t * 2.4, -0.25 - Math.sin(t * Math.PI) * 0.7 - t * 0.3, t * 0.9];
    }
    out.set(rotZ(rotY(rotX(p, 0.6), -0.45), 0.26), i * 3); // tilted so the wings face the viewer
  }
  return out;
};

/** Which shape each chapter shows. */
export const SHAPE_BY_CHAPTER: Record<SectionKey, Shape> = {
  hero: orbitRings,
  about: globe,
  stack: layers,
  work: steps,
  projects: windows,
  education: cap,
  contact: paperPlane,
};
