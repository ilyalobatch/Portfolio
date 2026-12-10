// Scroll → shape. A chapter holds its shape while it fills the screen, however long it is, and the field morphs into
// the next shape in the gap between chapters.
import { HOLD } from "./constants";

export interface ChapterScroll {
  /** The shape to show at this scroll position: a chapter index, fractional while morphing to the next one. */
  progress(scrollY: number, viewportHeight: number): number;
  /** Re-measures the chapters (they're also re-measured whenever one changes size). */
  measure(): void;
  dispose(): void;
}

/** An element's top relative to the document, ignoring transforms (entrance animations don't move the chapters). */
function documentTop(el: HTMLElement): number {
  let top = 0;
  for (let node: HTMLElement | null = el; node; node = node.offsetParent as HTMLElement | null) top += node.offsetTop;
  return top;
}

const clamp01 = (x: number) => Math.min(Math.max(x, 0), 1);

export function createChapterScroll(chapters: readonly HTMLElement[]): ChapterScroll {
  const count = chapters.length;
  // Measured outside the frame loop, so a frame reads no layout.
  const tops = new Float64Array(count);
  const heights = new Float64Array(count);

  const measure = () => {
    chapters.forEach((el, i) => {
      tops[i] = documentTop(el);
      heights[i] = el.offsetHeight;
    });
  };
  // A chapter growing (images, fonts, a resize) moves every chapter after it, so any change re-measures them all.
  const observer = new ResizeObserver(measure);
  chapters.forEach((el) => observer.observe(el));
  measure();

  /** The scroll position at which chapter i stops holding its shape. */
  const holdEnd = (i: number, vh: number) => tops[i] + heights[i] - vh * HOLD.end;

  return {
    progress(y, vh) {
      for (let i = 0; i < count; i++) {
        const holdStart = i === 0 ? -Infinity : tops[i] - vh * HOLD.start;
        if (y < holdStart) {
          const prevEnd = holdEnd(i - 1, vh);
          return i - 1 + clamp01((y - prevEnd) / Math.max(holdStart - prevEnd, 1));
        }
        if (y <= Math.max(holdEnd(i, vh), holdStart)) return i;
      }
      return count - 1;
    },
    measure,
    dispose: () => observer.disconnect(),
  };
}
