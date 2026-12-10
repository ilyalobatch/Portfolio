// Periods are written as people read them: "Sep 2018 — Jun 2022", "2025 — Present", "Feb — Jul 2023".

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const SEPARATOR = /\s+—\s+/;

const yearOf = (part: string) => part.match(/\d{4}/)?.[0];
const monthOf = (part: string) => MONTHS.indexOf(part.match(/[A-Z][a-z]{2}/)?.[0] ?? "");

/** Still going ("… — Present"). */
export const isOngoing = (period: string) => /present/i.test(period);

/** For a timeline's date column: "Sep 2022 — Dec 2023" → { year: "2022", rest: "Sep → Dec 2023" }. */
export function splitPeriod(period: string): { year: string; rest: string } {
  const [from, to = ""] = period.split(SEPARATOR);
  const fromYear = yearOf(from);
  const year = fromYear ?? yearOf(to) ?? "";
  const fromMonth = from.replace(/\s*\d{4}/, "").trim();
  const toText = fromYear ? to : to.replace(/\s*\d{4}/, "").trim();
  return { year, rest: `${fromMonth ? `${fromMonth} ` : ""}→ ${toText}` };
}

/** Months covered, counted inclusively: "Sep 2018 — Jun 2022" → 46. Needs months on both ends. */
export function monthsIn(period: string): number {
  const [from, to] = period.split(SEPARATOR);
  const toYear = Number(yearOf(to));
  const fromYear = Number(yearOf(from) ?? toYear);
  return (toYear - fromYear) * 12 + (monthOf(to) - monthOf(from)) + 1;
}

/** "3 yrs 10 mo", "6 months". */
export function durationLabel(period: string): string {
  const months = monthsIn(period);
  const years = Math.floor(months / 12);
  const rest = months % 12;
  if (!years) return `${rest} months`;
  return `${years} yr${years > 1 ? "s" : ""}${rest ? ` ${rest} mo` : ""}`;
}

/** Every four-digit year in a period. */
export const yearsIn = (period: string) => (period.match(/\d{4}/g) ?? []).map(Number);
