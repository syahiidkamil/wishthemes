import type { APIRoute, GetStaticPaths } from "astro";
import { loadCatalog } from "../../lib/catalog";
import type { CatalogTip } from "../../lib/tips";
import { tipMarkdownResponse } from "../../lib/tipMarkdown";

// /tips/<slug>.md: the post for agents (src/lib/tipMarkdown.ts).
export const getStaticPaths = (async () => {
  const { tips, themes } = await loadCatalog();
  const themeTitles = new Map(themes.map((t) => [t.slug, t.title]));
  return tips.map((tip) => ({ params: { slug: tip.slug }, props: { tip, themeTitles } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props, site }) => {
  const { tip, themeTitles } = props as { tip: CatalogTip; themeTitles: Map<string, string> };
  return tipMarkdownResponse(tip, { base: site!.toString().replace(/\/$/, ""), themeTitles });
};
