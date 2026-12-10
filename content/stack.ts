import type { StackGroup } from "./types";

export const stackGroups: readonly StackGroup[] = [
  {
    name: "Frontend",
    icon: "monitor",
    items: ["React", "Next.js", "TypeScript", "TanStack Query", "Redux", "Zustand", "MUI", "shadcn/ui", "Tailwind"],
  },
  { name: "Build tools", icon: "package", items: ["Webpack", "Rsbuild"] },
  { name: "Backend", icon: "server", items: [".NET", "C#", "Node.js", "Express", "Python", "GraphQL"] },
  { name: "Data", icon: "database", items: ["PostgreSQL", "Supabase", "MongoDB", "Firebase", "SQL"] },
  {
    name: "Commerce & CMS",
    icon: "cart",
    items: ["Shopify", "OpenCart", "PHP", "WordPress", "Strapi", "Stripe", "Cloudinary"],
  },
  { name: "AI", icon: "sparkles", items: ["MCP", "Claude Code"] },
  {
    name: "Quality & Ops",
    icon: "flask",
    items: ["Playwright", "Selenide", "Docker", "GitHub Actions", "Git", "Vercel"],
  },
];
