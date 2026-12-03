import { readFile, readdir } from "node:fs/promises";
import { extname, relative, resolve, sep } from "node:path";
import { createZip, type ZipEntry } from "./createZip";

// Shared by /theme-files/** and /asset-files/**: both serve the files of a
// content bundle folder one by one, plus the whole folder as bundle.zip.

export const contentTypes: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".zip": "application/zip",
};

export const contentTypeFor = (name: string) =>
  contentTypes[extname(name).toLowerCase()];

/** Absolute path of a bundle folder, e.g. bundleDir("themes", "crm-dashboard"). */
export const bundleDir = (collection: "themes" | "assets", slug: string) =>
  resolve("src/content", collection, slug);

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
