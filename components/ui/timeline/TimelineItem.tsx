/* eslint-disable @next/next/no-img-element -- small static logos; the static export can't optimise images */
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { anim } from "@/components/motion/anim";
import { Icon } from "@/components/ui/icon/Icon";
import type { IconName } from "@/components/ui/icon/icons";
import { Panel } from "@/components/ui/Panel";
import { cn, cssVars } from "@/lib/css";
import { isOngoing, splitPeriod } from "@/lib/period";
import styles from "./Timeline.module.css";

/** What sits on the rail: an icon on a violet disc, or a logo (a file path) on a seal of its colour (white by default). */
export type TimelineNode = { icon: IconName } | { logo: string; color?: string };

// Only a size hint for the logo's box: CSS draws it at 72% of the node.
const LOGO_PX = 30;

interface TimelineItemProps extends Omit<ComponentPropsWithoutRef<"li">, "title" | "children"> {
  /** "Sep 2022 — Dec 2023": the date column; an ongoing period ("… — Present") makes the node pulse. */
  period: string;
  node: TimelineNode;
  title: string;
  /** Shown after the title: a "Now" or qualification badge. */
  badge?: ReactNode;
  /**
   * Repeat the period under the title: shown on phones (the date column is hidden there) and read by screen readers
   * (the date column is hidden from them). Turn it off when the card shows the period itself.
   */
  periodLine?: boolean;
  /** The rest of the card, below the title. */
  children: ReactNode;
}

/** A row of the timeline: its date, its node on the rail and its card. The parts enter one after another. */
export function TimelineItem({
  period,
  node,
  title,
  badge,
  periodLine = true,
  className,
  children,
  ...rest
}: TimelineItemProps) {
  const { year, rest: range } = splitPeriod(period);
  return (
    <li className={cn(styles.item, isOngoing(period) && styles.ongoing, className)} {...anim("tl", 120)} {...rest}>
      <div className={styles.date} data-tl-part="date" aria-hidden="true">
        <b className={styles.year}>{year}</b>
        <span className={styles.range}>{range}</span>
      </div>
      <RailNode node={node} />
      <Panel soft className={styles.card} data-tl-part="card">
        <h3 className={styles.title}>
          {title}
          {badge && <> {badge}</>}
        </h3>
        {periodLine && <p className={styles.when}>{period}</p>}
        {children}
      </Panel>
    </li>
  );
}

function RailNode({ node }: { node: TimelineNode }) {
  if ("icon" in node) {
    return (
      <span className={styles.node} data-tl-part="node" aria-hidden="true">
        <Icon name={node.icon} />
      </span>
    );
  }
  return (
    <span
      className={cn(styles.node, styles.seal)}
      data-tl-part="node"
      aria-hidden="true"
      style={cssVars({ "--seal": node.color })}
    >
      <img src={node.logo} alt="" width={LOGO_PX} height={LOGO_PX} loading="lazy" decoding="async" />
    </span>
  );
}

/** A card's bullet points. */
export function TimelinePoints({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cn(styles.points, className)}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
