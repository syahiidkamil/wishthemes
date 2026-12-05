// What a theme contains, as its author wrote it in index.md (`inside`), and
// the two facts around it that are derived: who the theme suits (the first
// paragraph of the index.md body) and which rule sections its design.md has.
// One block feeds the theme page's "What's inside", the agent card's "What is
// inside" and the card pointer to design.md's rules.
// Why it is written and not parsed: docs/design/agent-surface.md, section 6.
// No imports on purpose: scripts/check-dist.mjs loads this file directly.

export const INSIDE_UNITS = ["views", "screens", "sections", "slides", "scenes"] as const;
export const INSIDE_SCHEMES = ["light", "dark", "both"] as const;

/** Field limits, shared by the schema (src/content.config.ts) and the card budget check. */
export const INSIDE_LIMITS = {
  minParts: 3,
  maxParts: 12,
  name: 24,
  what: 120,
  notIncluded: 200,
  /** The who-it-suits paragraph. */
  suits: 200,
} as const;

/** The card's "What is inside" section may not exceed this, with every field at its limit. */
export const INSIDE_CARD_MAX_BYTES = 900;

export interface ThemeInside {
  unit: (typeof INSIDE_UNITS)[number];
  scheme: (typeof INSIDE_SCHEMES)[number];
  parts: { name: string; what: string }[];
  notIncluded: string;
}

const SCHEME_LABEL: Record<ThemeInside["scheme"], string> = {
  light: "Light",
  dark: "Dark",
  both: "Light and dark",
};

/** "Light", "Dark" or "Light and dark". */
export const schemeLabel = (scheme: ThemeInside["scheme"]) => SCHEME_LABEL[scheme];

/** "Views", "Slides": the unit as a row label. */
export const unitLabel = (unit: ThemeInside["unit"]) => unit.charAt(0).toUpperCase() + unit.slice(1);

/**
 * Who the theme is for: the first paragraph of the index.md body, which every
 * published theme opens with a "For a ..." sentence. Undefined when the body
 * opens with a heading or is empty.
 */
export function whoItSuits(body: string | undefined): string | undefined {
  const first = (body ?? "").trim().split(/\n\s*\n/)[0]?.replace(/\s*\n\s*/g, " ").trim();
  return first && !first.startsWith("#") ? first : undefined;
}

// design.md sections an agent should treat as constraints, by the spellings
// the published themes use ("Do and don't", "Do's and Don'ts").
const RULE_HEADINGS = [/^##\s+(Do('s)? and Don'?ts?)\s*$/im, /^##\s+(Adaptation boundaries)\s*$/im];

/** The rule headings a design.md has, quoted as written, in a fixed order. */
export function designRuleHeadings(designBody: string | undefined): string[] {
  return RULE_HEADINGS.map((re) => designBody?.match(re)?.[1]).filter((h): h is string => !!h);
}

/**
 * The card's pointer to those headings, or "" when there are none, so it is
 * never wrong about a theme that lacks them.
 */
export function rulesPointer(headings: string[]): string {
  const quoted = headings.map((h) => `"${h}"`);
  if (quoted.length === 0) return "";
  if (quoted.length === 1) {
    const kind = /^"Do/.test(quoted[0]) ? `a ${quoted[0]} list` : `an ${quoted[0]} section`;
    return ` design.md has ${kind}: treat it as a constraint of the design, not a suggestion.`;
  }
  return ` design.md has a ${quoted[0]} list and ${quoted.slice(1).join(" and ")}: treat them as constraints of the design, not suggestions.`;
}

/**
 * The agent card's "What is inside" section: part names only (the `what`
 * lines stay on the page for people; the agent gets detail from design.md).
 * Empty when the theme has no `inside`. Ends with a blank line.
 */
export function insideCardSection(inside: ThemeInside | undefined, suits: string | undefined): string {
  if (!inside) return "";
  const lines = [
    `- ${unitLabel(inside.unit)} (${inside.parts.length}): ${inside.parts.map((p) => p.name).join(", ")}`,
    `- Colour scheme: ${schemeLabel(inside.scheme).toLowerCase()}`,
    `- Not included: ${inside.notIncluded}`,
  ];
  return `## What is inside\n\n${suits ? `${suits}\n\n` : ""}${lines.join("\n")}\n\n`;
}
