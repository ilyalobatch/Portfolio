import { anim } from "@/components/motion/anim";
import { profile } from "@/content";
import styles from "./Footer.module.css";

/** The closing line under the last chapter. The year is the build's: the site is a static export. */
export function Footer() {
  return (
    <footer className={styles.footer} {...anim("fade-up")}>
      <p>
        © {new Date().getFullYear()} {profile.name}
      </p>
    </footer>
  );
}
