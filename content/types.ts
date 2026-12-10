// Shapes of the site's content. Every text, link and list on the page is data typed here; components only lay it out.
import type { IconName } from "@/components/ui/icon/icons";
import type { ProjectId } from "./projects";
import type { TechName } from "./tech";

/** The page's chapters, in order. Each is a <section> with this id, and one particle shape. */
export type SectionKey = "hero" | "about" | "stack" | "work" | "projects" | "education" | "contact";

export interface SectionMeta {
  /** The element id, used for anchors (#about). */
  id: string;
  /** The chapter's name (also its accessible label). */
  title: string;
  /** The nav link text; sections without one are not in the nav. */
  navLabel?: string;
}

/** The small label, big heading and intro line at the top of a section. */
export interface SectionCopy {
  eyebrow: { icon: IconName; text: string };
  heading: string;
  lead?: string;
}

/** An in-page link target: a section, or a project's card. */
export type Anchor = { section: SectionKey } | { project: ProjectId };

export interface Link {
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  firstName: string;
  lastName: string;
  /** Other spellings people search for (domain, Telegram and email use "Ilya"). */
  alternateNames: readonly string[];
  role: string;
  location: string;
  city: string;
  countryCode: string;
  tagline: string;
  links: { email: string; linkedin: string; telegram: string };
}

/** A number in a stats row: a fixed value, or one counted from the content. */
export interface Stat {
  value: number | "projects" | "technologies";
  suffix?: string;
  label: string;
  icon: IconName;
}

export interface CallToAction {
  label: string;
  /** A section of this page, or an external URL. */
  to: Anchor | { url: string };
  icon: IconName;
  /** Where the icon sits: "start" (default) or "end". */
  iconAt?: "start" | "end";
  primary?: boolean;
}

export interface OrbitRing {
  tools: readonly TechName[];
  /** Seconds per turn. */
  period: number;
  direction: "clockwise" | "counterclockwise";
}

export interface Principle {
  title: string;
  icon: IconName;
  text: string;
}

export interface Service extends Principle {
  tech: readonly TechName[];
}

export interface TechLogo {
  /** File in public/logos ("react" → react.svg; a name with an extension is used as is). */
  file: string;
  /** Brand colour: the logo is drawn as a one-colour mask in it. */
  color: string;
  /** Show the file in its own colours instead of as a mask. */
  fullColor?: boolean;
}

export interface StackGroup {
  name: string;
  icon: IconName;
  items: readonly TechName[];
}

export interface Role {
  /** "2025 — Present", "Aug 2023 — 2025". */
  period: string;
  title: string;
  icon: IconName;
  /** The company's project: its logo goes on the node and its name links to its card. */
  org?: ProjectId;
  /** Client projects, shown as logo chips. */
  clients?: readonly ProjectId[];
  context: string;
  points: readonly string[];
  tags: readonly TechName[];
}

/** A turning point drawn on the experience timeline, right after the role titled `after`. */
export interface Milestone {
  after: string;
  year: string;
  title: string;
  text: string;
}

export type Qualification = "certificate" | "master" | "bachelor";

export interface Education {
  period: string;
  title: string;
  qualification: Qualification;
  school: string;
  url: string;
  city?: string;
  /** File in public/education. */
  logo: string;
  /** The crest's background colour. */
  color: string;
  points: readonly string[];
  topics: readonly string[];
  related?: { label: string; items: readonly { text: string; to: Anchor }[] };
}

export interface Project {
  id: string;
  name: string;
  icon: IconName;
  url: string;
  host: string;
  /** File in public/projects/logos. */
  logo: string;
  /** A square mark rather than a wordmark: the plate shows the name next to it. */
  mark?: boolean;
  kind: string;
  role?: string;
  period?: string;
  overview: string;
  built: readonly string[];
  tech: readonly TechName[];
}

export interface ContactChannel {
  kind: "email" | "linkedin" | "telegram";
  label: string;
  icon: IconName;
  /** The pill's text: "Copy" for email, "Open" for links. */
  action: string;
}
