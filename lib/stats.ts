// Numbers derived from the content, so they never go stale.
import { education, educationSummary } from "@/content/education";
import { projects } from "@/content/projects";
import { stackGroups } from "@/content/stack";
import type { IconName } from "@/components/ui/icon/icons";
import type { Stat } from "@/content/types";
import { yearsIn } from "./period";

export const technologyCount = () => stackGroups.reduce((n, group) => n + group.items.length, 0);

/** A stat's number: a fixed value, or counted from the projects or the stack. */
export function statValue(stat: Stat): number {
  if (stat.value === "projects") return projects.length;
  if (stat.value === "technologies") return technologyCount();
  return stat.value;
}

export interface SummaryItem {
  icon: IconName;
  value: number;
  suffix: string;
  label: string;
}

const plural = (n: number, [one, many]: readonly [string, string]) => (n === 1 ? one : many);

/** The education summary: degrees, certificates and the years they span. */
export function educationStats(): SummaryItem[] {
  const degrees = education.filter((e) => e.qualification !== "certificate").length;
  const certificates = education.length - degrees;
  const years = education.flatMap((e) => yearsIn(e.period));
  const first = Math.min(...years);
  const last = Math.max(...years);
  const { degrees: d, certificates: c, years: y } = educationSummary;
  return [
    { icon: d.icon, value: degrees, suffix: "", label: plural(degrees, d.label) },
    { icon: c.icon, value: certificates, suffix: "", label: plural(certificates, c.label) },
    { icon: y.icon, value: last - first, suffix: "+", label: `${y.label}, ${first} — ${last}` },
  ];
}
