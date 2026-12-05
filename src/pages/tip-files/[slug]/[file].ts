import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection } from "astro:content";
import { folderFilePaths, serveFile } from "../../../lib/bundleFiles";
import { isTipImage, tipDir } from "../../../lib/tips";

// The images of a tip, served as-is under /tip-files/<slug>/<file>. The
// article page shows resized copies (astro:assets); these originals are what
// the Markdown twin links, so an agent gets a stable URL per file name.
export const getStaticPaths = (async () => {
  const posts = await getCollection("tips");
  const paths = await folderFilePaths(posts.map((post) => ({ slug: post.id, directory: tipDir(post.id) })));
  return paths.filter((path) => isTipImage(path.params.file));
}) satisfies GetStaticPaths;

export const GET: APIRoute = serveFile as APIRoute;
