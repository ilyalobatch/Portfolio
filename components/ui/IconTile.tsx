import { cn } from "@/lib/css";
import { Icon } from "./icon/Icon";
import type { IconName } from "./icon/icons";
import styles from "./IconTile.module.css";

interface IconTileProps {
  icon: IconName;
  tone?: "violet" | "green";
  size?: "md" | "sm";
  className?: string;
}

/** An icon on a glossy gradient tile (cards and stats). It tilts when its card is hovered (`.lift` hosts). */
export function IconTile({ icon, tone = "violet", size = "md", className }: IconTileProps) {
  return (
    <span className={cn(styles.tile, styles[tone], styles[size], className)}>
      <Icon name={icon} />
    </span>
  );
}

/** Alternates violet and green down a list, as the cards do. */
export const toneAt = (index: number): IconTileProps["tone"] => (index % 2 ? "green" : "violet");
