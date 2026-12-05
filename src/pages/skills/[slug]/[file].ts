import type { APIRoute, GetStaticPaths } from "astro";
import { readdir } from "node:fs/promises";
import { resolve } from "node:path";
import { folderFilePaths, serveFile } from "../../../lib/bundleFiles";
import { DESIGN_SKILL, RETIRED_SKILL_SLUG } from "../../../config/site";

// Agent skills, served straight from the repo's top-level skills/ folder so
// the file an agent downloads is byte-for-byte the one in git:
// skills/wishthemes/SKILL.md -> /skills/wishthemes/SKILL.md. The skill's
// first address, /skills/design-skill/, serves the same files.
const SKILLS_DIR = resolve("skills");

export const getStaticPaths = (async () => {
  const folders = (await readdir(SKILLS_DIR, { withFileTypes: true })).filter((d) =>
    d.isDirectory()
  );
  return folderFilePaths([
    ...folders.map((folder) => ({ slug: folder.name, directory: resolve(SKILLS_DIR, folder.name) })),
    { slug: RETIRED_SKILL_SLUG, directory: resolve(SKILLS_DIR, DESIGN_SKILL.slug) },
  ]);
}) satisfies GetStaticPaths;

export const GET: APIRoute = serveFile as APIRoute;
