import { anim } from "@/components/motion/anim";
import { Chapter } from "@/components/ui/Chapter";
import { Panel } from "@/components/ui/Panel";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { about, portraitAlt, profile } from "@/content";
import { portraitImage } from "@/lib/images";
import { Principles } from "./Principles";
import { Services } from "./Services";
import styles from "./Overview.module.css";

/** Overview: who I am and how I work, then what I build. The panel sits on the right, beside the globe. */
export function Overview() {
  return (
    <Chapter section="about" layout="right">
      <Panel padded {...anim("from-right")}>
        <SectionHeading section="about" compact />
        <div className={styles.who} {...anim("fade-up")}>
          <ResponsiveImage image={portraitImage()} sizes="76px" alt={portraitAlt} className={styles.photo} />
          <div>
            <p className={styles.name}>{profile.name}</p>
            <p className={styles.meta}>{`${profile.role} · ${profile.location}`}</p>
          </div>
        </div>
        <div className={styles.story}>
          {about.map((paragraph) => (
            <p key={paragraph} {...anim("fade-up")}>
              {paragraph}
            </p>
          ))}
        </div>
      </Panel>
      <Principles />
      <Services />
    </Chapter>
  );
}
