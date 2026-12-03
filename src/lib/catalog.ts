import { getCollection } from "astro:content";
import backlog from "../data/backlog.json";
import { CATEGORY_GROUP, KIND_GROUP, type BacklogItem } from "../scripts/catalog-search";
import { bundleDir, servableFiles } from "./bundleFiles";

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
}

export interface CatalogAsset {
  slug: string;
  title: string;
  kind: string;
  description: string;
  tags: string[];
  files: string[];
  /** Site-relative URL of the SVG used on cards. */
  preview: string;
  featured: boolean;
  date: Date;
  backlogId?: string;
  group: string;
  /** Whether the set ships a usage.md (the contract says it should). */
  hasUsage: boolean;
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
}

/** A catalog tab: a format with its item count. Empty tabs are not listed. */
export interface CatalogTab {
  id: string;
  label: string;
  count: number;
}

// Tab id = item `type` (data-type in the grid). Order is the display order.
const TAB_LABELS: [id: string, label: string][] = [
  ["theme", "Web"],
  ["mobile", "Mobile"],
  ["slides", "Slides"],
  ["component", "Components"],
  ["asset", "Assets"],
  ["tips", "Tips & Options"],
  ["other", "Others"],
];

// Files a component bundle must ship besides index.md (see the plan's contract).
const COMPONENT_FILES = ["index.html", "component.md"];

/** Theme category -> the Web tab's filter bucket (`?category=` deep links). */
export const CATEGORY_BUCKET: Record<string, string> = Object.fromEntries(
  Object.entries(CATEGORY_GROUP).map(([cat, group]) => [cat, group.split("/")[0]])
);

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
 * gives its slots to more themes, then to whatever else is published.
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
  const rest = [...pools.theme, ...pools.asset, ...pools.component].filter((item) => !picks.includes(item));
  return [...picks, ...rest].slice(0, HOME_SIZE).map((item) => item.slug);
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

  const themes: CatalogTheme[] = themeEntries
    .map(({ id, data }) => ({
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
      featured: data.featured,
      date: data.date,
      backlogId: data.backlogId,
      group: PLANNED_BY_ID.get(data.backlogId ?? "")?.group ?? KIND_GROUP[data.kind],
      hasUsage: usageIds.has(id),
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

  const publishedOf: Record<string, number> = {
    theme: themes.length,
    asset: assets.length,
    component: components.length,
  };
  const published = themes.length + assets.length + components.length;
  const counts = {
    all: published + planned.length,
    published,
    publishedThemes: themes.length,
    publishedAssets: assets.length,
    publishedComponents: components.length,
    planned: planned.length,
  };

  // A format with nothing published and nothing planned gets no tab, so the
  // catalog never offers a filter that can only show an empty grid.
  const tabs: CatalogTab[] = TAB_LABELS.map(([id, label]) => ({
    id,
    label,
    count: (publishedOf[id] ?? 0) + planned.filter((i) => i.type === id).length,
  })).filter((tab) => tab.count > 0);

  return { themes, assets, components, planned, counts, tabs };
}

/** A component entry plus its bundle files; throws if a required file is missing. */
async function toComponent(
  id: string,
  data: { title: string; description: string; tags: string[]; backlogId: string; featured: boolean; date: Date }
): Promise<CatalogComponent> {
  const files = (await servableFiles(bundleDir("components", id))).map((f) => f.name);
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
  };
}

export type Catalog = Awaited<ReturnType<typeof loadCatalog>>;
