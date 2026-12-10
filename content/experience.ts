import type { Milestone, Role } from "./types";

// Newest first, as the page shows them. The particle staircase numbers them the other way (oldest = first step).
export const roles: readonly Role[] = [
  {
    period: "2025 — Present",
    title: "Full-Stack Engineer",
    icon: "layers",
    org: "risex",
    context: "Enterprise workflow platform",
    points: [
      "Client apps in React and TypeScript, backend features in .NET",
      "MCP tools and AI-assisted data import",
      "E2E and API test automation",
    ],
    tags: ["React", "TypeScript", ".NET", "MCP"],
  },
  {
    period: "2025 — Dec 2026",
    title: "Senior Software Engineer · Part-time",
    icon: "globe",
    org: "artelligence",
    context: "AI consultancy",
    points: ["Next.js website with a headless CMS, media pipeline and SEO"],
    tags: ["Next.js", "Strapi", "Cloudinary"],
  },
  {
    period: "2024 — Present",
    title: "Freelance Full-Stack Developer",
    icon: "bag",
    clients: ["gtea", "avelia", "supramarine", "zwishes"],
    context: "E-commerce and web for clients",
    points: ["OpenCart and Shopify stores, marketplaces, WordPress redesigns and audits"],
    tags: ["Shopify", "OpenCart", "WordPress", "Stripe"],
  },
  {
    period: "Aug 2023 — 2025",
    title: "Frontend Developer",
    icon: "code",
    org: "risex",
    context: "Enterprise workflow platform",
    points: [
      "Core contributor to the shared React component SDK",
      "UI test automation with Selenide",
      "Learned C# on the job on the way to full-stack",
    ],
    tags: ["React", "TypeScript", "MUI", "Selenide"],
  },
  {
    period: "2022 — 2023",
    title: "Accounts Receivable Specialist",
    icon: "receipt",
    context: "Medical billing",
    points: ["Accounts receivable in medical billing, alongside a master's degree and a front-end course"],
    tags: [],
  },
  {
    period: "2020 — 2022",
    title: "Deck Cadet",
    icon: "anchor",
    context: "Container and heavy-lift vessels, worldwide voyages",
    points: ["Worldwide voyages on container and heavy-lift vessels with multinational crews"],
    tags: [],
  },
];

export const milestones: readonly Milestone[] = [
  {
    after: "Frontend Developer",
    year: "2023",
    title: "Switched to software",
    text: "A front-end course from February to July 2023, then the first developer role in August.",
  },
];

/** Labels on the experience timeline. */
export const experienceCopy = {
  /** The timeline's accessible name. */
  list: "Roles, newest first",
  /** The badge on roles that are still going. */
  now: "Now",
  /** The accessible name of a role's client logos. */
  clients: "Client projects",
};
