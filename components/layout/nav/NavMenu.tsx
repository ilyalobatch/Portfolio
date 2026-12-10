"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useActiveChapter } from "./useActiveChapter";
import type { NavLink } from "./NavLinks";
import styles from "./Nav.module.css";

interface NavMenuProps {
  links: readonly NavLink[];
  /** The button's labels, closed and open. */
  labels: { open: string; close: string };
}

/** Phones: the capsule's chapter links collapse into a Menu button that opens a panel under the capsule. */
export function NavMenu({ links, labels }: NavMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const active = useActiveChapter();

  // Closes on Escape (focus goes back to the button) and on a tap outside.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    addEventListener("keydown", onKey);
    addEventListener("pointerdown", onPointer);
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={styles.menu}>
      <button
        ref={buttonRef}
        type="button"
        className={styles.menuButton}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <span className={styles.bars} aria-hidden="true" data-open={open || undefined} />
        {open ? labels.close : labels.open}
      </button>
      <ul id={panelId} className={styles.panel} hidden={!open}>
        {links.map((link) => (
          <li key={link.href}>
            <a
              className={styles.panelLink}
              href={link.href}
              aria-current={link.chapter === active ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
