import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection } from "astro:content";
import { bundleDir, zipResponse } from "../../../lib/bundleFiles";

// The whole theme folder as one download: /theme-files/<slug>/bundle.zip.
export const getStaticPaths: GetStaticPaths = async () => {
  const themes = await getCollection("themes");
  return themes.map((theme) => ({ params: { slug: theme.id } }));
};

export const GET: APIRoute = ({ params }) =>
  zipResponse(bundleDir("themes", params.slug!), params.slug!);
