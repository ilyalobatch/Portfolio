/* eslint-disable @next/next/no-img-element -- a small static logo; the static export can't optimise images */
import { anim } from "@/components/motion/anim";
import { Icon } from "@/components/ui/icon/Icon";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { projectCopy, type Project } from "@/content";
import { projectLogoSrc, screenshotImage } from "@/lib/images";
import styles from "./BrowserFrame.module.css";
import { fillIn } from "@/lib/text";

// The card's width: the page minus its gutters on phones and tablets; from 1101px, 62% of the content column
// (at most 62% of 1280 − 2 × 64 = 714px).
const SCREENSHOT_SIZES =
  "(max-width: 760px) calc(100vw - 48px), (max-width: 1100px) 91vw, (max-width: 1266px) 56vw, 714px";

interface BrowserFrameProps {
  project: Pick<Project, "id" | "name" | "host" | "logo" | "mark">;
}

/** The project's home page in a browser window, with the brand's logo on a white plate over its bottom edge. */
export function BrowserFrame({ project }: BrowserFrameProps) {
  return (
    <div className={styles.frame} {...anim("zoom")}>
      {/* Window chrome only: the screenshot's alt text and the visit link carry the address. */}
      <div className={styles.bar} aria-hidden="true">
        <span className={styles.lights} />
        <span className={styles.url}>
          <Icon name="lock" />
          {project.host}
        </span>
      </div>
      <div className={styles.shot}>
        <ResponsiveImage
          image={screenshotImage(project.id)}
          alt={fillIn(projectCopy.screenshotAlt, { host: project.host })}
          sizes={SCREENSHOT_SIZES}
          className={styles.image}
        />
      </div>
      {/* A wordmark is the name itself; a square mark is shown with the name beside it. The logo has no width/height:
          the files differ in shape and the content holds no sizes, and the plate is positioned out of the flow, so
          nothing else moves when it loads. */}
      <span className={styles.plate} {...anim("pop")}>
        <img src={projectLogoSrc(project)} alt={project.mark ? "" : project.name} loading="lazy" decoding="async" />
        {project.mark && <span>{project.name}</span>}
      </span>
    </div>
  );
}
