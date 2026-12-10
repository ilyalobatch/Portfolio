import type { ComponentType } from "react";
import { ParticleField } from "@/components/particles/ParticleField";
import { Contact } from "@/components/sections/contact/Contact";
import { Education } from "@/components/sections/education/Education";
import { Experience } from "@/components/sections/experience/Experience";
import { Hero } from "@/components/sections/hero/Hero";
import { Overview } from "@/components/sections/overview/Overview";
import { Projects } from "@/components/sections/projects/Projects";
import { Stack } from "@/components/sections/stack/Stack";
import { hero, projects, roles, sectionOrder, type SectionKey } from "@/content";
import { MAIN_ID } from "@/lib/anchors";
import { jsonLdScript, profileJsonLd } from "@/lib/seo";
import styles from "./page.module.css";

// Each chapter's component; the order comes from the content (sectionOrder).
const SECTIONS: Record<SectionKey, ComponentType> = {
  hero: Hero,
  about: Overview,
  stack: Stack,
  work: Experience,
  projects: Projects,
  education: Education,
  contact: Contact,
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(profileJsonLd()) }} />
      <ParticleField orbit={hero.orbit} roleCount={roles.length} projectCount={projects.length} />
      <main id={MAIN_ID} tabIndex={-1} className={styles.main}>
        {sectionOrder.map((key) => {
          const Section = SECTIONS[key];
          return <Section key={key} />;
        })}
      </main>
    </>
  );
}
