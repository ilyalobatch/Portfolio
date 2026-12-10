"use client";

import { useEffect, useRef, useState } from "react";
import type { SectionKey } from "@/content/types";
import { cssVars } from "@/lib/css";
import styles from "./Nav.module.css";

export interface NavLink {
  /** The chapter this link leads to (its data-chapter). */
  chapter: SectionKey;
  href: string;
  label: string;
}

/** The violet pill: under the link at `index` (-1: none, as on the hero), `x` and `width` in px within the list. */
interface Pill {
  index: number;
  x: number;
  width: number;
}

// The current chapter is the last one whose top has passed this line (a share of the viewport, from the top).
const ACTIVE_LINE = 0.45;

/** The chapter links. The current chapter's link is marked aria-current and sits on a sliding violet pill. */
export function NavLinks({ links }: { links: readonly NavLink[] }) {
  const listRef = useRef<HTMLUListElement>(null);
  const [pill, setPill] = useState<Pill>({ index: -1, x: 0, width: 0 });

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const chapters = [...document.querySelectorAll<HTMLElement>("[data-chapter]")];
    const anchors = [...list.querySelectorAll<HTMLAnchorElement>("a")];

    const update = () => {
      const line = innerHeight * ACTIVE_LINE;
      let current: string | undefined;
      for (const chapter of chapters) {
        if (chapter.getBoundingClientRect().top <= line) current = chapter.dataset.chapter;
      }
      const index = links.findIndex((link) => link.chapter === current);
      const anchor = anchors[index];
      // With no current link (the hero), the pill keeps its place and fades out.
      const place = anchor && { x: anchor.offsetLeft, width: anchor.offsetWidth };
      setPill((prev) => {
        const next = { ...prev, ...place, index };
        return next.index === prev.index && next.x === prev.x && next.width === prev.width ? prev : next;
      });
    };

    let frame = 0;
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
    // The links change width when the web font arrives.
    const resizes = new ResizeObserver(schedule);
    resizes.observe(list);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      resizes.disconnect();
    };
  }, [links]);

  return (
    <ul
      ref={listRef}
      className={styles.links}
      style={cssVars({ "--pill-x": `${pill.x}px`, "--pill-w": `${pill.width}px`, "--pill-o": pill.index < 0 ? 0 : 1 })}
    >
      {links.map((link, i) => (
        <li key={link.href}>
          <a className={styles.link} href={link.href} aria-current={i === pill.index ? "location" : undefined}>
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
