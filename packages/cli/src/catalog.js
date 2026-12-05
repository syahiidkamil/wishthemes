import { CliError } from "./errors.js";
import { wishUrlFor } from "./wish.js";

/**
 * One shape for everything the CLI shows, whatever registry version it came from.
 * @typedef {{
 *   id: string, kind: string, status: "published" | "planned", title: string,
 *   group: string, description: string, tags: string[],
 *   category?: string, assetKind?: string, assetFormat?: string, tier?: number, backlogId?: string,
 *   files: { name: string, url: string, bytes?: number }[], page?: string, card?: string,
 *   preview?: string, wishUrl?: string,
 *   photos?: number, photoCredits?: string,
 *   date?: string, raw: object
 * }} Item
 */

/*
 * Groups place an item in the catalog tree and feed search. The site gives a
 * published item the group of the backlog item it fulfils, else a fallback by
 * category or kind (src/lib/catalog.ts). The registry's own `group` field wins
 * when present; these mirrors cover registries without it. A parity test
 * keeps them equal to the site's maps.
 */
export const CATEGORY_GROUP = {
  landing: "marketing/saas",
  saas: "marketing/saas",
  portfolio: "marketing/personal-content",
  blog: "marketing/personal-content",
  agency: "marketing/agency-services",
  ecommerce: "shops/by-industry",
  dashboard: "dashboards/horizontal",
  admin: "admin/operations",
  "mobile-app": "apps/mobile",
  game: "games/gaming",
  slides: "slides/decks",
  motion: "motion/reels",
};
export const KIND_GROUP = {
  "empty-state": "assets/empty-states",
  scene: "assets/scenes",
  background: "assets/blobs-bg",
  decorative: "assets/decorative",
  icon: "assets/icons",
  sprite: "assets/sprites",
  isometric: "assets/isometric",
  animated: "assets/animated",
};
const themeGroup = (t) => t.group || CATEGORY_GROUP[t.category] || "marketing/saas";
const assetGroup = (a) => a.group || KIND_GROUP[a.kind] || "assets/decorative";

/** Which kind wins when two share a slug: `add` resolves in this order. */
const KIND_ORDER = { theme: 0, component: 1, asset: 2, skill: 3 };
/** Components without a `group` of their own (the backlog's catch-all component group). */
const DEFAULT_COMPONENT_GROUP = "components/content";

/**
 * Normalizes /registry.json (1.0.0 has only themes; 1.1 adds components, assets and skills).
 * Relative file URLs are resolved against the registry URL.
 *
 * @param {any} registry  parsed JSON
 * @param {{ registryUrl: string, base: string, warn: (m: string) => void }} ctx
 * @returns {Item[]}
 */
export function normalizeRegistry(registry, { registryUrl, base, warn }) {
  if (!registry || typeof registry !== "object" || !Array.isArray(registry.themes)) {
    throw new CliError(`${registryUrl} is not a Wish Themes registry (no "themes" list)`, {
      hint: "Check the --registry URL; it should be a Wish Themes site origin.",
    });
  }
  const major = Number(String(registry.version || "1").split(".")[0]);
  if (major > 1) {
    warn(`registry version ${registry.version} is newer than this CLI knows; run npx wishthemes@latest.`);
  }
  const abs = (u) => (typeof u === "string" && u ? new URL(u, registryUrl).href : undefined);
  // Registry 1.4: `markdown` is the item's card, the page `show` prints.
  const card = (entry) => (abs(entry.markdown) ? { card: abs(entry.markdown) } : {});
  const list = (v) => (Array.isArray(v) ? v : []);
  // Records without a slug cannot be named or installed; skip rather than show "undefined".
  const entries = (v) => list(v).filter((e) => e && typeof e.slug === "string" && e.slug);

  const themes = entries(registry.themes).map((t) => {
    // Registry 1.2 adds files.media: every bundle file beyond the core ones
    // (photographs and their PHOTOS.md credits), flat beside index.html, which
    // loads them by relative path. Absent before 1.2, so it defaults to none.
    const media = fileList(t.files?.media, abs);
    return {
      id: String(t.slug),
      kind: "theme",
      status: "published",
      title: String(t.title ?? t.slug),
      group: themeGroup(t),
      category: t.category,
      description: String(t.description ?? ""),
      tags: list(t.tags).map(String),
      backlogId: t.backlogId,
      files: [
        ...[
          ["index.html", abs(t.files?.html), t.files?.bytes?.html],
          ["components.html", abs(t.files?.components), t.files?.bytes?.components],
          ["design.md", abs(t.files?.design), t.files?.bytes?.design],
        ]
          .filter(([, url]) => url)
          .map(([name, url, bytes]) => withBytes({ name, url }, bytes)),
        ...media,
      ],
      ...photoSummary(media),
      page: new URL(`themes/${encodeURIComponent(t.slug)}`, base).href,
      ...card(t),
      date: t.date,
      raw: t,
    };
  });

  const assets = entries(registry.assets).map((a) => ({
    id: String(a.slug),
    kind: "asset",
    status: "published",
    title: String(a.title ?? a.slug),
    group: assetGroup(a),
    assetKind: a.kind,
    // Registry 1.3: the preview's format (svg, png, webp, gif). Before 1.3
    // every asset was SVG and had no field, so it stays undefined there.
    assetFormat: typeof a.format === "string" && a.format ? a.format : undefined,
    preview: abs(a.preview),
    description: String(a.description ?? ""),
    tags: list(a.tags).map(String),
    backlogId: a.backlogId,
    files: fileList(a.files, abs),
    page: new URL(`assets/${encodeURIComponent(a.slug)}`, base).href,
    ...card(a),
    date: a.date,
    raw: a,
  }));

  // Standalone UI components (registry 1.1+): index.html plus component.md.
  const components = entries(registry.components).map((c) => ({
    id: String(c.slug),
    kind: "component",
    status: "published",
    title: String(c.title ?? c.slug),
    group: c.group || DEFAULT_COMPONENT_GROUP,
    description: String(c.description ?? ""),
    tags: list(c.tags).map(String),
    backlogId: c.backlogId,
    files: fileList(c.files, abs),
    page: new URL(`components/${encodeURIComponent(c.slug)}`, base).href,
    ...card(c),
    preview: abs(c.preview),
    date: c.date,
    raw: c,
  }));

  const skills = entries(registry.skills).map((s) => ({
    id: String(s.slug),
    kind: "skill",
    status: "published",
    title: String(s.title ?? s.slug),
    group: "skills",
    description: String(s.description ?? ""),
    tags: list(s.tags).map(String),
    files: fileList(s.files, abs),
    raw: s,
  }));

  return [...themes, ...components, ...assets, ...skills];
}

/*
 * The site's own rules (src/lib/catalog.ts): a theme photograph is a flat
 * `photo-*.webp`, and PHOTOS.md holds the credits. Other media files are
 * installed but not counted as photos.
 */
const isThemePhoto = (name) => /^photo-.+\.webp$/i.test(name);
const isPhotoCredits = (name) => name.toLowerCase() === "photos.md";

/**
 * Photo count and credits file for a theme's media, or nothing at all when it
 * has no photos, so themes without them keep exactly their old shape (and JSON).
 */
function photoSummary(media) {
  const photos = media.filter((f) => isThemePhoto(f.name)).length;
  if (!photos) return {};
  const credits = media.find((f) => isPhotoCredits(f.name))?.name;
  return { photos, ...(credits ? { photoCredits: credits } : {}) };
}

/**
 * Media, asset and skill files arrive as [{ name, url }], with `bytes` from
 * registry 1.4 on; names are validated at install time.
 */
function fileList(files, abs) {
  if (!Array.isArray(files)) return [];
  return files.map((f) => withBytes({ name: String(f?.name ?? ""), url: abs(f?.url) ?? "" }, f?.bytes));
}

/** Adds `bytes` only when the registry gave a real size, so older registries keep their shape. */
function withBytes(file, bytes) {
  return Number.isInteger(bytes) && bytes >= 0 ? { ...file, bytes } : file;
}

/**
 * Normalizes /backlog.json into planned items, dropping any the registry
 * already publishes (matched by backlogId), in case the site has not deduped.
 *
 * @param {any} backlog  parsed JSON: { items: [...] } or a bare array
 * @param {Item[]} published
 * @returns {Item[]}
 */
export function normalizeBacklog(backlog, published) {
  const rows = Array.isArray(backlog) ? backlog : backlog?.items;
  if (!Array.isArray(rows)) return [];
  const done = new Set(published.map((p) => p.backlogId?.toUpperCase()).filter(Boolean));
  return rows
    .filter((r) => r && r.id && !done.has(String(r.id).toUpperCase()))
    .sort(sitePlannedOrder)
    .map((r) => {
      const item = {
        id: String(r.id),
        kind: String(r.type || "theme"),
        status: "planned",
        title: String(r.name ?? r.id),
        group: String(r.group ?? ""),
        description: String(r.description ?? ""),
        tags: [],
        tier: r.tier,
        files: [],
        raw: r,
      };
      item.wishUrl = wishUrlFor(item);
      return item;
    });
}

/**
 * Catalog.astro's planned order (tier, then theme/component/asset, then id).
 * Search results with equal scores keep document order, so matching it keeps
 * ties ranked the same on both surfaces.
 */
const TYPE_ORDER = { theme: 0, component: 1, asset: 2 };
function sitePlannedOrder(a, b) {
  return (
    (a.tier ?? 0) - (b.tier ?? 0) ||
    (TYPE_ORDER[a.type] ?? 9) - (TYPE_ORDER[b.type] ?? 9) ||
    String(a.id).localeCompare(String(b.id))
  );
}

/**
 * Finds what the user meant by a slug or id: a published slug (themes, then components, then
 * assets, then skills), a published item's backlog id, a planned id, then a
 * planned item's slugified name ("crm-dashboard" finds "CRM dashboard").
 *
 * @param {string} input
 * @param {Item[]} published
 * @param {Item[]} planned
 * @returns {Item | null}
 */
export function resolveItem(input, published, planned = []) {
  const key = input.trim().toLowerCase();
  const sorted = [...published].sort((a, b) => KIND_ORDER[a.kind] - KIND_ORDER[b.kind]);
  return (
    sorted.find((i) => i.id.toLowerCase() === key) ||
    sorted.find((i) => i.backlogId && i.backlogId.toLowerCase() === key) ||
    planned.find((i) => i.id.toLowerCase() === key) ||
    planned.find((i) => slugify(i.title) === slugify(key)) ||
    null
  );
}

export function slugify(s) {
  return String(s)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Published first, then tier, then id: the order list and search ties use. */
export function compareItems(a, b) {
  const status = (i) => (i.status === "published" ? 0 : 1);
  return (
    status(a) - status(b) ||
    (a.tier ?? 0) - (b.tier ?? 0) ||
    a.id.localeCompare(b.id)
  );
}
