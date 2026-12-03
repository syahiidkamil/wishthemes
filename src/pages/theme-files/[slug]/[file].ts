import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection } from "astro:content";
import { bundleDir, fileResponse, servableFiles } from "../../../lib/bundleFiles";

// Every file of a published theme bundle, served as-is under
// /theme-files/<slug>/<file> (index.html, components.html, design.md, ...).
export const getStaticPaths: GetStaticPaths = async () => {
  const themes = await getCollection("themes");
  const paths = await Promise.all(
    themes.map(async (theme) =>
      (await servableFiles(bundleDir("themes", theme.id))).map((file) => ({
        params: { slug: theme.id, file: file.name },
        props: file,
      }))
    )
  );
  return paths.flat();
};

export const GET: APIRoute = ({ props }) =>
  fileResponse(props.sourcePath, props.contentType);
