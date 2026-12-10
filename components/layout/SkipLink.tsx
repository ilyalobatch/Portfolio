import { ui } from "@/content";
import { MAIN_ID } from "@/lib/anchors";
import styles from "./SkipLink.module.css";

/** The first stop for keyboard users: jumps past the nav to the page's <main>. Shown only on focus. */
export function SkipLink() {
  return (
    <a href={`#${MAIN_ID}`} className={styles.skip}>
      {ui.skipLink}
    </a>
  );
}
