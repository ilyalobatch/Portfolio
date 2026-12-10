import { anim } from "@/components/motion/anim";
import { tech, type TechName } from "@/content/tech";
import { cn, cssVars } from "@/lib/css";
import { TechLogo } from "./TechLogo";
import styles from "./TechChips.module.css";

interface TechChipsProps {
  names: readonly TechName[];
  /** Logo size in px. */
  size?: number;
  /** Pop each chip in as the list scrolls into view. */
  animated?: boolean;
  className?: string;
}

/** Tools as chips: logo and name. The logo and border take the brand colour on hover. */
export function TechChips({ names, size = 20, animated = true, className }: TechChipsProps) {
  return (
    <ul className={cn(styles.chips, className)}>
      {names.map((name) => (
        <li
          key={name}
          className={styles.chip}
          style={cssVars({ "--brand": tech[name].color })}
          {...(animated ? anim("pop", 24) : {})}
        >
          <TechLogo name={name} size={size} className={styles.logo} />
          <span>{name}</span>
        </li>
      ))}
    </ul>
  );
}
