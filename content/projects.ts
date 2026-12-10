import type { Project } from "./types";

// Only real, public projects: what the product is, my role, what a visitor can see that I built, and the stack.
// No internal apps, customers, architecture, infrastructure or unreleased details.
// Screenshots: assets/projects/<id>.webp (home pages captured from the live sites), turned into responsive files by
// `npm run images`. Logos (public/projects/logos) come from each project's own repo; Zwishes' wordmark is cut from
// its site. Avelia Home links to its domain ahead of its release (the owner's call).
export const projects = [
  {
    id: "risex",
    name: "Rise-X",
    icon: "workflow",
    url: "https://rise-x.io",
    host: "rise-x.io",
    logo: "risex.svg",
    mark: true,
    kind: "Enterprise workflow platform · full-time",
    role: "Frontend Developer → Full-Stack Engineer",
    period: "Aug 2023 — Present",
    overview:
      "A no-code platform for multi-party workflows: companies build their processes once and run them with their teams, suppliers, customers and partners in one place.",
    built: [
      "The shared React component library the platform's apps are built with",
      "Front-end and .NET back-end features across the product",
      "AI tooling that lets assistants and agents work with the platform",
      "UI and API test automation",
    ],
    tech: ["React", "TypeScript", ".NET", "C#", "MCP"],
  },
  {
    id: "gtea",
    name: "Gtea",
    icon: "leaf",
    url: "https://gtea.com.ua",
    host: "gtea.com.ua",
    logo: "gtea.webp",
    kind: "Online tea store · freelance",
    role: "Sole developer",
    period: "Sep — Dec 2026",
    overview:
      "An online shop for whole-leaf tea from Taiwanese farms, delivering across Ukraine, in Ukrainian, Russian and English. I took the shop over and rebuilt it on an up-to-date stack.",
    built: [
      "A one-page checkout with delivery and payment in one step",
      "Live delivery prices from the national carrier, card payments and instalment plans",
      "Three languages with clean, language-prefixed URLs",
      "SEO: structured data, canonical and hreflang tags, a sitemap",
      "Ongoing support and updates",
    ],
    tech: ["PHP", "OpenCart", "MySQL", "JavaScript", "Docker"],
  },
  {
    id: "avelia",
    name: "Avelia Home",
    icon: "ruler",
    url: "https://avelia-home.com",
    host: "avelia-home.com",
    logo: "avelia.webp",
    kind: "Made-to-measure curtain store · freelance",
    role: "Sole developer",
    period: "Sep — Nov 2026",
    overview:
      "A made-to-measure curtain and fabric store: eleven cloths, cut and sewn to the customer's width and drop, with a sample book to order first.",
    built: [
      "Made-to-measure pricing by size and lining",
      "A fabric calculator page",
      "Swatch cards: the preview shows the hung curtain, hover shows a close-up of the cloth",
      "A sample book for every fabric",
      "Collections by room, material, heading style and fabric",
      "Built-in reviews, and all content editable by the owner",
    ],
    tech: ["Shopify", "GraphQL", "Node.js"],
  },
  {
    id: "supramarine",
    name: "Supramarine",
    icon: "ship",
    url: "https://supramarine.com",
    host: "supramarine.com",
    logo: "supramarine.webp",
    kind: "Freight forwarding company site · freelance",
    role: "Custom theme and relaunch",
    period: "Jun — Sep 2026",
    overview:
      "The website of an international freight forwarding and customs clearance company: sea, air, road and rail. I built a custom WordPress theme in which the team edits every page themselves, in Ukrainian and English.",
    built: [
      "Custom theme: home, about, team, services, documents, vacancies, news and contact pages",
      "Every page editable in the admin, with no copy hardcoded in templates",
      "Two languages, including the accessibility labels",
      "A four-slide transport hero (vessel, truck, airplane, train) and team photo galleries",
      "Contact forms",
    ],
    tech: ["WordPress", "PHP", "JavaScript"],
  },
  {
    id: "artelligence",
    name: "Artelligence",
    icon: "sparkles",
    url: "https://www.artelligence.it.com",
    host: "artelligence.it.com",
    logo: "artelligence.webp",
    mark: true,
    kind: "AI consultancy website · part-time",
    role: "Senior Software Engineer",
    period: "2025 — Dec 2026",
    overview:
      "The site of an AI and digital-transformation consultancy, with articles and use cases managed in a headless CMS. I moved it from a React single-page app to Next.js and looked after it until December 2026.",
    built: [
      "Next.js site with articles and use-case pages from the CMS",
      "Pages prerendered for speed and refreshed when content changes",
      "SEO: per-page Open Graph metadata, sitemap and robots",
      "Installable as an app, with offline caching",
    ],
    tech: ["Next.js", "React", "TypeScript", "Strapi", "PostgreSQL", "Cloudinary"],
  },
  {
    id: "zwishes",
    name: "Zwishes",
    icon: "gift",
    url: "https://zwishes-fe-xi.vercel.app",
    host: "zwishes-fe-xi.vercel.app",
    logo: "zwishes.webp",
    kind: "Group-gifting wishlist app · freelance",
    overview:
      "A wishlist app for birthdays, weddings and other occasions: people create a wishlist, share it, and friends and family contribute to the gifts together.",
    built: [
      "Wishlists that friends and family contribute to together",
      "Items from Amazon, Walmart, Best Buy and eBay",
      "Contributions paid through Stripe",
      "Sign-up and accounts on Supabase",
    ],
    tech: ["Node.js", "Supabase", "Stripe", "Vercel"],
  },
] as const satisfies readonly Project[];

export type ProjectId = (typeof projects)[number]["id"];

export const projectById = (id: ProjectId): Project => projects.find((p) => p.id === id)!;

/** Labels on each project card. {host} is filled in with the project's host. */
export const projectCopy = {
  status: "Live",
  roleIcon: "user",
  built: { icon: "check-circle", label: "What I did" },
  stack: { icon: "layers", label: "Stack" },
  visit: "Visit {host}",
  screenshotAlt: "Home page of {host}",
} as const;
