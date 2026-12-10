import { describe, expect, it } from "vitest";
import { durationLabel, isOngoing, monthsIn, splitPeriod, yearsIn } from "@/lib/period";

describe("splitPeriod", () => {
  it("puts the first year in the date column and the months in the rest", () => {
    expect(splitPeriod("Sep 2022 — Dec 2023")).toEqual({ year: "2022", rest: "Sep → Dec 2023" });
  });
  it("takes the year from the end when the start has none", () => {
    expect(splitPeriod("Feb — Jul 2023")).toEqual({ year: "2023", rest: "Feb → Jul" });
  });
  it("handles open-ended periods", () => {
    expect(splitPeriod("2025 — Present")).toEqual({ year: "2025", rest: "→ Present" });
  });
});

describe("monthsIn / durationLabel", () => {
  it("counts months inclusively", () => {
    expect(monthsIn("Sep 2018 — Jun 2022")).toBe(46);
    expect(monthsIn("Feb — Jul 2023")).toBe(6);
  });
  it("words durations", () => {
    expect(durationLabel("Sep 2018 — Jun 2022")).toBe("3 yrs 10 mo");
    expect(durationLabel("Feb — Jul 2023")).toBe("6 months");
    expect(durationLabel("Jan 2020 — Dec 2020")).toBe("1 yr");
  });
});

describe("isOngoing / yearsIn", () => {
  it("recognises Present", () => {
    expect(isOngoing("2025 — Present")).toBe(true);
    expect(isOngoing("2020 — 2022")).toBe(false);
  });
  it("lists every year in a period", () => {
    expect(yearsIn("Sep 2018 — Jun 2022")).toEqual([2018, 2022]);
    expect(yearsIn("Feb — Jul 2023")).toEqual([2023]);
  });
});
