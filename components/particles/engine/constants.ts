// The particle field's tunables, in one place. Lengths are world units: the camera sits CAMERA.distance units in
// front of the shapes, whose drawings (in shapes.ts) are a few units across.

/** Each chapter is a <section data-chapter="<SectionKey>">, in page order (rendered by <Chapter>). */
export const CHAPTER_SELECTOR = "section[data-chapter]";

/** Hover focus: the page marks a role (staircase step, oldest = 0) and a project (browser window) with these. */
export const ROLE_ATTRIBUTE = "data-particle-role";
export const PROJECT_ATTRIBUTE = "data-particle-project";

/**
 * Phones: each chapter starts with an empty stage (rendered by <Chapter>, shown at the phone breakpoint) where its
 * shape sits, so no shape is ever behind text.
 */
export const STAGE_ATTRIBUTE = "data-particle-stage";
/** The share of its stage a shape may fill. */
export const STAGE_FILL = 0.88;

/** Set on <html> while the field runs; the hero's CSS fades its dashed orbit guides, as the particle rings take over. */
export const GL_CLASS = "gl";
/** Set on <html> when the field can't run (data saver, no WebGL 2): the CSS collapses the empty stages. */
export const NO_PARTICLES_CLASS = "no-particles";

/** At or below this width (the phone breakpoint in CSS), each shape sits in its chapter's stage. */
export const PHONE_MAX_WIDTH = 760;
/** Above this width the project windows sit beside the project list; below it, behind it. */
export const SIDE_WINDOWS_MIN_WIDTH = 1100;

/** Particles per shape: fewer on touch screens and narrow windows. */
export const PARTICLES = { full: 10_000, light: 5_600 };
export const POINT_SIZE = { fine: 3.5, coarse: 3.3 };
export const MAX_PIXEL_RATIO = { fine: 2, coarse: 1.5 };
/** If the first seconds average under this frame rate, the field drops to 1× resolution. */
export const FRAME_RATE_CHECK = { seconds: 2, minFps: 45, ignoreFramesOver: 0.25 };

export const CAMERA = { fov: 50, distance: 10, near: 0.1, far: 100 };

/** Particle colours: the design tokens, read when the field starts (the fallbacks match styles/tokens.css). */
export const PALETTE = {
  violet: { token: "--color-violet", fallback: "#915eff" },
  pink: { token: "--color-pink", fallback: "#bf61ff" },
  green: { token: "--color-green", fallback: "#00cea8" },
} as const;

/** Share of all particles that form each role's glowing marker above its step. */
export const ROLE_MARKER_SHARE = 0.012;
/** Browser windows per row in the projects shape. */
export const WINDOW_COLUMNS = 3;

/**
 * Scroll → shape. A chapter holds its shape from when its top is `start` of the viewport height from the top of the
 * screen until its bottom is at `end`; in between chapters the field morphs.
 */
export const HOLD = { start: 0.35, end: 0.65 };
/** The part of a morph (0..1) over which the shapes actually blend, so each holds a little at either end. */
export const MORPH_BLEND = { from: 0.15, to: 0.85 };
/** Per second: how quickly the shown shape catches up with the scroll position. */
export const MORPH_RATE = 5;

/** The opening: particles start scattered and assemble over this long. */
export const INTRO_MS = 1000;
/** Per frame: how quickly a hover focus fades in or out, and the push follows the cursor. */
export const FOCUS_EASE = 0.12;
export const POINTER_EASE = 0.15;
/** Where the cursor "is" when it's not over the page: far off screen, so it pushes nothing. */
export const POINTER_AWAY = 99;
/** Longest step the animation takes in one frame, so a stall doesn't make shapes jump. */
export const MAX_FRAME_SECONDS = 0.05;

/** The gentle sway (radians, per second); the project windows keep nearly square-on so the lit one is easy to read. */
export const SWAY = {
  tilt: { speed: 0.21, amount: 0.08 },
  turn: { speed: 0.3, amount: 0.3 },
  windowsTurn: { speed: 0.25, amount: 0.18 },
};
