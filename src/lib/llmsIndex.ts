import type { Catalog } from "./catalog";
import { cardPath } from "./itemCard";

// The agent index is /llms.txt plus one index per kind (/llms/themes.txt,
// /llms/components.txt, /llms/assets.txt). Each kind's index always exists, so
// its URL is stable; /llms.txt lists a kind inline while it fits and links
// that kind's index once it does not. Every file is read whole by an agent, so
// each one stays under LLMS_TXT_MAX_BYTES, which `npm run check` enforces.
// Decision: docs/decision_logs/2026-12-05-llms-split.md.

/** The size every agent index file must stay under. */
export const LLMS_TXT_MAX_BYTES = 30_000;
/** Switch to shorter text a little early, so the limit is never the surprise. */
export const FULL_TEXT_BUDGET = LLMS_TXT_MAX_BYTES - 2_000;

export type Kind = "theme" | "component" | "asset";
export type Describe = (text: string) => string;

export const firstSentence: Describe = (text) => text.split(/(?<=\.)\s/)[0];
export const fullText: Describe = (text) => text;

export interface Section {
  kind: Kind;
  /** Plural, used in headings and the index path. */
  plural: "themes" | "components" | "assets";
  heading: string;
  intro: string;
  count: number;
  lines: (base: string, describe: Describe) => string;
}

export const kindIndexPath = (plural: Section["plural"]) => `/llms/${plural}.txt`;

/** The three kinds, in the order /llms.txt lists them. */
export function sections(catalog: Catalog): Section[] {
  const { themes, components, assets } = catalog;
  const link = (base: string, title: string, kind: Kind, slug: string) =>
    `[${title}](${base}${cardPath(kind, slug)})`;
  return [
    {
      kind: "theme",
      plural: "themes",
      heading: "Themes",
      intro: "Full pages and apps, slide decks and motion templates. The word in backticks is the category.",
      count: themes.length,
      lines: (base, describe) =>
        themes.map((t) => `- ${link(base, t.title, "theme", t.slug)} \`${t.category}\`: ${describe(t.description)}`).join("\n"),
    },
    {
      kind: "component",
      plural: "components",
      heading: "Components",
      intro: "Single interface pieces, themed through CSS custom properties so they take on the host's tokens. The path in backticks is the group.",
      count: components.length,
      lines: (base, describe) =>
        components.map((c) => `- ${link(base, c.title, "component", c.slug)} \`${c.group}\`: ${describe(c.description)}`).join("\n"),
    },
    {
      kind: "asset",
      plural: "assets",
      heading: "Assets",
      intro: "Illustration, background, sprite and icon sets. Backticks give the kind, then the format: SVG sets recolor from CSS, raster sets do not.",
      count: assets.length,
      lines: (base, describe) =>
        assets.map((a) => `- ${link(base, a.title, "asset", a.slug)} \`${a.kind}\`, ${a.format}: ${describe(a.description)}`).join("\n"),
    },
  ];
}

/** A section written out in full, one line per item. */
export function inlineSection(s: Section, base: string, describe: Describe): string {
  return `## ${s.heading} (${s.count})\n\n${s.intro}\n\n${s.lines(base, describe) || "None published yet."}`;
}

/** A section that moved to its own index: one line pointing there. */
export function linkedSection(s: Section, base: string): string {
  return `## ${s.heading} (${s.count})\n\n${s.intro}\n\nListed in their own index, too many to fit here: [${s.plural}.txt](${base}${kindIndexPath(s.plural)}), one line per ${s.kind} with a link to its card. Fetch it whole.`;
}

/**
 * Renders with full text when it fits, else with first sentences (the card
 * keeps the full text). Returns whichever fits FULL_TEXT_BUDGET first, or the
 * shortest attempt, which the check then reports.
 */
export function fitted(render: (describe: Describe) => string): string {
  const full = render(fullText);
  if (Buffer.byteLength(full) <= FULL_TEXT_BUDGET) return full;
  return render(firstSentence);
}
