// The field's GLSL. One vertex shader blends every shape by its weight (uW), so a morph is a change of weights.
// The shader is generated for the page's chapters: one shape slot per chapter, in page order.
import { CAMERA } from "./constants";

/** The slots (shape indexes) the shader treats specially; -1 when the page has no such chapter. */
export interface ShaderLayout {
  /** Number of shapes (chapters). */
  shapes: number;
  /** The hero rings: they turn in the screen plane at their ring's speed and don't sway. */
  orbit: number;
  /** The staircase: its role markers are bigger and green, and light up on hover. */
  steps: number;
  /** The browser windows: the hovered project's window lights up and the others dim. */
  windows: number;
}

/** The attribute that holds a slot's shape. three.js needs a "position" attribute, so the first shape lives there. */
export const shapeAttribute = (slot: number) => (slot === 0 ? "position" : `a${slot}`);

const weightOf = (slot: number) => (slot >= 0 ? `uW[${slot}]` : "0.0");

export function vertexShader({ shapes, orbit, steps, windows }: ShaderLayout): string {
  const slots = Array.from({ length: shapes }, (_, slot) => slot);
  const shapeAttributes = slots
    .slice(1)
    .map((slot) => `attribute vec3 ${shapeAttribute(slot)};`)
    .join("\n");
  const blended = slots
    .map((slot) => `${slot === orbit ? "placeRing" : "place"}(${shapeAttribute(slot)}, uOff[${slot}]) * uW[${slot}]`)
    .join("\n      + ");

  return /* glsl */ `
    ${shapeAttributes}
    attribute float aRand; attribute vec2 aGroups; attribute float aSpin;
    uniform float uW[${shapes}]; uniform vec4 uOff[${shapes}]; uniform float uDim[${shapes}];
    uniform float uTime; uniform vec3 uMouse; uniform float uPR; uniform float uSize; uniform vec2 uRot;
    uniform vec4 uFocus; uniform float uIntro;
    uniform vec3 uViolet; uniform vec3 uPink; uniform vec3 uGreen;
    varying vec3 vColor; varying float vAlpha;

    // A shape turned by the sway, then scaled and moved to its place (xyz offset, w scale).
    vec3 place(vec3 p, vec4 o) {
      float cy = cos(uRot.y), sy = sin(uRot.y), cx = cos(uRot.x), sx = sin(uRot.x);
      p = vec3(p.x * cy + p.z * sy, p.y, -p.x * sy + p.z * cy);
      p = vec3(p.x, p.y * cx - p.z * sx, p.y * sx + p.z * cx);
      return p * o.w + o.xyz;
    }
    // The hero rings turn in the screen plane only (no sway), so they stay under the orbit's logos.
    vec3 placeRing(vec3 p, vec4 o) {
      float a = uTime * aSpin;
      p.xy = mat2(cos(a), sin(a), -sin(a), cos(a)) * p.xy;
      return p * o.w + o.xyz;
    }

    void main() {
      vec3 p = ${blended};
      float dim = 0.0;
      float top = 0.0;
      for (int i = 0; i < ${shapes}; i++) { dim += uDim[i] * uW[i]; top = max(top, uW[i]); }
      // Mid-morph, particles loosen into a cloud; they always drift a little.
      float mid = 1.0 - top;
      p += vec3(sin(aRand * 91.0), cos(aRand * 57.0), sin(aRand * 33.0)) * mid * 1.6;
      p += 0.05 * vec3(sin(uTime * 0.8 + aRand * 40.0), cos(uTime * 0.7 + aRand * 30.0), sin(uTime * 0.6 + aRand * 20.0));

      // Focus: the hovered role's marker on the staircase, or the hovered project's window.
      float wSteps = ${weightOf(steps)};
      float wWindows = ${weightOf(windows)};
      float marker = aGroups.x >= 0.0 ? 1.0 : 0.0;
      float fRole = marker * step(abs(aGroups.x - uFocus.x), 0.5) * uFocus.y * wSteps;
      float inWindow = step(abs(aGroups.y - uFocus.z), 0.5);
      float fWindow = inWindow * uFocus.w * wWindows;
      float others = uFocus.w * (1.0 - inWindow) * wWindows;
      float focus = max(fRole, fWindow);
      // Intro: start scattered across the screen, then assemble.
      p += vec3(sin(aRand * 191.0) * 11.0, cos(aRand * 137.0) * 6.5, sin(aRand * 77.0) * 6.0 - 2.0) * uIntro * uIntro;

      // The cursor pushes particles aside and towards the viewer.
      vec4 world = modelMatrix * vec4(p, 1.0);
      vec2 d = world.xy - uMouse.xy;
      float push = smoothstep(1.7, 0.0, length(d));
      world.xy += normalize(d + 1e-4) * push * 0.9;
      world.z += push * 0.8;
      vec4 mv = viewMatrix * world;
      float markerBoost = 1.0 + marker * wSteps * 0.7;
      gl_PointSize = uSize * (0.55 + aRand * 0.9) * uPR * (${CAMERA.distance.toFixed(1)} / -mv.z) * (1.0 + push) * markerBoost * (1.0 + focus * 1.3);
      gl_Position = projectionMatrix * mv;

      vColor = mix(mix(uViolet, uPink, smoothstep(-2.5, 2.5, p.y + aRand)), uGreen, step(0.88, aRand));
      vColor = mix(vColor, uGreen, marker * wSteps * 0.7);
      vColor = mix(vColor, vec3(1.0), max(push * 0.6, focus * 0.55));
      vAlpha = (0.5 + 0.5 * sin(uTime * 1.6 + aRand * 60.0)) * dim * (1.0 - others * 0.45) + focus * 0.8;
    }`;
}

export const fragmentShader = /* glsl */ `
  varying vec3 vColor; varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float a = smoothstep(1.0, 0.0, d) * (0.3 + vAlpha * 0.7);
    gl_FragColor = vec4(vColor * a, a);
  }`;
