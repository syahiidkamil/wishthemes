import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection } from "astro:content";
import { bundleDir, fileResponse, servableFiles } from "../../../lib/bundleFiles";

// Every file of a published asset set, served as-is under
// /asset-files/<slug>/<file> (the SVGs and usage.md).
export const getStaticPaths: GetStaticPaths = async () => {
  const assets = await getCollection("assets");
  const paths = await Promise.all(
    assets.map(async (asset) =>
      (await servableFiles(bundleDir("assets", asset.id))).map((file) => ({
        params: { slug: asset.id, file: file.name },
        props: file,
      }))
    )
  );
  return paths.flat();
};

export const GET: APIRoute = ({ props }) =>
  fileResponse(props.sourcePath, props.contentType);
