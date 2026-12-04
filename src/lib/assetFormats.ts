// File formats an asset set may ship, and how the site names them. An
// asset's own format is its preview file's format: the registry, the catalog
// card, the detail page, the catalog intro and search all read it from
// CatalogAsset.format, which loadCatalog sets through formatOf.
//
// Kept free of astro:content so src/content.config.ts can import it.

/**
 * Extensions allowed in an asset's `files` (index.md). `html` is a live HTML
 * and CSS version of an animated loop, shipped beside its GIF.
 */
export const ASSET_FILE_FORMATS = ["svg", "png", "webp", "gif", "webm", "json", "html"] as const;

/** Formats an asset's `preview` may be: something an <img> can show. */
export const PREVIEW_FORMATS = ["svg", "png", "webp", "gif"] as const;

/** Pixel formats: shown as images, downloaded rather than copied, never recolorable. */
export const RASTER_FORMATS = ["png", "webp", "gif"] as const;

/** `files` entry pattern: a plain lower-case name with an allowed extension. */
export const ASSET_FILE_NAME = new RegExp(`^[a-z0-9][a-z0-9._-]*\\.(${ASSET_FILE_FORMATS.join("|")})$`, "i");

/**
 * A file's format from its extension, lower case: `walk.PNG` -> `png`,
 * `usage.md` -> `md`. The registry publishes this as each file's `format`.
 */
export function formatOf(name: string): string {
  return name.slice(name.lastIndexOf(".") + 1).toLowerCase();
}

export const isPreviewFormat = (format: string) => (PREVIEW_FORMATS as readonly string[]).includes(format);
export const isRaster = (format: string) => (RASTER_FORMATS as readonly string[]).includes(format);

const FORMAT_LABEL: Record<string, string> = {
  svg: "SVG",
  png: "PNG",
  webp: "WebP",
  gif: "GIF",
  webm: "WebM",
  json: "JSON",
  html: "HTML",
  md: "Markdown",
};

/** How people read a format: `webp` -> "WebP". */
export const formatLabel = (format: string) => FORMAT_LABEL[format] ?? format.toUpperCase();

/** The card badge: "Sprite" for a sprite sheet, else the preview's format. */
export const badgeLabel = (kind: string, format: string) =>
  kind === "sprite" ? "Sprite" : formatLabel(format);

/**
 * Files counted by format, in order of first appearance:
 * ["a.svg", "b.svg"] -> [{ label: "SVG", count: 2 }].
 */
export function countByFormat(names: string[]): { format: string; label: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const name of names) counts.set(formatOf(name), (counts.get(formatOf(name)) ?? 0) + 1);
  return [...counts].map(([format, count]) => ({ format, label: formatLabel(format), count }));
}
