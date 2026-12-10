import { intro } from "@/components/motion/anim";
import { hero } from "@/content";
import { statValue } from "@/lib/stats";
import styles from "./HeroStats.module.css";

/** The numbers under the buttons, counted from the content; they count up as they fade in. */
export function HeroStats({ delay }: { delay: number }) {
  return (
    <ul className={styles.stats} {...intro("fade-up", delay)}>
      {hero.stats.map((stat) => {
        const value = statValue(stat);
        const suffix = stat.suffix ?? "";
        return (
          <li key={stat.label} className={styles.stat}>
            <strong className={styles.value} data-count={value} data-suffix={suffix}>
              {`${value.toLocaleString("en-US")}${suffix}`}
            </strong>{" "}
            <span className={styles.label}>{stat.label}</span>
          </li>
        );
      })}
    </ul>
  );
}
