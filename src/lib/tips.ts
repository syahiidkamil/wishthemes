import { existsSync } from "node:fs";
import { resolve } from "node:path";
import type { ImageMetadata } from "astro";
import { getCollection } from "astro:content";
import type { SearchDoc } from "../scripts/catalog-search";

// Tips: short design articles, written like blog posts and grounded in the
// catalog's themes. One folder per post under src/content/tips/<slug>/:
// index.md plus its images. loadCatalog() calls loadTips(), so the catalog,
// the article pages, their Markdown twins and /llms.txt read one list.
// Decision record: docs/decision_logs/2026-12-05-tips.md.

/** Image formats a post may use; the only files /tip-files/<slug>/ serves. */
export const TIP_IMAGE_FORMATS = ["png", "webp", "svg"] as const;
const TIP_IMAGE = new RegExp(`\\.(${TIP_IMAGE_FORMATS.join("|")})$`, "i");
export const isTipImage = (name: string) => TIP_IMAGE.test(name);

/** Reading speed for the "N min read" label. */
const WORDS_PER_MINUTE = 220;

export interface CatalogTip {
  slug: string;
  title: string;
  description: string;
  date: Date;
  tags: string[];
  /** Slugs of published themes the post shows, in the author's order. */
  themes: string[];
  /** The cover's file name in the post's folder, when it has one. */
  cover?: string;
  sources: { title: string; url: string }[];
  words: number;
  /** Words / 220, rounded up; at least 1. */
  minutes: number;
  /** The post's Markdown body, without front matter. */
  body: string;
}

/** Absolute path of a post's folder. */
export const tipDir = (slug: string) => resolve("src/content/tips", slug);

/**
 * Words a reader reads: link and image targets, Markdown punctuation and
 * table rules do not count; code does, since the reader reads it too.
 */
export function countWords(markdown: string): number {
  const text = markdown
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\]\([^)]*\)/g, "]")
    .replace(/^\s*\[[^\]]+\]:\s*\S+.*$/gm, "");
  return (text.match(/[\p{L}\p{N}][\p{L}\p{N}'’.-]*/gu) ?? []).length;
}

export const readingMinutes = (words: number) => Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));

/** "5 December 2026". UTC, so the day never shifts with the build machine's zone. */
export const tipDate = (date: Date) =>
  date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** "2026-12-05", for <time datetime> and the Markdown twin. */
export const tipDay = (date: Date) => date.toISOString().slice(0, 10);

const newestFirst = (a: CatalogTip, b: CatalogTip) =>
  b.date.getTime() - a.date.getTime() || a.title.localeCompare(b.title);

/**
 * Every post, newest first. Throws (failing the build) when a post names a
 * theme that is not published or a cover that is not in its folder: either
 * would ship a broken card or link.
 *
 * @param themeSlugs slugs of the published themes
 */
export async function loadTips(themeSlugs: Set<string>): Promise<CatalogTip[]> {
  const entries = await getCollection("tips");
  return entries
    .map(({ id, data, body = "" }) => {
      const unknown = data.themes.filter((slug) => !themeSlugs.has(slug));
      if (unknown.length) {
        throw new Error(`tips/${id}: themes ${unknown.join(", ")} ${unknown.length === 1 ? "is not a" : "are not"} published theme${unknown.length === 1 ? "" : "s"} (src/content/themes/)`);
      }
      if (data.cover && !existsSync(resolve(tipDir(id), data.cover))) {
        throw new Error(`tips/${id}: cover ${data.cover} is not in src/content/tips/${id}/`);
      }
      const words = countWords(body);
      return {
        slug: id,
        title: data.title,
        description: data.description,
        date: data.date,
        tags: data.tags,
        themes: data.themes,
        ...(data.cover ? { cover: data.cover } : {}),
        sources: data.sources,
        words,
        minutes: readingMinutes(words),
        body,
      };
    })
    .sort(newestFirst);
}

/** Catalog id of a post: prefixed, so a post never collides with an item slug. */
export const tipId = (slug: string) => `tip:${slug}`;

/**
 * Search documents for posts. They are kept apart from toSearchDocs: the CLI
 * builds the items' index with that function, and keeping tips out of it
 * keeps the site's item ranking identical to `wishthemes find`. The browser
 * ranks them in a second index (src/scripts/catalog-ui.ts, loadSearch).
 */
export const tipSearchDocs = (tips: CatalogTip[]): SearchDoc[] =>
  tips.map((t) => ({
    id: tipId(t.slug),
    name: t.title,
    group: "tips",
    extra: `${t.description} ${t.tags.join(" ")} tip article`,
    published: true,
  }));

// Cover images, through astro:assets so cards get resized WebP copies
// instead of the full-size file. Keyed by "<slug>/<file>".
const coverModules = import.meta.glob<{ default: ImageMetadata }>(
  "/src/content/tips/*/*.{png,webp,svg,PNG,WEBP,SVG}"
);

/** The cover's image metadata for <Image>, or undefined when the post has none. */
export async function coverImage(tip: CatalogTip): Promise<ImageMetadata | undefined> {
  if (!tip.cover) return undefined;
  const load = coverModules[`/src/content/tips/${tip.slug}/${tip.cover}`];
  return load ? (await load()).default : undefined;
}
