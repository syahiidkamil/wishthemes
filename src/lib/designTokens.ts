// Turns a theme's design.md front matter into something a page can render:
// colour swatches, type samples, radii and spacing. The front matter is
// hand-written per theme, so every reader here is defensive: anything that is
// not a recognisable value is skipped instead of breaking the build.

const COLOR_VALUE =
  /^(#[0-9a-f]{3,8}|(rgb|rgba|hsl|hsla|oklch|oklab|lab|lch|color)\([^)]*\))$/i;
// `ch` is deliberate in monospace themes (a horizontal rhythm set in
// characters); vw/vh appear in full-bleed layouts.
const LENGTH_VALUE = /^-?\d*\.?\d+(px|rem|em|ch|vw|vh|%)?$/;
// Wide or condensed display faces (Archivo at 125%, say) state their
// width; a percentage or a CSS width keyword.
const STRETCH_VALUE =
  /^(\d*\.?\d+%|normal|(ultra-|extra-|semi-)?(condensed|expanded))$/i;
const TRANSFORM_VALUE = /^(none|uppercase|lowercase|capitalize)$/i;

export interface Swatch {
  name: string;
  value: string;
  /** Text colour for a label on the swatch: the token's on-* pair if any. */
  on?: string;
  onName?: string;
}

export interface TypeStyle {
  name: string;
  fontFamily?: string;
  fontSize?: string;
  fontWeight?: string;
  lineHeight?: string;
  letterSpacing?: string;
  fontStretch?: string;
  textTransform?: string;
}

export interface LengthToken {
  name: string;
  value: string;
}

const asText = (v: unknown) =>
  typeof v === "string" || typeof v === "number" ? String(v).trim() : undefined;
const matching = (v: string | undefined, pattern: RegExp) => (v && pattern.test(v) ? v : undefined);

/**
 * Colour tokens as swatches. `on-x` tokens are not shown on their own: they
 * become the label colour of `x`, which is how they are meant to be used.
 */
export function readSwatches(colors: Record<string, unknown> = {}): Swatch[] {
  const valid = Object.entries(colors)
    .map(([name, v]) => [name, asText(v)] as const)
    .filter((e): e is readonly [string, string] => !!e[1] && COLOR_VALUE.test(e[1]));
  const byName = new Map(valid);
  return valid
    .filter(([name]) => !(name.startsWith("on-") && byName.has(name.slice(3))))
    .map(([name, value]) => {
      const onName = `on-${name}`;
      return { name, value, on: byName.get(onName), onName: byName.has(onName) ? onName : undefined };
    });
}

export function readTypeStyles(typography: Record<string, unknown> = {}): TypeStyle[] {
  return Object.entries(typography)
    .filter(([, v]) => v && typeof v === "object")
    .map(([name, v]) => {
      const s = v as Record<string, unknown>;
      return {
        name,
        fontFamily: asText(s.fontFamily),
        fontSize: asText(s.fontSize),
        fontWeight: asText(s.fontWeight),
        lineHeight: asText(s.lineHeight),
        letterSpacing: asText(s.letterSpacing),
        // Optional; kept only when valid CSS, so absent or odd values leave the
        // sample exactly as an entry without them renders.
        fontStretch: matching(asText(s.fontStretch), STRETCH_VALUE),
        textTransform: matching(asText(s.textTransform), TRANSFORM_VALUE),
      };
    });
}

/** Radius or spacing tokens whose value is a plain length (`8px`, `0.5rem`, `2ch`, `12`). */
export function readLengths(tokens: Record<string, unknown> = {}): LengthToken[] {
  return Object.entries(tokens)
    .map(([name, v]) => ({ name, value: asText(v) ?? "" }))
    .filter((t) => LENGTH_VALUE.test(t.value))
    .map((t) => ({ ...t, value: /^-?\d*\.?\d+$/.test(t.value) ? `${t.value}px` : t.value }));
}

/** Readable text colour (near-black or white) for a hex background. */
export function contrastText(value: string): string {
  // #rgb, #rgba, #rrggbb, #rrggbbaa; alpha is ignored.
  const hex = value.match(/^#([0-9a-f]{3,8})$/i)?.[1];
  if (!hex || hex.length === 5 || hex.length === 7) return "#111";
  const full = hex.length <= 4 ? [...hex.slice(0, 3)].map((c) => c + c).join("") : hex.slice(0, 6);
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255);
  const lin = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const luminance = 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  return luminance > 0.4 ? "#111" : "#fff";
}

// First names in a stack that are the platform's own face, not a web font.
const PLATFORM_FAMILY =
  /^(-apple-system|blinkmacsystemfont|system-ui|ui-(sans-serif|serif|rounded)|sans-serif|serif|sf pro( text| display| rounded)?|segoe ui|helvetica( neue)?|arial)$/i;
const MONO_FAMILY = /\bmono(space)?\b/i;
/** What a card says for a platform stack (the two mobile apps). */
export const SYSTEM_UI = "System UI";
/** Card badges: the body family shows only when both names fit in this many characters. */
export const FONT_BADGE_CHARS = 30;

/**
 * A `{group.key}` reference to another front matter value, resolved one
 * level. YAML reads it as a string when quoted and as a one-key mapping
 * (`{ "group.key": null }`) when not, so both shapes are accepted.
 */
function resolveRef(value: unknown, design: Record<string, unknown>): unknown {
  let ref: string | undefined;
  if (typeof value === "string") ref = value.trim().match(/^\{([^{}]+)\}$/)?.[1];
  else if (value && typeof value === "object" && !Array.isArray(value)) {
    const keys = Object.keys(value);
    if (keys.length === 1 && (value as Record<string, unknown>)[keys[0]] == null) ref = keys[0];
  }
  if (!ref) return value;
  const [group, ...rest] = ref.split(".");
  const target = design[group];
  return target && typeof target === "object" ? (target as Record<string, unknown>)[rest.join(".")] : undefined;
}

/** A font size in px: the first number of the value (the floor of a clamp()), rem and em times 16. */
function sizePx(value: unknown): number | undefined {
  const match = asText(value)?.match(/(-?\d*\.?\d+)\s*(px|rem|em)?/i);
  if (!match) return undefined;
  const n = Number(match[1]);
  return /r?em/i.test(match[2] ?? "") ? n * 16 : n;
}

/** The family a stack is known by: its first name, unquoted, or "System UI" for a platform stack. */
function familyLabel(stack: string): string {
  const first = stack.split(",")[0].trim().replace(/^["']|["']$/g, "").trim();
  return PLATFORM_FAMILY.test(first) ? SYSTEM_UI : first;
}

/**
 * The typefaces a theme is set in, heading first: the family of its largest
 * type style, then its body family when that differs. Monospace families are
 * left out (a dashboard's figures can be the largest style), string entries
 * such as `font-sans: "..."` are skipped, and `{group.key}` references are
 * resolved against the rest of the front matter. Empty when nothing readable.
 */
export function themeFonts(design: Record<string, unknown> | undefined): string[] {
  const typography = design?.typography;
  if (!design || !typography || typeof typography !== "object") return [];
  const styles = Object.entries(typography as Record<string, unknown>)
    .filter(([, v]) => v && typeof v === "object" && !Array.isArray(v))
    .map(([name, v]) => {
      const s = v as Record<string, unknown>;
      const stack = asText(resolveRef(s.fontFamily, design));
      return { name, stack, size: sizePx(resolveRef(s.fontSize, design)) };
    })
    .filter((s): s is { name: string; stack: string; size: number | undefined } => !!s.stack)
    .filter((s) => !MONO_FAMILY.test(s.stack.split(",")[0]));
  if (!styles.length) return [];
  const bySize = [...styles].sort((a, b) => (b.size ?? 0) - (a.size ?? 0));
  const heading = familyLabel(bySize[0].stack);
  const bodyStyle = styles.find((s) => /^body/i.test(s.name)) ?? bySize[bySize.length - 1];
  const body = familyLabel(bodyStyle.stack);
  return body === heading ? [heading] : [heading, body];
}

/**
 * The typefaces a catalog card has room for on one badge row: the heading
 * family always, the body family only when both names together are at most
 * FONT_BADGE_CHARS characters (so the row never wraps and the card keeps its height).
 */
export function fontBadges(fonts: string[]): string[] {
  const [heading, body] = fonts;
  if (!heading) return [];
  return body && heading.length + body.length <= FONT_BADGE_CHARS ? [heading, body] : [heading];
}

/**
 * Web-font stylesheet URLs a theme's index.html loads (Google Fonts or
 * Fontshare, by <link> or @import), so its type samples render in the real
 * typeface on the detail page.
 */
export function readFontStylesheets(html: string): string[] {
  const urls = new Set<string>();
  const pattern =
    /(?:href=["']|@import\s+url\(["']?)(https:\/\/(?:fonts\.googleapis\.com|api\.fontshare\.com)\/[^"')\s]+)/gi;
  for (const match of html.matchAll(pattern)) urls.add(match[1].replaceAll("&amp;", "&"));
  return [...urls];
}
