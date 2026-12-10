import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  education,
  hero,
  milestones,
  projects,
  roles,
  sectionOrder,
  sections,
  services,
  stackGroups,
  tech,
  techLogoFile,
} from "@/content";
import { crestSrc, projectLogoSrc, screenshotImage } from "@/lib/images";
import { educationStats, statValue, technologyCount } from "@/lib/stats";
import { profileJsonLd } from "@/lib/seo";

const publicFile = (path: string) => existsSync(join(process.cwd(), "public", path));
const names = Object.keys(tech);

describe("content is consistent", () => {
  it("has a logo file for every tool", () => {
    for (const name of names) expect(publicFile(`logos/${techLogoFile(name as keyof typeof tech)}`), name).toBe(true);
  });

  it("only names tools that have a logo", () => {
    const used = [
      ...stackGroups.flatMap((g) => g.items),
      ...projects.flatMap((p) => p.tech),
      ...roles.flatMap((r) => r.tags),
      ...services.flatMap((s) => s.tech),
      ...hero.orbit.flatMap((ring) => ring.tools),
    ];
    for (const name of used) expect(names, name).toContain(name);
  });

  it("has images for every project and school", () => {
    for (const p of projects) {
      expect(publicFile(projectLogoSrc(p)), `${p.id} logo`).toBe(true);
      const shot = screenshotImage(p.id);
      expect(publicFile(shot.src), `${p.id} screenshot`).toBe(true);
    }
    for (const e of education) expect(publicFile(crestSrc(e)), e.school).toBe(true);
  });

  it("has unique project ids and hosts that match their urls", () => {
    expect(new Set(projects.map((p) => p.id)).size).toBe(projects.length);
    for (const p of projects) expect(new URL(p.url).host.replace(/^www\./, ""), p.id).toBe(p.host);
  });

  it("links roles to projects that exist", () => {
    const ids = projects.map((p) => p.id) as string[];
    for (const r of roles) {
      if (r.org) expect(ids, r.title).toContain(r.org);
      for (const c of r.clients ?? []) expect(ids, `${r.title} client`).toContain(c);
    }
    for (const e of education)
      for (const item of e.related?.items ?? []) if ("project" in item.to) expect(ids).toContain(item.to.project);
  });

  it("places every milestone after a real role", () => {
    for (const m of milestones) expect(roles.map((r) => r.title)).toContain(m.after);
  });

  it("describes every chapter in the page order", () => {
    expect(new Set(sectionOrder).size).toBe(sectionOrder.length);
    for (const key of sectionOrder) expect(sections[key].id).toBeTruthy();
  });
});

describe("derived numbers", () => {
  it("counts projects and technologies from the data", () => {
    const [years, projectStat, techStat] = hero.stats;
    expect(statValue(years)).toBe(3);
    expect(statValue(projectStat)).toBe(projects.length);
    expect(statValue(techStat)).toBe(technologyCount());
  });
  it("summarises education from its entries", () => {
    const [degrees, certificates, span] = educationStats();
    expect(degrees.value + certificates.value).toBe(education.length);
    expect(span.value).toBe(2023 - 2018);
  });
});

describe("structured data", () => {
  const person = profileJsonLd().mainEntity;
  it("describes the person with their current employer", () => {
    expect(person.name).toBeTruthy();
    expect(person.worksFor).toMatchObject({ "@type": "Organization", name: "Rise-X" });
    expect(person.sameAs.length).toBeGreaterThan(0);
  });
});
