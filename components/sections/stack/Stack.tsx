import { anim } from "@/components/motion/anim";
import { Chapter } from "@/components/ui/Chapter";
import { Icon } from "@/components/ui/icon/Icon";
import { Panel } from "@/components/ui/Panel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechChips } from "@/components/ui/tech/TechChips";
import { stackGroups } from "@/content";
import styles from "./Stack.module.css";

/** The tools I use, grouped by layer. The panel sits on the left, beside the stacked layers. */
export function Stack() {
  return (
    <Chapter section="stack" layout="left">
      <Panel padded {...anim("from-left")}>
        <SectionHeading section="stack" compact />
        <div className={styles.groups}>
          {stackGroups.map((group) => (
            <div key={group.name} {...anim("fade-up")}>
              <h3 className={styles.title}>
                <Icon name={group.icon} className={styles.icon} />
                {group.name}
              </h3>
              <TechChips names={group.items} size={20} />
            </div>
          ))}
        </div>
      </Panel>
    </Chapter>
  );
}
