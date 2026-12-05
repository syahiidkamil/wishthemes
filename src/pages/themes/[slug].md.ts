import type { APIRoute, GetStaticPaths } from "astro";
import { loadCatalog, type CatalogTheme } from "../../lib/catalog";
import { markdownResponse, themeCard } from "../../lib/itemCard";

// /themes/<slug>.md: the theme's card for agents (src/lib/itemCard.ts).
export const getStaticPaths = (async () => {
  const { themes } = await loadCatalog();
  return themes.map((theme) => ({ params: { slug: theme.slug }, props: { theme } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props, site }) =>
  markdownResponse(
    themeCard((props as { theme: CatalogTheme }).theme, { base: site!.toString().replace(/\/$/, "") })
  );
