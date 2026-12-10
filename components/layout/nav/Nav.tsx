import { intro } from "@/components/motion/anim";
import { profile, sectionOrder, sections, ui, type SectionMeta } from "@/content";
import { homeHrefFor } from "@/lib/anchors";
import { NavLinks, type NavLink } from "./NavLinks";
import { NavMenu } from "./NavMenu";
import styles from "./Nav.module.css";

// Every chapter with a nav label, in page order (the hero has none: the mark leads there).
const links: NavLink[] = sectionOrder.flatMap((key) => {
  const section: SectionMeta = sections[key];
  return section.navLabel ? [{ chapter: key, href: homeHrefFor({ section: key }), label: section.navLabel }] : [];
});

const initials = `${profile.firstName[0]}${profile.lastName[0]}`;

/** The floating capsule at the top: the monogram (back to the top), then a link per chapter. Phones get a Menu button instead of the links. */
export function Nav() {
  return (
    <nav className={styles.nav} aria-label={ui.navLabel} {...intro("fade-down", 0)}>
      <div className={styles.capsule}>
        <a className={styles.brand} href={homeHrefFor({ section: "hero" })}>
          <span className={styles.mark} aria-hidden="true">
            {initials}
          </span>
          <span className="sr-only">{`${profile.name}: ${ui.homeLabel}`}</span>
        </a>
        <NavLinks links={links} />
        <NavMenu links={links} labels={ui.menu} />
      </div>
    </nav>
  );
}
