import { Chapter } from "@/components/ui/Chapter";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/content";
import { cn } from "@/lib/css";
import { ProjectCard } from "./ProjectCard";
import styles from "./Projects.module.css";

/** Live products and sites, one browser window each. The particle block beside them has one shape per project. */
export function Projects() {
  return (
    <Chapter section="projects" layout="free">
      <SectionHeading section="projects" className={styles.narrow} />
      <div className={cn(styles.list, styles.narrow)}>
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </Chapter>
  );
}
