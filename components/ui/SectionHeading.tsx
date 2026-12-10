import { anim } from "@/components/motion/anim";
import { SplitWords } from "@/components/motion/SplitWords";
import { sectionCopy } from "@/content/site";
import type { SectionKey } from "@/content/types";
import { headingId } from "@/lib/anchors";
import { cn } from "@/lib/css";
import { Icon } from "./icon/Icon";
import styles from "./SectionHeading.module.css";

interface SectionHeadingProps {
  section: Exclude<SectionKey, "hero">;
  /** Smaller intro text, for headings inside a panel. */
  compact?: boolean;
  className?: string;
}

/** A section's eyebrow, heading (its words rise in) and intro line, from the content. */
export function SectionHeading({ section, compact, className }: SectionHeadingProps) {
  const copy = sectionCopy[section];
  const lead = "lead" in copy ? copy.lead : undefined;
  return (
    <header className={className}>
      <p className={styles.eyebrow} {...anim("fade-up")}>
        <Icon name={copy.eyebrow.icon} />
        {copy.eyebrow.text}
      </p>
      <h2 id={headingId(section)} className={styles.heading} {...anim("words")}>
        <SplitWords text={copy.heading} />
      </h2>
      {lead && (
        <p className={cn(styles.lead, compact && styles.compact)} {...anim("fade-up")}>
          {lead}
        </p>
      )}
    </header>
  );
}
