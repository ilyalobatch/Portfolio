/* eslint-disable @next/next/no-img-element -- small static logos; the static export can't optimise images */
import { anim, type AnimType } from "@/components/motion/anim";
import { tech, type TechName } from "@/content/tech";
import { cn, cssVars } from "@/lib/css";
import styles from "./TechLogo.module.css";

export const techLogoSrc = (name: TechName) => {
  const { file } = tech[name];
  return `/logos/${file.includes(".") ? file : `${file}.svg`}`;
};

interface TechLogoProps {
  name: TechName;
  /** Square size in px. */
  size?: number;
  /** Draw in this colour instead of the brand colour (ignored for full-colour logos). */
  color?: string;
  className?: string;
}

/** A tool's logo: a one-colour mask in its brand colour, or the file itself for full-colour logos. Decorative. */
export function TechLogo({ name, size = 22, color, className }: TechLogoProps) {
  const logo: { color: string; fullColor?: boolean } = tech[name];
  if (logo.fullColor) {
    return (
      <img
        className={cn(styles.logo, styles.image, className)}
        src={techLogoSrc(name)}
        alt=""
        width={size}
        height={size}
        loading="lazy"
        decoding="async"
      />
    );
  }
  return (
    <span
      className={cn(styles.logo, className)}
      aria-hidden="true"
      style={cssVars({
        "--size": `${size}px`,
        "--mask": `url(${techLogoSrc(name)})`,
        "--logo-color": color ?? logo.color,
      })}
    />
  );
}

/** A row of logos, each with the tool's name as its tooltip. */
export function LogoRow({
  names,
  size = 22,
  animate,
  className,
}: {
  names: readonly TechName[];
  size?: number;
  /** Give each logo a scroll entrance, one after another (`step` ms apart). None by default. */
  animate?: { type: AnimType; step?: number };
  className?: string;
}) {
  const motion = animate ? anim(animate.type, animate.step) : undefined;
  return (
    <ul className={cn(styles.row, className)} aria-label={names.join(", ")}>
      {names.map((name) => (
        <li key={name} title={name} {...motion}>
          <TechLogo name={name} size={size} />
        </li>
      ))}
    </ul>
  );
}
