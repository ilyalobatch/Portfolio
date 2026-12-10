// Site-wide settings. Set NEXT_PUBLIC_SITE_URL when the site moves to its own domain.
export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://ilya-lobach.netlify.app").replace(/\/$/, ""),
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
};

export const profile = {
  name: "Illia Lobach",
  firstName: "Illia",
  lastName: "Lobach",
  // Other spellings people search for (domain, Telegram and email use "Ilya").
  alternateNames: ["Ilya Lobach", "Ilya Lobatch"],
  role: "Full-Stack Engineer",
  location: "Odesa, Ukraine · Remote",
  city: "Odesa",
  countryCode: "UA",
  techLine: "React · Next.js · TypeScript · .NET · Node.js · AI agents & MCP · E-commerce",
  tagline:
    "I ship complete products: component SDKs and micro-frontends, backend APIs, payments and integrations, and the AI tooling that ties them together.",
  links: {
    linkedin: "https://www.linkedin.com/in/illia-lobach-90254a265/",
    telegram: "https://t.me/ilya_lobatch",
    email: "ilya.lobatch@gmail.com",
  },
};

export const about = [
  "For more than three years I've worked on an enterprise workflow platform used in energy, maritime, commodity trading and supply-chain operations, across its frontend, backend and shared UI SDK.",
  "Alongside that, I build and run products for clients: e-commerce stores, marketplaces, headless-CMS websites, redesigns and performance audits.",
  "I didn't start in tech. I trained as a maritime officer and sailed worldwide with multinational crews. That gave me discipline, clear communication and real knowledge of shipping and logistics, which I still use in my work.",
];

export const highlights = [
  { value: "3+ yrs", label: "on an enterprise platform" },
  { value: "Full-stack", label: "React · .NET · Node · Python" },
  { value: "AI", label: "MCP tools & agent workflows" },
  { value: "E‑commerce", label: "Shopify · OpenCart · Stripe" },
];

export const stack: { group: string; items: string[] }[] = [
  {
    group: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Module Federation", "TanStack Query", "Zustand", "MUI", "Tailwind"],
  },
  { group: "Backend", items: ["C# / .NET", "Orleans", "Node.js", "Express", "Python", "REST APIs"] },
  { group: "Data", items: ["PostgreSQL", "Supabase", "MongoDB", "Firebase"] },
  {
    group: "Commerce & CMS",
    items: ["Shopify (Liquid)", "OpenCart / PHP", "WordPress", "Strapi", "Stripe"],
  },
  { group: "AI", items: ["MCP servers", "LLM integrations", "Claude Code workflows"] },
  { group: "Quality & Ops", items: ["Playwright", "Selenide", "Docker", "GitHub Actions", "Azure DevOps"] },
];

export type Project = {
  title: string;
  category: string;
  summary: string;
  points: string[];
  tech: string[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "Commodity trading app",
    category: "Enterprise · Micro-frontend",
    summary:
      "A trading app that runs inside a workflow platform, covering a deal from first offer to final settlement.",
    points: [
      "Live negotiation chat driven by platform events, with bids and offers",
      "Cargo documents and certificates carried from trade to delivery",
      "Delivery steps through to settlement, each owned by the right party",
    ],
    tech: ["React", "TypeScript", "Module Federation", "TanStack Query"],
    featured: true,
  },
  {
    title: "AI agent tooling",
    category: "AI · Platform",
    summary: "Tools that let AI agents work directly with a workflow platform, plus AI-assisted data import.",
    points: [
      "MCP server tools for managing groups, workflows and asset types",
      "Spreadsheet import that matches columns to fields automatically",
      "Claude Code plugins that support the team's development workflow",
    ],
    tech: ["Python", "MCP", "LLMs", "gRPC"],
    featured: true,
  },
  {
    title: "Multilingual online store",
    category: "E-commerce · OpenCart",
    summary: "Took over a legacy tea shop and turned it into a fast, reliable store in three languages.",
    points: [
      "One-page checkout with live carrier pricing and online payments",
      "Full SEO pass: clean URLs, structured data, sitemap",
      "Uptime monitoring, nightly backups and monthly security audits",
    ],
    tech: ["PHP", "OpenCart", "Docker", "JavaScript"],
    featured: true,
  },
  {
    title: "Made-to-order Shopify store",
    category: "E-commerce · Shopify",
    summary: "A curtain and drapery store built code-first, so the owner runs it without a developer.",
    points: [
      "Catalog, metafields and metaobjects seeded by scripts that are safe to re-run",
      "Nothing hardcoded: every piece of content is editable in the admin",
      "Owner handbook and launch checklists",
    ],
    tech: ["Shopify", "Liquid", "Admin GraphQL", "Node.js"],
    featured: true,
  },
  {
    title: "Platform backend features",
    category: "Backend · .NET",
    summary: "Features across the API of an enterprise workflow platform.",
    points: [
      "Group and permission models, subscription rules",
      "User and company search across a business ecosystem",
      "Safe data backfills and migrations",
    ],
    tech: ["C#", ".NET", "Orleans", "SQL"],
  },
  {
    title: "Supplier onboarding app",
    category: "Enterprise · Workflow",
    summary: "An app for onboarding contract manufacturers into a production supply chain.",
    points: [
      "Supplier registration and a shared manager/company journey",
      "Bulk import from Excel and Numbers workbooks",
      "Generated PDF evidence",
    ],
    tech: ["React", "TypeScript", "TanStack Query", "pdf-lib"],
  },
  {
    title: "Wish-fulfilment marketplace",
    category: "Marketplace",
    summary: "A platform where people share wishes and others fulfil them.",
    points: ["Stripe payments and webhooks", "Supabase Postgres and auth", "Product integrations with major retailers"],
    tech: ["Node.js", "Supabase", "Stripe", "Vercel"],
  },
  {
    title: "Headless CMS website",
    category: "Web",
    summary: "Company website for an AI consultancy with a headless CMS.",
    points: ["Next.js front end with Strapi content", "Cloudinary media pipeline", "SEO and Search Console"],
    tech: ["Next.js", "Strapi", "PostgreSQL", "Cloudinary"],
  },
];

export type TimelineItem = { period: string; title: string; context: string; points?: string[] };

export const experience: TimelineItem[] = [
  {
    period: "2025 — Present",
    title: "Full-Stack Engineer",
    context: "Enterprise workflow orchestration platform",
    points: [
      "Client apps on Module Federation, backend features on .NET and Orleans",
      "MCP tools and AI-assisted data import",
      "E2E and API test automation",
    ],
  },
  {
    period: "2025 — Present",
    title: "Senior Software Engineer · Part-time",
    context: "AI consultancy",
    points: ["Next.js website with a headless CMS, media pipeline and SEO"],
  },
  {
    period: "2024 — Present",
    title: "Freelance Full-Stack Developer",
    context: "E-commerce and web for clients",
    points: ["OpenCart and Shopify stores, marketplaces, WordPress redesigns and audits"],
  },
  {
    period: "2023 — 2025",
    title: "Frontend Developer",
    context: "Enterprise workflow orchestration platform",
    points: ["Core contributor to the shared React component SDK", "UI test automation with Selenide"],
  },
  {
    period: "2022 — 2023",
    title: "Accounts Receivable Specialist",
    context: "Medical billing",
  },
  {
    period: "2020 — 2022",
    title: "Deck Cadet",
    context: "Container and heavy-lift vessels, worldwide voyages",
  },
];

export const education: TimelineItem[] = [
  {
    period: "2022 — 2023",
    title: "Master's, Transportation Logistics",
    context: "Odesa National Maritime University",
  },
  {
    period: "2023",
    title: "Front-End Development certificate",
    context: "Beetroot Academy",
  },
  {
    period: "2018 — 2022",
    title: "Bachelor's, Marine Navigation",
    context: 'National University "Odesa Maritime Academy"',
  },
];
