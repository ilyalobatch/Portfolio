import type { CallToAction, OrbitRing, Principle, Profile, Service, Stat } from "./types";

export const profile: Profile = {
  name: "Illia Lobach",
  firstName: "Illia",
  lastName: "Lobach",
  alternateNames: ["Ilya Lobach", "Ilya Lobatch"],
  role: "Full-Stack Engineer",
  location: "Odesa, Ukraine · Remote",
  city: "Odesa",
  countryCode: "UA",
  tagline:
    "I ship complete products: component SDKs and micro-frontends, backend APIs, payments and integrations, and the AI tooling that ties them together.",
  links: {
    email: "ilya.lobatch@gmail.com",
    linkedin: "https://www.linkedin.com/in/illia-lobach-90254a265/",
    telegram: "https://t.me/ilya_lobatch",
  },
};

/** The portrait's description, wherever it isn't decorative. */
export const portraitAlt = `Portrait of ${profile.name}`;

// ---------- Hero ----------
export const hero = {
  greeting: "Hi, I'm",
  actions: [
    { label: "See the work", to: { section: "projects" }, icon: "arrow-down", iconAt: "end", primary: true },
    { label: "Get in touch", to: { section: "contact" }, icon: "mail" },
    { label: "LinkedIn", to: { url: profile.links.linkedin }, icon: "linkedin" },
  ] satisfies readonly CallToAction[],
  stats: [
    { value: 3, suffix: "+", label: "years on an enterprise platform", icon: "calendar" },
    { value: "projects", label: "products and sites I've worked on", icon: "folder" },
    { value: "technologies", label: "technologies across my work", icon: "cpu" },
  ] satisfies readonly Stat[],
  // The portrait sits inside two rings of tool logos that turn in opposite directions. The particle field draws
  // its rings on the same paths, at the same speeds.
  orbit: [
    {
      tools: ["React", "Next.js", "TypeScript", "Node.js", ".NET", "PostgreSQL", "Docker"],
      period: 60,
      direction: "clockwise",
    },
    { tools: ["MCP", "Shopify", "Tailwind", "GraphQL"], period: 42, direction: "counterclockwise" },
  ] satisfies readonly OrbitRing[],
};

// ---------- Overview ----------
export const about: readonly string[] = [
  "For more than three years I've worked on an enterprise workflow platform used in energy, maritime, commodity trading and supply-chain operations, across its frontend, backend and shared UI SDK.",
  "Alongside that, I build and run products for clients: e-commerce stores, marketplaces, headless-CMS websites, redesigns and performance audits.",
  "I didn't start in tech. I trained as a maritime officer and sailed worldwide with multinational crews. That gave me discipline, clear communication and real knowledge of shipping and logistics.",
];

export const principles: readonly Principle[] = [
  {
    title: "Whole products, not tickets",
    icon: "package",
    text: "Frontend, backend, data and the tooling around it, shipped as one thing.",
  },
  {
    title: "Built for the people who run it",
    icon: "users",
    text: "Nothing hardcoded; owners edit content themselves; handbooks included.",
  },
  {
    title: "Reliability is a feature",
    icon: "shield-check",
    text: "Monitoring, backups, audits and tests are part of the job, not an extra.",
  },
];

export const services: readonly Service[] = [
  {
    title: "Frontend & SDKs",
    icon: "monitor",
    text: "Product UIs and a shared component SDK; micro-frontends that plug into a larger platform.",
    tech: ["React", "Next.js", "TypeScript", "TanStack Query", "MUI"],
  },
  {
    title: "Backend & APIs",
    icon: "server",
    text: "Domain features in C# and .NET, plus Node and Python services, REST APIs and data migrations.",
    tech: [".NET", "Node.js", "Python", "PostgreSQL"],
  },
  {
    title: "AI agents & MCP",
    icon: "bot",
    text: "MCP servers that let AI agents work with real systems, AI-assisted data import, team tooling.",
    tech: ["MCP", "Claude Code"],
  },
  {
    title: "E-commerce",
    icon: "cart",
    text: "Stores that owners can run themselves: Shopify built code-first, OpenCart rescues, payments.",
    tech: ["Shopify", "OpenCart", "Stripe", "PHP"],
  },
];
