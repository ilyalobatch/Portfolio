import { anim } from "@/components/motion/anim";
import { IconTile, toneAt } from "@/components/ui/IconTile";
import { Panel } from "@/components/ui/Panel";
import { principles } from "@/content";
import styles from "./Principles.module.css";

/** How I work: one small card per principle; they zoom in one after another. */
export function Principles() {
  return (
    <ul className={styles.grid}>
      {principles.map((principle, i) => (
        <Panel as="li" key={principle.title} soft className={styles.card} data-lift {...anim("zoom", 110)}>
          <IconTile icon={principle.icon} tone={toneAt(i)} className={styles.icon} />
          <h3 className={styles.title}>{principle.title}</h3>
          <p className={styles.text}>{principle.text}</p>
        </Panel>
      ))}
    </ul>
  );
}
