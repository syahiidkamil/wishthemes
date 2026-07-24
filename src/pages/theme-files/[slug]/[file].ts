import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection } from "astro:content";
import { readFile, readdir } from "node:fs/promises";
import { extname, resolve } from "node:path";

const contentTypes: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".zip": "application/zip",
};

export const getStaticPaths: GetStaticPaths = async () => {
  const themes = await getCollection("themes");

  const paths = await Promise.all(
    themes.map(async (theme) => {
      const themeDirectory = resolve("src/content/themes", theme.id);
      const files = await readdir(themeDirectory, { withFileTypes: true });

      return files
        .filter(
          (file) =>
            file.isFile() &&
            file.name !== "index.md" &&
            Boolean(contentTypes[extname(file.name).toLowerCase()])
        )
        .map((file) => ({
          params: { slug: theme.id, file: file.name },
          props: {
            sourcePath: resolve(themeDirectory, file.name),
            contentType: contentTypes[extname(file.name).toLowerCase()],
          },
        }));
    })
  );

  return paths.flat();
};

export const GET: APIRoute = async ({ props }) => {
  const body = await readFile(props.sourcePath);

  return new Response(body, {
    headers: {
      "Content-Type": props.contentType,
      "Cache-Control": props.contentType.startsWith("text/html")
        ? "no-store"
        : "public, max-age=0, must-revalidate",
    },
  });
};
