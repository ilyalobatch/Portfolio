import { intro } from "@/components/motion/anim";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { TechLogo } from "@/components/ui/tech/TechLogo";
import { hero } from "@/content";
import type { OrbitRing } from "@/content/types";
import { cn, cssVars } from "@/lib/css";
import { portraitImage } from "@/lib/images";
import { ORBIT_ATTRIBUTE, ORBIT_INNER_RATIO } from "./orbit";
import styles from "./HeroOrbit.module.css";

// The photo's rendered width at each breakpoint in HeroOrbit.module.css (the core minus its 4px ring on each side).
const PORTRAIT_SIZES = "(max-width: 760px) 120px, (max-width: 1000px) 172px, (max-width: 1200px) 140px, 172px";

// CSS animation directions: the ring turns one way, each logo turns back the other way to stay upright.
const SPIN = { clockwise: "normal", counterclockwise: "reverse" } as const;
const COUNTER_SPIN = { clockwise: "reverse", counterclockwise: "normal" } as const;

/**
 * The portrait with its green "available" dot, inside two rings of tool logos turning in opposite directions.
 * Decorative: the particle field finds it by ORBIT_ATTRIBUTE and draws its own rings on the same radii.
 */
export function HeroOrbit({ delay }: { delay: number }) {
  return (
    <div
      className={styles.orbit}
      aria-hidden="true"
      {...{ [ORBIT_ATTRIBUTE]: "" }}
      {...intro("zoom", delay, cssVars({ "--inner-ratio": ORBIT_INNER_RATIO }))}
    >
      <span className={styles.core}>
        <ResponsiveImage image={portraitImage()} alt="" sizes={PORTRAIT_SIZES} priority className={styles.photo} />
        <span className={styles.status} />
      </span>
      {hero.orbit.map((ring, i) => (
        <Ring key={i} ring={ring} inner={i > 0} />
      ))}
    </div>
  );
}

/** One ring: its logos evenly spaced around it. The first ring is the outer one; the next sits inside it. */
function Ring({ ring, inner }: { ring: OrbitRing; inner: boolean }) {
  const spin = cssVars({
    "--dur": `${ring.period}s`,
    "--dir": SPIN[ring.direction],
    "--counter-dir": COUNTER_SPIN[ring.direction],
  });
  return (
    <div className={cn(styles.ring, inner && styles.inner)} style={spin}>
      {ring.tools.map((tool, i) => (
        <div key={tool} className={styles.orb} style={cssVars({ "--a": `${(360 / ring.tools.length) * i}deg` })}>
          <span className={styles.badge} title={tool}>
            <TechLogo name={tool} size={24} />
          </span>
        </div>
      ))}
    </div>
  );
}
