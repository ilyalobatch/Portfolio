/** Fills the {placeholders} in a content string: fillIn("Visit {host}", { host: "rise-x.io" }) → "Visit rise-x.io". */
export function fillIn(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (placeholder, key: string) => values[key] ?? placeholder);
}
