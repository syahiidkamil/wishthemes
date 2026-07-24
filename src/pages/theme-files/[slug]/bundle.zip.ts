import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection } from "astro:content";
import { readFile, readdir } from "node:fs/promises";
import { relative, resolve, sep } from "node:path";
import { createZip, type ZipEntry } from "../../../lib/createZip";

async function collectThemeFiles(
  directory: string,
  root = directory
): Promise<ZipEntry[]> {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(
    entries
      .filter((entry) => !entry.name.startsWith(".") && entry.name !== "bundle.zip")
      .map(async (entry): Promise<ZipEntry[]> => {
        const path = resolve(directory, entry.name);
        if (entry.isDirectory()) return collectThemeFiles(path, root);
        if (!entry.isFile()) return [];

        return [
          {
            name: relative(root, path).split(sep).join("/"),
            data: await readFile(path),
          },
        ];
      })
  );

  return files.flat().sort((a, b) => a.name.localeCompare(b.name));
}

export const getStaticPaths: GetStaticPaths = async () => {
  const themes = await getCollection("themes");
  return themes.map((theme) => ({
    params: { slug: theme.id },
    props: {
      slug: theme.id,
      themeDirectory: resolve("src/content/themes", theme.id),
    },
  }));
};

export const GET: APIRoute = async ({ props }) => {
  const archive = createZip(await collectThemeFiles(props.themeDirectory));
  const body = Uint8Array.from(archive).buffer;

  return new Response(body, {
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="${props.slug}.zip"`,
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
};
