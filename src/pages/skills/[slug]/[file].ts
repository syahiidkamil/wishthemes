import type { APIRoute, GetStaticPaths } from "astro";
import { readdir } from "node:fs/promises";
import { resolve } from "node:path";
import { fileResponse, servableFiles } from "../../../lib/bundleFiles";

// Agent skills, served straight from the repo's top-level skills/ folder so
// the file an agent downloads is byte-for-byte the one in git:
// skills/design-skill/SKILL.md -> /skills/design-skill/SKILL.md.
const SKILLS_DIR = resolve("skills");

export const getStaticPaths: GetStaticPaths = async () => {
  const folders = (await readdir(SKILLS_DIR, { withFileTypes: true })).filter((d) =>
    d.isDirectory()
  );
  const paths = await Promise.all(
    folders.map(async (folder) =>
      (await servableFiles(resolve(SKILLS_DIR, folder.name))).map((file) => ({
        params: { slug: folder.name, file: file.name },
        props: file,
      }))
    )
  );
  return paths.flat();
};

export const GET: APIRoute = ({ props }) =>
  fileResponse(props.sourcePath, props.contentType);
