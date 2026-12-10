import { describe, expect, it } from "vitest";
import { homeHrefFor, hrefFor, projectElementId } from "@/lib/anchors";
import { cn, cssVars } from "@/lib/css";
import { fillIn } from "@/lib/text";

describe("fillIn", () => {
  it("fills known placeholders and leaves unknown ones", () => {
    expect(fillIn("Visit {host} ({other})", { host: "rise-x.io" })).toBe("Visit rise-x.io ({other})");
  });
});

describe("anchors", () => {
  it("links to sections and project cards", () => {
    expect(hrefFor({ section: "about" })).toBe("#about");
    expect(hrefFor({ project: "risex" })).toBe(`#${projectElementId("risex")}`);
  });
  it("makes links that also work from other pages", () => {
    expect(homeHrefFor({ section: "contact" })).toBe("/#contact");
  });
});

describe("css helpers", () => {
  it("joins only the class names that are set", () => {
    expect(cn("a", false, undefined, "b", null)).toBe("a b");
  });
  it("merges custom properties into a style", () => {
    expect(cssVars({ "--i": 2 }, { color: "red" })).toEqual({ color: "red", "--i": 2 });
  });
});
