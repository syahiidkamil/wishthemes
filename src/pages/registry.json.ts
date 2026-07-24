import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

// Static machine-readable registry served at /registry.json.
// One source of truth shared by the website catalog and by AI coding
// agents / the (future) `npx wish-themes` CLI. Absolute URLs are
// built from `site` in astro.config.mjs so external fetchers get full links.
export const GET: APIRoute = async ({ site }) => {
  const base = site ? site.toString().replace(/\/$/, "") : "";
  const abs = (path: string) => (path.startsWith("http") ? path : base + path);

  const entries = await getCollection("themes");

  const themes = entries
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
    .map((t) => ({
      slug: t.id,
      title: t.data.title,
      category: t.data.category,
      tags: t.data.tags,
      frameworks: t.data.frameworks,
      description: t.data.description,
      thumbnail: abs(t.data.thumbnail),
      files: {
        html: abs(t.data.files.html),
        components: abs(t.data.files.components),
        design: abs(t.data.files.design),
        bundle: abs(t.data.files.bundle),
      },
      links: t.data.links,
      featured: t.data.featured,
      date: t.data.date.toISOString().slice(0, 10),
    }));

  const body = {
    version: "1.0.0",
    generatedAt: new Date().toISOString(),
    count: themes.length,
    themes,
  };

  return new Response(JSON.stringify(body, null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
