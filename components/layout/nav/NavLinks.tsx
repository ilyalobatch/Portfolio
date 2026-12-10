"use client";

import { useEffect, useRef, useState } from "react";
import type { SectionKey } from "@/content/types";
import { cssVars } from "@/lib/css";
import { useActiveChapter } from "./useActiveChapter";
import styles from "./Nav.module.css";

export interface NavLink {
  /** The chapter this link leads to (its data-chapter). */
  chapter: SectionKey;
  href: string;
  label: string;
}

/** The violet pill's place under a link, in px within the list. */
interface PillPlace {
  x: number;
  width: number;
}

/** The chapter links. The current chapter's link is marked aria-current and sits on a sliding violet pill. */
export function NavLinks({ links }: { links: readonly NavLink[] }) {
  const listRef = useRef<HTMLUListElement>(null);
  const active = useActiveChapter();
  const index = links.findIndex((link) => link.chapter === active);
  const [place, setPlace] = useState<PillPlace>({ x: 0, width: 0 });

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const anchor = list.querySelectorAll<HTMLAnchorElement>("a")[index];

    const measure = () => {
      // With no current link (the hero), the pill keeps its place and fades out.
      if (!anchor) return;
      setPlace((prev) =>
        prev.x === anchor.offsetLeft && prev.width === anchor.offsetWidth
          ? prev
          : { x: anchor.offsetLeft, width: anchor.offsetWidth },
      );
    };

    measure();
    // The links change width when the web font arrives.
    const resizes = new ResizeObserver(measure);
    resizes.observe(list);
    return () => resizes.disconnect();
  }, [index, links]);

  return (
    <ul
      ref={listRef}
      className={styles.links}
      style={cssVars({ "--pill-x": `${place.x}px`, "--pill-w": `${place.width}px`, "--pill-o": index < 0 ? 0 : 1 })}
    >
      {links.map((link, i) => (
        <li key={link.href}>
          <a className={styles.link} href={link.href} aria-current={i === index ? "location" : undefined}>
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
