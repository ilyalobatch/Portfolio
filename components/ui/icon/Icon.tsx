import { cn } from "@/lib/css";
import { ICONS, iconId, type IconName } from "./icons";
import styles from "./Icon.module.css";

interface IconProps {
  name: IconName;
  className?: string;
}

/** A line icon from the sprite. It takes the text colour and is 1em square: size it with font-size. */
export function Icon({ name, className }: IconProps) {
  return (
    <svg className={cn(styles.icon, className)} aria-hidden="true" focusable="false">
      <use href={`#${iconId(name)}`} />
    </svg>
  );
}

/** Every icon's shape, once per page. Rendered by the root layout. */
export function IconSprite() {
  return (
    <svg className={styles.sprite} aria-hidden="true" focusable="false">
      {(Object.keys(ICONS) as IconName[]).map((name) => (
        <symbol key={name} id={iconId(name)} viewBox="0 0 24 24">
          {ICONS[name]}
        </symbol>
      ))}
    </svg>
  );
}
