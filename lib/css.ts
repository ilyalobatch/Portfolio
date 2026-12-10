import type { CSSProperties } from "react";

/** Joins class names, skipping empty ones: cn(styles.card, active && styles.active). */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

/** CSS custom properties as a style object: style={cssVars({ "--i": 2 })}. */
export function cssVars(
  vars: Record<`--${string}`, string | number | undefined>,
  style?: CSSProperties,
): CSSProperties {
  return { ...style, ...vars } as CSSProperties;
}
