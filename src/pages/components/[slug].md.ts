import type { APIRoute, GetStaticPaths } from "astro";
import { loadCatalog, type CatalogComponent } from "../../lib/catalog";
import { componentCard, markdownResponse } from "../../lib/itemCard";

// /components/<slug>.md: the component's card for agents (src/lib/itemCard.ts).
export const getStaticPaths = (async () => {
  const { components } = await loadCatalog();
  return components.map((component) => ({ params: { slug: component.slug }, props: { component } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props, site }) =>
  markdownResponse(
    componentCard((props as { component: CatalogComponent }).component, {
      base: site!.toString().replace(/\/$/, ""),
    })
  );
