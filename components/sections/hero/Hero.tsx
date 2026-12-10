import { intro } from "@/components/motion/anim";
import { SplitWords, wordCount } from "@/components/motion/SplitWords";
import { ActionLink } from "@/components/ui/Button";
import { Chapter } from "@/components/ui/Chapter";
import { hero, profile } from "@/content";
import { headingId } from "@/lib/anchors";
import { HeroOrbit } from "./HeroOrbit";
import { HeroStats } from "./HeroStats";
import styles from "./Hero.module.css";

// The load sequence, in ms after first paint: the heading's words, the role, the tagline, the buttons one by one,
// the numbers; the orbit zooms in meanwhile. Pure CSS, so the text (the LCP) never waits for JavaScript.
const SEQUENCE = { words: 300, role: 640, tagline: 760, actions: 860, actionStep: 90, stats: 1060, orbit: 450 };

/** The opening chapter: who I am and what I do on the left; the portrait inside two rings of tool logos on the right. */
export function Hero() {
  return (
    <Chapter section="hero" layout="free" stage={false} className={styles.hero}>
      <div className={styles.main}>
        <h1 id={headingId("hero")} className={styles.heading} {...intro("words", SEQUENCE.words)}>
          <SplitWords text={hero.greeting} />{" "}
          <span className={styles.name}>
            <SplitWords text={profile.firstName} from={wordCount(hero.greeting)} />
          </span>
          {/* The visible greeting stays short; the heading still carries the full name. */}
          <span className="sr-only"> {profile.lastName}.</span>{" "}
          <span className={styles.role} {...intro("blur", SEQUENCE.role)}>
            {profile.role}
          </span>
        </h1>
        <p className={styles.tagline} {...intro("fade-up", SEQUENCE.tagline)}>
          {profile.tagline}
        </p>
        <ul className={styles.actions}>
          {hero.actions.map((action, i) => (
            <li key={action.label} {...intro("fade-up", SEQUENCE.actions + i * SEQUENCE.actionStep)}>
              <ActionLink action={action} />
            </li>
          ))}
        </ul>
        <HeroStats delay={SEQUENCE.stats} />
      </div>
      <HeroOrbit delay={SEQUENCE.orbit} />
    </Chapter>
  );
}
