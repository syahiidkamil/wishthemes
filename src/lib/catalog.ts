import { stat } from "node:fs/promises";
import { getCollection } from "astro:content";
import backlog from "../data/backlog.json";
import { CATEGORY_GROUP, KIND_GROUP, type BacklogItem } from "../scripts/catalog-search";
import { bundleDir, servableFiles } from "./bundleFiles";
import { formatOf } from "./assetFormats";
import { loadTips } from "./tips";
import { themeFonts } from "./designTokens";
import { designRuleHeadings, whoItSuits, type ThemeInside } from "./themeInside";

// One view of "what exists": published themes, assets and components, plus
// the planned backlog minus anything already published. The catalog grid, its
// tabs, counts and search, /backlog.json, /registry.json and /llms.txt all
// read this, so a published item can never also show up as planned.

/** A planned backlog item; same shape as a /backlog.json entry. */
export type PlannedItem = BacklogItem;

export interface CatalogTheme {
  slug: string;
  title: string;
  category: string;
  description: string;
  frameworks: string[];
  tags: string[];
  thumbnail: string;
  files: { html: string; components: string; design: string; bundle: string };
  links: { preview?: string; source?: string };
  featured: boolean;
  date: Date;
  backlogId?: string;
  /** Shelf position (lower first); see `shelfOrder`. */
  order?: number;
  /** Backlog-style group (`marketing/saas`), used by filters and search. */
  group: string;
  /** Bundle files beyond the core four (photographs, PHOTOS.md); see `themeMedia`. */
  media: ThemeMediaFile[];
  /** Size in bytes of each core file, by name (`index.html`, `design.md`, ...). */
  bytes: Record<string, number>;
  /** What the theme contains, from index.md (optional while backfilling). */
  inside?: ThemeInside;
  /** Who it suits: the first paragraph of the index.md body. */
  suits?: string;
  /** Typefaces from design.md, heading first (`themeFonts`). */
  fonts: string[];
  /** design.md's rule headings as written ("Do and don't", "Adaptation boundaries"). */
  designRules: string[];
}

/** A theme bundle file beyond the core four, e.g. `photo-lobby.webp` or `PHOTOS.md`. */
export interface ThemeMediaFile {
  name: string;
  /** Site-relative URL (`/theme-files/<slug>/<name>`). */
  url: string;
  bytes: number;
}

export interface CatalogAsset {
  slug: string;
  title: string;
  kind: string;
  description: string;
  tags: string[];
  files: string[];
  /** Site-relative URL of the image used on cards (SVG, PNG, WebP or GIF). */
  preview: string;
  /** The preview file's format (`svg`, `png`, `webp`, `gif`); see src/lib/assetFormats.ts. */
  format: string;
  featured: boolean;
  date: Date;
  backlogId?: string;
  group: string;
  /** Whether the set ships a usage.md (the contract says it should). */
  hasUsage: boolean;
  /** Size in bytes of each file in the folder, by name. */
  bytes: Record<string, number>;
}

export interface CatalogComponent {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  /** Site-relative URL of the live component (index.html). */
  preview: string;
  /** Top-level files shipped in the bundle, e.g. index.html, component.md. */
  files: string[];
  featured: boolean;
  date: Date;
  backlogId: string;
  /** Always the fulfilled backlog item's group (`components/inputs`). */
  group: string;
  /** Size in bytes of each file in the folder, by name. */
  bytes: Record<string, number>;
}

/** A catalog tab: a format with its item count. Empty tabs are not listed. */
export interface CatalogTab {
  id: string;
  label: string;
  count: number;
}

/**
 * Theme groups that get a tab of their own instead of a chip under Themes.
 * They stay themes in the data (same bundle, registry `themes[]`, CLI); only
 * the catalog files them apart, because people look for a deck or a reel as
 * a format of its own, not as a kind of website.
 */
export const OWN_TAB_GROUPS = new Set(["slides", "motion"]);

/** The catalog tab an item sits under (data-type in the grid). */
export function tabOf(type: string, group: string): string {
  const top = group.split("/")[0];
  return type === "theme" && OWN_TAB_GROUPS.has(top) ? top : type;
}

// Tab id = tabOf(item) (data-type in the grid). Order is the display order.
const TAB_LABELS: [id: string, label: string][] = [
  ["theme", "Themes"],
  ["mobile", "Mobile"],
  ["slides", "Slides"],
  ["motion", "Motion"],
  ["component", "Components"],
  ["asset", "Assets"],
  // Design articles (src/lib/tips.ts). Not items: no Ready / Planned split.
  ["tips", "Tips"],
  ["other", "Others"],
];

// Files a component bundle must ship besides index.md (see the plan's contract).
const COMPONENT_FILES = ["index.html", "component.md"];
// Files every theme bundle ships, each with its own registry key; anything
// else served from the folder is media (photographs and their PHOTOS.md).
const THEME_CORE_FILES = ["index.html", "components.html", "design.md", "thumbnail.png"];
/** A theme photograph: `photo-*.webp`, flat in the bundle (see the reference-grounded brief). */
export const isThemePhoto = (name: string) => /^photo-.+\.webp$/i.test(name);

/** Theme category -> the Web tab's filter bucket (`?category=` deep links). */
export const CATEGORY_BUCKET: Record<string, string> = Object.fromEntries(
  Object.entries(CATEGORY_GROUP).map(([cat, group]) => [cat, group.split("/")[0]])
);

/**
 * A theme category as people read it: `mobile-app` -> "Mobile app",
 * `game` -> "Game", `saas` -> "SaaS". The slug stays the data value (registry,
 * URLs, `?category=`); this is display only. Pass `inline` for mid-sentence
 * use ("All mobile app themes"). Unknown slugs still read as words.
 */
const CATEGORY_LABEL: Record<string, string> = { saas: "SaaS" };
export function categoryLabel(category: string, inline = false): string {
  const special = CATEGORY_LABEL[category];
  if (special) return special;
  const words = category.replace(/-/g, " ");
  return inline ? words : words.charAt(0).toUpperCase() + words.slice(1);
}

const PLANNED = backlog as PlannedItem[];
const PLANNED_BY_ID = new Map(PLANNED.map((item) => [item.id, item]));
const TYPE_ORDER: Record<string, number> = { theme: 0, component: 1, asset: 2 };

const newestFirst = <T extends { date: Date; title: string }>(a: T, b: T) =>
  b.date.getTime() - a.date.getTime() || a.title.localeCompare(b.title);

/**
 * Display order for published themes on the catalog and home: themes with an
 * `order` lead, lowest first, so the strongest and most different cards open
 * the shelf; the rest keep newest-first. Ties fall back to newest-first too.
 * The registry keeps plain newest-first: agents do not need the curation.
 */
export const shelfOrder = (a: CatalogTheme, b: CatalogTheme) => {
  const ao = a.order ?? Number.POSITIVE_INFINITY;
  const bo = b.order ?? Number.POSITIVE_INFINITY;
  return ao === bo ? newestFirst(a, b) : ao < bo ? -1 : 1;
};

/** Cards per type on the home grid; it shows the catalog's range, not nine themes. */
const HOME_MIX = { theme: 6, asset: 2, component: 1 } as const;
export const HOME_SIZE = 9;

const featuredFirst = <T extends { featured: boolean }>(list: T[]) =>
  [...list].sort((a, b) => Number(b.featured) - Number(a.featured));

/**
 * Slugs of the published items the home grid opens with: the first themes by
 * shelf order, then assets and components (featured first, then newest; the
 * lists arrive newest-first and the sort is stable). A type with too few items
 * gives its slots to more themes, then to assets and components in turn.
 *
 * @param shelf themes already in shelf order
 */
export function homeSelection(
  shelf: CatalogTheme[],
  assets: CatalogAsset[],
  components: CatalogComponent[]
): string[] {
  const pools = { theme: shelf, asset: featuredFirst(assets), component: featuredFirst(components) };
  const picks = (Object.keys(HOME_MIX) as (keyof typeof HOME_MIX)[]).flatMap((type) =>
    pools[type].slice(0, HOME_MIX[type])
  );
  const left = <T>(list: T[]) => list.filter((item) => !picks.includes(item as never));
  // Spare slots go to more themes first; past those, assets and components
  // alternate, so a catalog with one theme still opens with a mix of both.
  const rest = [...left(pools.theme), ...interleave(left(pools.asset), left(pools.component))];
  return [...picks, ...rest].slice(0, HOME_SIZE).map((item) => item.slug);
}

/** a1, b1, a2, b2, ... then whatever is left of the longer list. */
function interleave<A, B>(a: A[], b: B[]): (A | B)[] {
  const out: (A | B)[] = [];
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if (i < a.length) out.push(a[i]);
    if (i < b.length) out.push(b[i]);
  }
  return out;
}

/**
 * Fail the build when a published item claims a backlog id that does not
 * exist, belongs to another type, or is already claimed: any of those would
 * silently double-count the catalog.
 */
function claimBacklogIds(claims: { slug: string; backlogId?: string; type: string }[]) {
  const claimed = new Map<string, string>();
  for (const { slug, backlogId, type } of claims) {
    if (!backlogId) continue;
    const item = PLANNED_BY_ID.get(backlogId);
    if (!item) throw new Error(`${slug}: backlogId ${backlogId} is not in src/data/backlog.json`);
    if (item.type !== type) {
      throw new Error(`${slug}: backlogId ${backlogId} is a planned ${item.type}, not a ${type}`);
    }
    const other = claimed.get(backlogId);
    if (other) throw new Error(`${slug}: backlogId ${backlogId} is already claimed by ${other}`);
    claimed.set(backlogId, slug);
  }
  return new Set(claimed.keys());
}

export async function loadCatalog() {
  const themeEntries = await getCollection("themes");
  const assetEntries = await getCollection("assets");
  const componentEntries = await getCollection("components");
  const usageIds = new Set((await getCollection("assetUsage")).map((u) => u.id));

  const mediaById = new Map(
    await Promise.all(themeEntries.map(async ({ id }) => [id, await themeMedia(id)] as const))
  );
  const themeBytes = new Map(
    await Promise.all(
      themeEntries.map(async ({ id }) => [id, await folderBytes(bundleDir("themes", id))] as const)
    )
  );
  const assetBytes = new Map(
    await Promise.all(
      assetEntries.map(async ({ id }) => [id, await folderBytes(bundleDir("assets", id))] as const)
    )
  );
  const designById = new Map((await getCollection("designs")).map((d) => [d.id, d]));
  const themes: CatalogTheme[] = themeEntries
    .map(({ id, data, body }) => ({
      slug: id,
      title: data.title,
      category: data.category,
      description: data.description,
      frameworks: data.frameworks,
      tags: data.tags,
      thumbnail: data.thumbnail,
      files: data.files,
      links: data.links,
      featured: data.featured,
      date: data.date,
      backlogId: data.backlogId,
      ...(data.order !== undefined ? { order: data.order } : {}),
      group: PLANNED_BY_ID.get(data.backlogId ?? "")?.group ?? CATEGORY_GROUP[data.category],
      media: mediaById.get(id) ?? [],
      bytes: themeBytes.get(id) ?? {},
      ...(data.inside ? { inside: data.inside } : {}),
      suits: whoItSuits(body),
      fonts: themeFonts(designById.get(id)?.data),
      designRules: designRuleHeadings(designById.get(id)?.body),
    }))
    .sort(newestFirst);

  const assets: CatalogAsset[] = assetEntries
    .map(({ id, data }) => ({
      slug: id,
      title: data.title,
      kind: data.kind,
      description: data.description,
      tags: data.tags,
      files: data.files,
      preview: `/asset-files/${id}/${data.preview}`,
      format: formatOf(data.preview),
      featured: data.featured,
      date: data.date,
      backlogId: data.backlogId,
      group: PLANNED_BY_ID.get(data.backlogId ?? "")?.group ?? KIND_GROUP[data.kind],
      hasUsage: usageIds.has(id),
      bytes: assetBytes.get(id) ?? {},
    }))
    .sort(newestFirst);

  const components: CatalogComponent[] = (
    await Promise.all(componentEntries.map(({ id, data }) => toComponent(id, data)))
  ).sort(newestFirst);

  const fulfilled = claimBacklogIds([
    ...themes.map((t) => ({ ...t, type: "theme" })),
    ...assets.map((a) => ({ ...a, type: "asset" })),
    ...components.map((c) => ({ ...c, type: "component" })),
  ]);

  // Tier first, then themes, components, assets, then stable id order.
  const planned = PLANNED.filter((item) => !fulfilled.has(item.id)).sort(
    (a, b) =>
      a.tier - b.tier ||
      (TYPE_ORDER[a.type] ?? 9) - (TYPE_ORDER[b.type] ?? 9) ||
      a.id.localeCompare(b.id)
  );

  const tips = await loadTips(new Set(themes.map((t) => t.slug)));

  // Published items per tab: decks and motion templates leave the Themes count.
  // Tips get their tab here, but they are articles, not items: they stay out
  // of `published` (the All chip, the Ready count, the registry, llms.txt's
  // item count).
  const publishedOf: Record<string, number> = {
    asset: assets.length,
    component: components.length,
    tips: tips.length,
  };
  for (const t of themes) {
    const tab = tabOf("theme", t.group);
    publishedOf[tab] = (publishedOf[tab] ?? 0) + 1;
  }
  const published = themes.length + assets.length + components.length;
  const counts = {
    all: published + planned.length,
    published,
    /** Published items per tab id (theme, slides, motion, component, asset), plus posts under `tips`. */
    publishedByTab: publishedOf,
    publishedThemes: publishedOf.theme ?? 0,
    publishedAssets: assets.length,
    publishedComponents: components.length,
    planned: planned.length,
  };

  // A format with nothing published and nothing planned gets no tab, so the
  // catalog never offers a filter that can only show an empty grid.
  const tabs: CatalogTab[] = TAB_LABELS.map(([id, label]) => ({
    id,
    label,
    count: (publishedOf[id] ?? 0) + planned.filter((i) => tabOf(i.type, i.group) === id).length,
  })).filter((tab) => tab.count > 0);

  return { themes, assets, components, planned, tips, counts, tabs };
}

/**
 * A theme bundle's media: every servable top-level file other than the core
 * four, in name order. Served at /theme-files/<slug>/<name> and zipped with the
 * bundle like the rest; the registry lists them as `files.media`.
 */
export async function themeMedia(slug: string): Promise<ThemeMediaFile[]> {
  const files = (await servableFiles(bundleDir("themes", slug))).filter(
    (f) => !THEME_CORE_FILES.includes(f.name)
  );
  return Promise.all(
    files.map(async (f) => ({
      name: f.name,
      url: `/theme-files/${slug}/${f.name}`,
      bytes: (await stat(f.sourcePath)).size,
    }))
  );
}

/** Size in bytes of every servable file in a bundle folder, by file name. */
export async function folderBytes(directory: string): Promise<Record<string, number>> {
  const files = await servableFiles(directory);
  const sizes = await Promise.all(files.map(async (f) => (await stat(f.sourcePath)).size));
  return Object.fromEntries(files.map((f, i) => [f.name, sizes[i]]));
}

/**
 * Human file size in decimal units ("640 KB", "2.1 MB"). Lives here, not in the
 * theme page's frontmatter: the Astro compiler's scanner read the divisions in
 * that one-liner as a regex literal and broke the getStaticPaths hoist.
 */
export function fileSize(bytes: number): string {
  if (bytes >= 1_000_000) return `${(bytes / 1_000_000).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1000))} KB`;
}

/** A component entry plus its bundle files; throws if a required file is missing. */
async function toComponent(
  id: string,
  data: { title: string; description: string; tags: string[]; backlogId: string; featured: boolean; date: Date }
): Promise<CatalogComponent> {
  const bytes = await folderBytes(bundleDir("components", id));
  const files = Object.keys(bytes);
  const missing = COMPONENT_FILES.filter((name) => !files.includes(name));
  if (missing.length) {
    throw new Error(`components/${id}: index.md exists but ${missing.join(" and ")} is missing`);
  }
  return {
    slug: id,
    title: data.title,
    description: data.description,
    tags: data.tags,
    preview: `/component-files/${id}/index.html`,
    // The contract files first, in contract order, then anything extra.
    files: [...COMPONENT_FILES, ...files.filter((name) => !COMPONENT_FILES.includes(name))],
    featured: data.featured,
    date: data.date,
    backlogId: data.backlogId,
    group: PLANNED_BY_ID.get(data.backlogId)?.group ?? "",
    bytes,
  };
}

export type Catalog = Awaited<ReturnType<typeof loadCatalog>>;
