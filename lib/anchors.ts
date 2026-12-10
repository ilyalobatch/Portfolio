import type { ProjectId } from "@/content/projects";
import { sections } from "@/content/site";
import type { Anchor, SectionKey } from "@/content/types";

/** The page's <main>, the skip link's target. */
export const MAIN_ID = "main";

/** The id of a project's card, so other sections can link to it. */
export const projectElementId = (id: ProjectId) => `p-${id}`;

/** The id of a section's heading (the section is labelled by it). */
export const headingId = (key: SectionKey) => `${sections[key].id}-title`;

/** "#about", "#p-risex". */
export function hrefFor(anchor: Anchor): string {
  return "section" in anchor ? `#${sections[anchor.section].id}` : `#${projectElementId(anchor.project)}`;
}

/** The same target from any page ("/#about"), for links in the shared chrome (the nav also shows on the 404 page). */
export const homeHrefFor = (anchor: Anchor) => `/${hrefFor(anchor)}`;
