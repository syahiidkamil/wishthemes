import { readFile, readdir } from "node:fs/promises";
import { extname, relative, resolve, sep } from "node:path";
import { getCollection } from "astro:content";
import { createZip, type ZipEntry } from "./createZip";

// Shared by /theme-files/**, /asset-files/**, /component-files/** and
// /skills/**: each serves the files of a bundle folder one by one, plus the
// whole folder as bundle.zip. The endpoints are thin wrappers around
// bundleFilePaths / bundleZipPaths / serveFile / serveZip below.

/** Content collections whose entries are bundle folders under src/content/. */
export type BundleCollection = "themes" | "assets" | "components";

export const contentTypes: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".png": "image/png",
  ".webp": "image/webp",
  // Raster asset sets: animated GIFs, and WebM loops beside them.
  ".gif": "image/gif",
  ".webm": "video/webm",
  ".svg": "image/svg+xml; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".zip": "application/zip",
};

export const contentTypeFor = (name: string) =>
  contentTypes[extname(name).toLowerCase()];

/** Absolute path of a bundle folder, e.g. bundleDir("themes", "inventory-warehouse-admin"). */
export const bundleDir = (collection: BundleCollection, slug: string) =>
  resolve("src/content", collection, slug);

type ServableFile = Awaited<ReturnType<typeof servableFiles>>[number];

/** Static paths for every servable file of every folder: { slug, file } -> the file. */
export async function folderFilePaths(folders: { slug: string; directory: string }[]) {
  const paths = await Promise.all(
    folders.map(async ({ slug, directory }) =>
      (await servableFiles(directory)).map((file) => ({
        params: { slug, file: file.name },
        props: file,
      }))
    )
  );
  return paths.flat();
}

/** Static paths for `/<collection>-files/<slug>/<file>`. */
export async function bundleFilePaths(collection: BundleCollection) {
  const entries = await getCollection(collection);
  return folderFilePaths(
    entries.map((entry) => ({ slug: entry.id, directory: bundleDir(collection, entry.id) }))
  );
}

/** Static paths for `/<collection>-files/<slug>/bundle.zip`. */
export async function bundleZipPaths(collection: BundleCollection) {
  const entries = await getCollection(collection);
  return entries.map((entry) => ({
    params: { slug: entry.id },
    props: { directory: bundleDir(collection, entry.id) },
  }));
}

/** GET handler for a path from bundleFilePaths / folderFilePaths. */
export const serveFile = ({ props }: { props: ServableFile }) =>
  fileResponse(props.sourcePath, props.contentType);

/** GET handler for a path from bundleZipPaths. */
export const serveZip = ({ params, props }: { params: { slug?: string }; props: { directory: string } }) =>
  zipResponse(props.directory, params.slug!);

/**
 * Top-level files of a bundle folder that are served individually: every file
 * with a known content type except index.md, which is site metadata.
 */
export async function servableFiles(directory: string) {
  const entries = await readdir(directory, { withFileTypes: true });
  return entries
    .filter(
      (file) =>
        file.isFile() &&
        !file.name.startsWith(".") &&
        file.name !== "index.md" &&
        Boolean(contentTypeFor(file.name))
    )
    .map((file) => ({
      name: file.name,
      sourcePath: resolve(directory, file.name),
      contentType: contentTypeFor(file.name),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

/** Every file in a bundle folder (recursively), ready to zip. */
async function collectZipEntries(
  directory: string,
  root = directory
): Promise<ZipEntry[]> {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(
    entries
      .filter((entry) => !entry.name.startsWith(".") && entry.name !== "bundle.zip")
      .map(async (entry): Promise<ZipEntry[]> => {
        const path = resolve(directory, entry.name);
        if (entry.isDirectory()) return collectZipEntries(path, root);
        if (!entry.isFile()) return [];
        return [{ name: relative(root, path).split(sep).join("/"), data: await readFile(path) }];
      })
  );
  return files.flat().sort((a, b) => a.name.localeCompare(b.name));
}

/** Response for one bundle file. HTML is never cached so previews stay fresh. */
export async function fileResponse(sourcePath: string, contentType: string) {
  const body = await readFile(sourcePath);
  return new Response(body, {
    headers: {
      "Content-Type": contentType,
      "Cache-Control": contentType.startsWith("text/html")
        ? "no-store"
        : "public, max-age=0, must-revalidate",
    },
  });
}

/** Response for a whole bundle folder as `<slug>.zip`. */
export async function zipResponse(directory: string, slug: string) {
  const archive = createZip(await collectZipEntries(directory));
  return new Response(Uint8Array.from(archive).buffer, {
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="${slug}.zip"`,
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
