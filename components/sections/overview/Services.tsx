import { anim } from "@/components/motion/anim";
import { IconTile, toneAt } from "@/components/ui/IconTile";
import { Panel } from "@/components/ui/Panel";
import { LogoRow } from "@/components/ui/tech/TechLogo";
import { services } from "@/content";
import styles from "./Services.module.css";

/** What I build: one card per kind of work, with the tools it uses (their logos pop in one by one). */
export function Services() {
  return (
    <ul className={styles.grid}>
      {services.map((service, i) => (
        <Panel as="li" key={service.title} soft className={styles.card} data-lift {...anim("fade-up", 110)}>
          <div className={styles.head}>
            <IconTile icon={service.icon} tone={toneAt(i)} />
            <h3 className={styles.title}>{service.title}</h3>
          </div>
          <p className={styles.text}>{service.text}</p>
          <LogoRow names={service.tech} size={22} animate={{ type: "pop", step: 45 }} className={styles.logos} />
        </Panel>
      ))}
    </ul>
  );
}
