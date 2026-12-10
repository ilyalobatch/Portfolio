import type { CSSProperties } from "react";
import { cssVars } from "@/lib/css";

// Props that opt an element into motion (styles/motion.css). Spread them onto the element:
//   <div {...anim("fade-up")}>          scroll entrance
//   <h1 {...intro("words", 300)}>       load sequence, 300 ms after the page appears

/** Scroll entrance types. "words" needs <SplitWords>; "tl" needs children with data-tl-part. */
export type AnimType = "fade-up" | "fade-down" | "from-left" | "from-right" | "zoom" | "pop" | "blur" | "words" | "tl";

/** Load-sequence types. */
export type IntroType = "fade-up" | "fade-down" | "zoom" | "blur" | "words";

/** A scroll entrance. `step`: ms between this element and the next one that enters with it (default 70). */
export function anim(type: AnimType, step?: number) {
  return step ? ({ "data-anim": type, "data-step": step } as const) : ({ "data-anim": type } as const);
}

/** Part of the load sequence, `delay` ms after first paint. Pass the element's own style to merge it. */
export function intro(type: IntroType, delay = 0, style?: CSSProperties) {
  return { "data-intro": type, style: cssVars({ "--delay": `${delay}ms` }, style) } as const;
}
