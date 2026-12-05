import type { APIRoute, GetStaticPaths } from "astro";
import { loadCatalog, type CatalogAsset } from "../../lib/catalog";
import { assetCard, markdownResponse } from "../../lib/itemCard";

// /assets/<slug>.md: the asset's card for agents (src/lib/itemCard.ts).
export const getStaticPaths = (async () => {
  const { assets } = await loadCatalog();
  return assets.map((asset) => ({ params: { slug: asset.slug }, props: { asset } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props, site }) =>
  markdownResponse(
    assetCard((props as { asset: CatalogAsset }).asset, { base: site!.toString().replace(/\/$/, "") })
  );
