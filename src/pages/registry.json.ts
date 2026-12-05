import type { APIRoute } from "astro";
import { stat } from "node:fs/promises";
import { resolve } from "node:path";
import { loadCatalog } from "../lib/catalog";
import { cardPath } from "../lib/itemCard";
import { DESIGN_SKILL } from "../config/site";
import { formatOf } from "../lib/assetFormats";
import type { RegistryAsset, RegistryComponent, RegistryTheme } from "../scripts/catalog-search";

// Static machine-readable registry served at /registry.json, version 1.4:
// published themes, components, assets, and the agent skill. One source of
// truth shared by the website catalog, AI coding agents, and the
// `wishthemes` CLI. Absolute URLs come from `site` in astro.config.mjs so
// external fetchers get full links. 1.1 is additive over 1.0: `count` still
// counts themes, and `backlogId`, `group`, `assets`, `components`, and
// `skills` are new. 1.2 is additive over 1.1: a theme's `files.media` lists
// the bundle files beyond the core four (photographs and PHOTOS.md) as
// `{ name, url }`, always present, empty when there are none, like asset files.
// 1.3 is additive over 1.2, for raster assets (sprite sheets, isometric
// renders, animated GIFs): every asset `files[]` entry gains `format`, its
// extension (`svg`, `png`, `webp`, `gif`, `webm`, `json`, and `md` for
// usage.md), and each asset gains a top-level `format`, its preview's. An
// asset without `format` (a 1.2 registry) is SVG.
// 1.4 is additive over 1.3, so a reader can decide what a file costs before it
// fetches it: every item gains `markdown`, the URL of its card
// (src/lib/itemCard.ts), and every file gains its size in bytes. Files listed
// as `{ name, url }` gain `bytes`; a theme's keyed files gain `files.bytes`,
// keyed the same way (`html`, `components`, `design`, `thumbnail`).
// `group` is the resolved catalog group (the fulfilled backlog item's group,
// else the category/kind fallback): /backlog.json drops that item, so without
// it the CLI could not place or rank a published item the way the site does.
export const GET: APIRoute = async ({ site }) => {
  const base = site ? site.toString().replace(/\/$/, "") : "";
  const abs = (path: string) => (path.startsWith("http") ? path : base + path);
  const day = (date: Date) => date.toISOString().slice(0, 10);

  const {
    themes: catalogThemes,
    assets: catalogAssets,
    components: catalogComponents,
  } = await loadCatalog();

  const themes = catalogThemes.map((t): RegistryTheme => {
    return {
      slug: t.slug,
      title: t.title,
      category: t.category,
      tags: t.tags,
      frameworks: t.frameworks,
      description: t.description,
      thumbnail: abs(t.thumbnail),
      files: {
        html: abs(t.files.html),
        components: abs(t.files.components),
        design: abs(t.files.design),
        bundle: abs(t.files.bundle),
        media: t.media.map((m) => ({ name: m.name, url: abs(m.url), bytes: m.bytes })),
        bytes: {
          html: t.bytes["index.html"],
          components: t.bytes["components.html"],
          design: t.bytes["design.md"],
          thumbnail: t.bytes["thumbnail.png"],
        },
      },
      markdown: abs(cardPath("theme", t.slug)),
      links: Object.fromEntries(
        Object.entries(t.links).map(([key, url]) => [key, url && abs(url)])
      ),
      featured: t.featured,
      date: day(t.date),
      ...(t.backlogId ? { backlogId: t.backlogId } : {}),
      group: t.group,
    };
  });

  const assets = catalogAssets.map((a): RegistryAsset => {
    const fileUrl = (name: string) => abs(`/asset-files/${a.slug}/${name}`);
    return {
      slug: a.slug,
      title: a.title,
      kind: a.kind,
      format: a.format,
      tags: a.tags,
      description: a.description,
      preview: abs(a.preview),
      files: [...a.files, ...(a.hasUsage ? ["usage.md"] : [])].map((name) => ({
        name,
        url: fileUrl(name),
        format: formatOf(name),
        bytes: a.bytes[name],
      })),
      bundle: fileUrl("bundle.zip"),
      markdown: abs(cardPath("asset", a.slug)),
      ...(a.backlogId ? { backlogId: a.backlogId } : {}),
      group: a.group,
      date: day(a.date),
    };
  });

  const components = catalogComponents.map((c): RegistryComponent => {
    const fileUrl = (name: string) => abs(`/component-files/${c.slug}/${name}`);
    return {
      slug: c.slug,
      title: c.title,
      group: c.group,
      tags: c.tags,
      description: c.description,
      preview: abs(c.preview),
      files: c.files.map((name) => ({ name, url: fileUrl(name), bytes: c.bytes[name] })),
      bundle: fileUrl("bundle.zip"),
      markdown: abs(cardPath("component", c.slug)),
      backlogId: c.backlogId,
      date: day(c.date),
    };
  });

  const skills = [
    {
      slug: DESIGN_SKILL.slug,
      title: DESIGN_SKILL.title,
      description: DESIGN_SKILL.description,
      files: [
        {
          name: "SKILL.md",
          url: abs(DESIGN_SKILL.path),
          bytes: (await stat(resolve("skills", DESIGN_SKILL.slug, "SKILL.md"))).size,
        },
      ],
    },
  ];

  const body = {
    version: "1.4.0",
    generatedAt: new Date().toISOString(),
    count: themes.length,
    themes,
    assets,
    components,
    skills,
  };

  return new Response(JSON.stringify(body, null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
