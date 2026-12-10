/* eslint-disable @next/next/no-img-element -- small static logos; the static export can't optimise images */
import { experienceCopy, projectById, type ProjectId } from "@/content";
import { hrefFor } from "@/lib/anchors";
import { projectLogoSrc } from "@/lib/images";
import styles from "./ClientChips.module.css";

/**
 * A role's client projects: each one's logo on a small white plate, linking to its card in Projects. Square marks also
 * show the name. No width/height on the logos: their sizes aren't in the content, and the plate's fixed height keeps
 * the row's height.
 */
export function ClientChips({ projects }: { projects: readonly ProjectId[] }) {
  return (
    <ul className={styles.clients} aria-label={experienceCopy.clients}>
      {projects.map((id) => {
        const project = projectById(id);
        return (
          <li key={id}>
            <a className={styles.client} href={hrefFor({ project: id })} title={project.name}>
              <img
                src={projectLogoSrc(project)}
                alt={project.mark ? "" : project.name}
                loading="lazy"
                decoding="async"
              />
              {project.mark && <span>{project.name}</span>}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
