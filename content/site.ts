import { theme } from "@/lib/theme";
import type { SectionCopy, SectionKey, SectionMeta } from "./types";

// Site-wide settings. Set NEXT_PUBLIC_SITE_URL when the site moves to its own domain.
export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://illia-lobach.netlify.app").replace(/\/$/, ""),
  title: "Illia Lobach — Full-Stack Engineer",
  description:
    "Full-stack engineer: React, Next.js and TypeScript, .NET and Node.js, AI agents, MCP and integrations, e-commerce.",
  headline: "React, Next.js & TypeScript · .NET & Node.js · AI agents, MCP & integrations · E-commerce",
  keywords: [
    "Full-Stack Engineer",
    "React",
    "Next.js",
    "TypeScript",
    ".NET",
    "Node.js",
    "MCP",
    "AI agents",
    "E-commerce",
    "Shopify",
    "Odesa",
    "Remote",
  ],
  /** Page background and browser UI colour. */
  themeColor: theme.ink,
};

// The page's chapters in order. Each renders as a <section> with this id and gets its own particle shape.
export const sections = {
  hero: { id: "hero", title: "Hello" },
  about: { id: "about", title: "Overview", navLabel: "About" },
  stack: { id: "stack", title: "Stack", navLabel: "Stack" },
  work: { id: "work", title: "Experience", navLabel: "Experience" },
  projects: { id: "projects", title: "Projects", navLabel: "Projects" },
  education: { id: "education", title: "Education", navLabel: "Education" },
  contact: { id: "contact", title: "Contact", navLabel: "Contact" },
} as const satisfies Record<SectionKey, SectionMeta>;

export const sectionOrder: readonly SectionKey[] = [
  "hero",
  "about",
  "stack",
  "work",
  "projects",
  "education",
  "contact",
];

export const sectionCopy = {
  about: { eyebrow: { icon: "user", text: "Introduction" }, heading: "Overview." },
  stack: { eyebrow: { icon: "layers", text: "What I build with" }, heading: "Tech stack." },
  work: {
    eyebrow: { icon: "briefcase", text: "What I have done so far" },
    heading: "Work experience.",
    lead: "From the deck of a container ship to full-stack. Each glowing marker beside the list is a role; hover one to light it up.",
  },
  projects: {
    eyebrow: { icon: "folder", text: "My work" },
    heading: "Projects.",
    lead: "Products and websites I've worked on: what each one is, what I did and where to see it. Each shape in the block is one project; hover a project to light it.",
  },
  education: {
    eyebrow: { icon: "graduation", text: "Where did I learn" },
    heading: "Education.",
    lead: "Two degrees from Odesa's maritime universities, then a front-end course that started my move into software.",
  },
  contact: {
    eyebrow: { icon: "mail", text: "Get in touch" },
    heading: "Contact.",
    lead: "Open to full-stack roles and freelance projects: product builds, e-commerce, integrations and AI tooling.",
  },
} as const satisfies Record<Exclude<SectionKey, "hero">, SectionCopy>;

export const ui = {
  skipLink: "Skip to content",
  /** The nav's landmark name ("Sections navigation"). */
  navLabel: "Sections",
  /** The phone menu button, closed and open. */
  menu: { open: "Menu", close: "Close" },
  homeLabel: "Back to the top",
  newTab: "opens in a new tab",
  footer: "Built with Next.js and three.js",
  notFound: {
    eyebrow: "404",
    heading: "This page doesn't exist",
    text: "The link may be old, or the address has a typo.",
    action: "Back to the homepage",
  },
  error: {
    eyebrow: "Error",
    heading: "Something went wrong",
    text: "The page hit an unexpected problem. Trying again usually fixes it.",
    retry: "Try again",
    home: "Back to the homepage",
  },
};
