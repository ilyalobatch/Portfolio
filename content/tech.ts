import type { TechLogo } from "./types";

// Every tool named anywhere on the page, with its logo. Logo files live in public/logos: Simple Icons (CC0), plus
// C# and Playwright from Devicon (MIT), Zustand's mascot from its repo (pmndrs/zustand), Rsbuild's logo from the
// Rspack team, OpenCart's cart mark cut from its own logo, and a generic database glyph for SQL.
// Lists elsewhere are typed as TechName, so a tool without an entry here fails the type check.
export const tech = {
  React: { file: "react", color: "#61DAFB" },
  "Next.js": { file: "nextdotjs", color: "#FFFFFF" },
  TypeScript: { file: "typescript", color: "#3178C6" },
  Zustand: { file: "zustand", color: "#D9A66B" },
  "shadcn/ui": { file: "shadcnui", color: "#FFFFFF" },
  Webpack: { file: "webpack", color: "#8DD6F9" },
  Rsbuild: { file: "rsbuild", color: "#FF8B00", fullColor: true },
  JavaScript: { file: "javascript", color: "#F7DF1E" },
  ".NET": { file: "dotnet", color: "#7C6CF6" },
  "C#": { file: "csharp", color: "#A179DC" },
  "Node.js": { file: "nodedotjs", color: "#5FA04E" },
  Express: { file: "express", color: "#FFFFFF" },
  Python: { file: "python", color: "#5A9FD4" },
  PostgreSQL: { file: "postgresql", color: "#6B8FE8" },
  MySQL: { file: "mysql", color: "#5B95CC" },
  SQL: { file: "sql", color: "#8FA8E8" },
  Supabase: { file: "supabase", color: "#3FCF8E" },
  MongoDB: { file: "mongodb", color: "#47A248" },
  Firebase: { file: "firebase", color: "#FFCA28" },
  Shopify: { file: "shopify", color: "#7AB55C" },
  OpenCart: { file: "opencart.png", color: "#34C3EE" },
  Stripe: { file: "stripe", color: "#8B84FF" },
  Docker: { file: "docker", color: "#2496ED" },
  "GitHub Actions": { file: "githubactions", color: "#2088FF" },
  Tailwind: { file: "tailwindcss", color: "#06B6D4" },
  MUI: { file: "mui", color: "#007FFF" },
  Strapi: { file: "strapi", color: "#8E75FF" },
  WordPress: { file: "wordpress", color: "#3A9BD0" },
  PHP: { file: "php", color: "#9FA3E0" },
  GraphQL: { file: "graphql", color: "#E10098" },
  Vercel: { file: "vercel", color: "#FFFFFF" },
  Cloudinary: { file: "cloudinary", color: "#6C8CFF" },
  "TanStack Query": { file: "reactquery", color: "#FF4154" },
  Redux: { file: "redux", color: "#9B7BD8" },
  MCP: { file: "modelcontextprotocol", color: "#FFFFFF" },
  "Claude Code": { file: "claude", color: "#D97757" },
  Git: { file: "git", color: "#F05032" },
  Selenide: { file: "selenium", color: "#43B02A" },
  Playwright: { file: "playwright", color: "#45BA4B" },
} as const satisfies Record<string, TechLogo>;

export type TechName = keyof typeof tech;

/** A tool's logo file name in public/logos: a name with an extension is used as is, any other is an SVG. */
export const techLogoFile = (name: TechName): string => {
  const { file } = tech[name];
  return file.includes(".") ? file : `${file}.svg`;
};
