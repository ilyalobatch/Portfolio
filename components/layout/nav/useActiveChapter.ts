"use client";

import { useEffect, useState } from "react";
import type { SectionKey } from "@/content/types";

// The current chapter is the last one whose top has passed this line (a share of the viewport, from the top).
const ACTIVE_LINE = 0.45;

/** The chapter being read, found from the scroll position (undefined before the first one is measured). */
export function useActiveChapter(): SectionKey | undefined {
  const [active, setActive] = useState<SectionKey>();

  useEffect(() => {
    const chapters = [...document.querySelectorAll<HTMLElement>("[data-chapter]")];
    let frame = 0;

    const update = () => {
      const line = innerHeight * ACTIVE_LINE;
      let current: string | undefined;
      for (const chapter of chapters) {
        if (chapter.getBoundingClientRect().top <= line) current = chapter.dataset.chapter;
      }
      setActive(current as SectionKey | undefined);
    };
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };

    schedule();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
    };
  }, []);

  return active;
}
