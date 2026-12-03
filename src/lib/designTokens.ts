// Turns a theme's design.md front matter into something a page can render:
// colour swatches, type samples, radii and spacing. The front matter is
// hand-written per theme, so every reader here is defensive: anything that is
// not a recognisable value is skipped instead of breaking the build.

const COLOR_VALUE =
  /^(#[0-9a-f]{3,8}|(rgb|rgba|hsl|hsla|oklch|oklab|lab|lch|color)\([^)]*\))$/i;
// `ch` is deliberate in monospace themes (Platen sets its horizontal rhythm in
// characters); vw/vh appear in full-bleed layouts.
const LENGTH_VALUE = /^-?\d*\.?\d+(px|rem|em|ch|vw|vh|%)?$/;
// Wide or condensed display faces (Calque sets Archivo at 125%) state their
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
