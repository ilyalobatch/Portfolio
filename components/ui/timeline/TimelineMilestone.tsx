import { anim } from "@/components/motion/anim";
import styles from "./Timeline.module.css";

interface TimelineMilestoneProps {
  year: string;
  title: string;
  text: string;
}

/** A turning point between two rows: a diamond on the rail and a short note. */
export function TimelineMilestone({ year, title, text }: TimelineMilestoneProps) {
  return (
    <li className={styles.milestone} {...anim("fade-up")}>
      <div className={styles.date} aria-hidden="true">
        <b className={styles.year}>{year}</b>
      </div>
      <span className={styles.dot} aria-hidden="true" />
      <p className={styles.note}>
        <b className={styles.noteTitle}>{title}</b> <span className={styles.when}>{year}</span> {text}
      </p>
    </li>
  );
}
