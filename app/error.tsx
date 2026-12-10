"use client";

import Link from "next/link";
import { ui } from "@/content/site";
import { MAIN_ID } from "@/lib/anchors";
import styles from "./not-found.module.css";

/** Shown instead of a blank page if rendering throws in the browser. Reuses the 404 page's look. */
export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  const copy = ui.error;
  return (
    <main id={MAIN_ID} tabIndex={-1} className={styles.page}>
      <div>
        <p className={styles.eyebrow}>{copy.eyebrow}</p>
        <h1 className={styles.heading}>{copy.heading}</h1>
        <p className={styles.text}>{copy.text}</p>
        <div className={styles.actions}>
          <button type="button" className={styles.action} onClick={() => retry()}>
            {copy.retry}
          </button>
          <Link href="/" className={styles.secondary}>
            {copy.home}
          </Link>
        </div>
      </div>
    </main>
  );
}
