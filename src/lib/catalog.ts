import { getCollection } from "astro:content";
import backlog from "../data/backlog.json";
import { CATEGORY_GROUP, KIND_GROUP, type BacklogItem } from "../scripts/catalog-search";

// One view of "what exists": published themes and assets, plus the planned
// backlog minus anything already published. The catalog grid, its counts and
// search, /backlog.json, /registry.json and /llms.txt all read this, so a
// published item can never also show up as planned.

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

  const published = claimBacklogIds([
    ...themes.map((t) => ({ ...t, type: "theme" })),
    ...assets.map((a) => ({ ...a, type: "asset" })),
  ]);

  // Tier first, then themes, components, assets, then stable id order.
  const planned = PLANNED.filter((item) => !published.has(item.id)).sort(
    (a, b) =>
      a.tier - b.tier ||
      (TYPE_ORDER[a.type] ?? 9) - (TYPE_ORDER[b.type] ?? 9) ||
      a.id.localeCompare(b.id)
  );

  const plannedOf = (type: string) => planned.filter((i) => i.type === type).length;
  const counts = {
    all: themes.length + assets.length + planned.length,
    web: themes.length + plannedOf("theme"),
    mobile: plannedOf("mobile"),
    slides: plannedOf("slides"),
    component: plannedOf("component"),
    asset: assets.length + plannedOf("asset"),
    tips: plannedOf("tips"),
    other: plannedOf("other"),
    publishedThemes: themes.length,
    publishedAssets: assets.length,
    planned: planned.length,
  };

  return { themes, assets, planned, counts };
}

export type Catalog = Awaited<ReturnType<typeof loadCatalog>>;
