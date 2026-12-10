/**
 * The inner ring's radius as a share of the outer one: CSS sets --R2 to --R1 × this, and the particle field draws its
 * inner ring at the same ratio, so the particles stay on the logos' paths at every breakpoint.
 */
export const ORBIT_INNER_RATIO = 0.655;

/** Marks the orbit element; the particle field finds it by this attribute and reads its --R1 (outer radius). */
export const ORBIT_ATTRIBUTE = "data-orbit";
