import styles from "./ScrollProgress.module.css";

/** A thin green → pink bar across the top that fills as the page scrolls. Pure CSS (a scroll-driven animation). */
export function ScrollProgress() {
  return <div className={styles.bar} aria-hidden="true" />;
}
