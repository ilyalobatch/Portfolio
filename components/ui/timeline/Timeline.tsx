import type { ReactNode } from "react";
import { cn } from "@/lib/css";
import styles from "./Timeline.module.css";

interface TimelineProps {
  /** The list's accessible name ("Roles, newest first"). */
  label: string;
  className?: string;
  /** <TimelineItem> and <TimelineMilestone> rows. */
  children: ReactNode;
}

/**
 * A vertical timeline: a date column, a rail with a node per row, and a card. The rail fills as the list scrolls past
 * a line 62% down the screen and lights each node it reaches (CSS scroll-driven animations, no JavaScript).
 */
export function Timeline({ label, className, children }: TimelineProps) {
  return (
    <ol className={cn(styles.timeline, className)} aria-label={label}>
      {children}
    </ol>
  );
}
