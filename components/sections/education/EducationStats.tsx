import { anim } from "@/components/motion/anim";
import { IconTile, toneAt } from "@/components/ui/IconTile";
import { Panel } from "@/components/ui/Panel";
import { educationStats } from "@/lib/stats";
import styles from "./EducationStats.module.css";

/** Degrees, certificates and years of study, counted from the content; the numbers count up as the row enters. */
export function EducationStats() {
  return (
    <ul className={styles.stats}>
      {educationStats().map((stat, i) => (
        <Panel as="li" soft key={stat.label} className={styles.stat} {...anim("zoom", 90)}>
          <IconTile icon={stat.icon} tone={toneAt(i)} className={styles.icon} />
          <p>
            <b className={styles.value} data-count={stat.value} data-suffix={stat.suffix}>
              {stat.value}
              {stat.suffix}
            </b>{" "}
            <span className={styles.label}>{stat.label}</span>
          </p>
        </Panel>
      ))}
    </ul>
  );
}
