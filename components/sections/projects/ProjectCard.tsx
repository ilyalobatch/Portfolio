import { anim } from "@/components/motion/anim";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icon/Icon";
import { Panel } from "@/components/ui/Panel";
import { TechChips } from "@/components/ui/tech/TechChips";
import { projectCopy, type Project, type ProjectId } from "@/content";
import { projectElementId } from "@/lib/anchors";
import { BrowserFrame } from "./BrowserFrame";
import styles from "./ProjectCard.module.css";
import { fillIn } from "@/lib/text";

interface ProjectCardProps {
  project: Project & { id: ProjectId };
  /** Its place in the list: the particle field lights shape `index` while the card is hovered. */
  index: number;
}

// The body's rows rise in one after another, close together.
const rowEntrance = anim("fade-up", 55);

/** One project: its home page in a browser window, then what it is, what I did, the stack and a link to it. */
export function ProjectCard({ project, index }: ProjectCardProps) {
  const kind = [project.kind, project.period].filter(Boolean).join(" · ");
  return (
    <Panel as="article" id={projectElementId(project.id)} data-particle-project={index} className={styles.card}>
      <BrowserFrame project={project} />
      <div className={styles.body}>
        <div className={styles.top} {...rowEntrance}>
          <p className={styles.kind}>
            <Icon name={project.icon} />
            {kind}
          </p>
          <span className={styles.status}>
            <span className={styles.dot} aria-hidden="true" />
            {projectCopy.status}
          </span>
        </div>
        <h3 className={styles.name} {...rowEntrance}>
          {project.name}
        </h3>
        {project.role && (
          <p className={styles.role} {...rowEntrance}>
            <Icon name={projectCopy.roleIcon} />
            {project.role}
          </p>
        )}
        <p className={styles.overview} {...rowEntrance}>
          {project.overview}
        </p>
        <div className={styles.columns} {...rowEntrance}>
          <div>
            <h4 className={styles.label}>
              <Icon name={projectCopy.built.icon} />
              {projectCopy.built.label}
            </h4>
            <ul className={styles.built}>
              {project.built.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className={styles.label}>
              <Icon name={projectCopy.stack.icon} />
              {projectCopy.stack.label}
            </h4>
            <TechChips names={project.tech} size={18} className={styles.chips} />
          </div>
        </div>
        <div className={styles.links} {...rowEntrance}>
          <ButtonLink href={project.url} primary external>
            {fillIn(projectCopy.visit, { host: project.host })}
          </ButtonLink>
        </div>
      </div>
    </Panel>
  );
}
