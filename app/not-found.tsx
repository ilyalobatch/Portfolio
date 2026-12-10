import type { Metadata } from "next";
import Link from "next/link";
import { ui } from "@/content";
import { MAIN_ID } from "@/lib/anchors";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: ui.notFound.heading,
  robots: { index: false },
};

export default function NotFound() {
  const copy = ui.notFound;
  return (
    <main id={MAIN_ID} tabIndex={-1} className={styles.page}>
      <div>
        <p className={styles.eyebrow}>{copy.eyebrow}</p>
        <h1 className={styles.heading}>{copy.heading}</h1>
        <p className={styles.text}>{copy.text}</p>
        <div className={styles.actions}>
          <Link href="/" className={styles.action}>
            {copy.action}
          </Link>
        </div>
      </div>
    </main>
  );
}
