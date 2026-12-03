import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection } from "astro:content";
import { bundleDir, zipResponse } from "../../../lib/bundleFiles";

// The whole asset folder as one download: /asset-files/<slug>/bundle.zip.
export const getStaticPaths: GetStaticPaths = async () => {
  const assets = await getCollection("assets");
  return assets.map((asset) => ({ params: { slug: asset.id } }));
};

export const GET: APIRoute = ({ params }) =>
  zipResponse(bundleDir("assets", params.slug!), params.slug!);
