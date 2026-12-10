import type { ReactNode } from "react";
import { sections } from "@/content/site";
import type { SectionKey } from "@/content/types";
import { headingId } from "@/lib/anchors";
import { cn } from "@/lib/css";
import styles from "./Chapter.module.css";

interface ChapterProps {
  section: SectionKey;
  /**
   * "left" / "right": one narrow column on that side, leaving the other side to the particle shape.
   * "free": the section lays out its own content.
   */
  layout?: "left" | "right" | "free";
  /** The column's width: "wide" leaves room for a timeline's date column. */
  width?: "narrow" | "wide";
  /**
   * On phones, an empty stage at the top where the particle field draws this chapter's shape (default on; the hero
   * draws its rings on its own orbit instead).
   */
  stage?: boolean;
  className?: string;
  children: ReactNode;
}

/**
 * One chapter of the page: a full-height <section> labelled by its heading. data-chapter tells the particle field
 * which shape to show while this section is on screen; on phones that shape sits in the stage at the top.
 */
export function Chapter({
  section,
  layout = "left",
  width = "narrow",
  stage = true,
  className,
  children,
}: ChapterProps) {
  return (
    <section
      id={sections[section].id}
      data-chapter={section}
      aria-labelledby={headingId(section)}
      className={cn(styles.chapter, className)}
    >
      {stage && <div className={styles.stage} data-particle-stage="" aria-hidden="true" />}
      {layout === "free" ? (
        children
      ) : (
        <div className={cn(styles.column, styles[layout], styles[width])}>{children}</div>
      )}
    </section>
  );
}
