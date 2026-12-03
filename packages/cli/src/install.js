import { lstat, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { CliError } from "./errors.js";
import { assertSafeSlug, safeTarget } from "./paths.js";

/**
 * Where `add` writes an item: --dir if given (the exact folder), otherwise
 * ./wishthemes/<slug>/ for themes and assets, and ./.claude/skills/wish-themes/
 * for skills, where Claude Code discovers project skills.
 */
export function destinationFor(item, dirFlag, cwd) {
  if (dirFlag) return path.resolve(cwd, dirFlag);
  if (item.kind === "skill") return path.resolve(cwd, ".claude", "skills", "wish-themes");
  assertSafeSlug(item.id);
  return path.resolve(cwd, "wishthemes", item.id);
}

/**
 * Downloads an item's files into dir.
 *
 * Order matters for safety: every name is validated and every existing file
 * checked before any request, and every file is downloaded before any write,
 * so a bad entry or a dropped connection never leaves a half-installed folder.
 *
 * @param {import("./catalog.js").Item} item
 * @param {string} dir  absolute destination folder
 * @param {{ force: boolean, getBytes: (url: string) => Promise<Buffer> }} deps
 * @returns {Promise<{ name: string, url: string, path: string }[]>}
 */
export async function installItem(item, dir, { force, getBytes }) {
  const plan = planFiles(item, dir);

  if (!force) {
    const existing = [];
    for (const f of plan) if (await exists(f.path)) existing.push(f.path);
    if (existing.length) {
      throw new CliError(
        `${existing.length} file(s) already exist, not overwriting:\n  ${existing.join("\n  ")}`,
        { hint: "Pass --force to overwrite, or --dir <path> to install somewhere else." }
      );
    }
  }

  const contents = await Promise.all(plan.map((f) => getBytes(f.url)));
  await mkdir(dir, { recursive: true });
  for (let i = 0; i < plan.length; i++) {
    await writeFile(plan[i].path, contents[i]);
  }
  return plan;
}

/** Validates the registry's file list and maps each file to its target path. */
function planFiles(item, dir) {
  if (!item.files.length) {
    throw new CliError(`${item.id} lists no files in the registry`, {
      hint: "Report it at https://github.com/syahiidkamil/wishthemes/issues",
    });
  }
  const seen = new Set();
  return item.files.map((f) => {
    const target = safeTarget(dir, f.name);
    if (seen.has(target)) {
      throw new CliError(`registry lists ${f.name} twice for ${item.id}`, {
        hint: "Report it at https://github.com/syahiidkamil/wishthemes/issues",
      });
    }
    seen.add(target);
    if (!/^https?:\/\//.test(f.url)) {
      throw new CliError(`registry gives ${f.name} a non-http URL: ${JSON.stringify(f.url)}`, {
        hint: "Report it at https://github.com/syahiidkamil/wishthemes/issues",
      });
    }
    return { name: f.name, url: f.url, path: target };
  });
}

async function exists(p) {
  try {
    await lstat(p);
    return true;
  } catch (err) {
    if (err.code === "ENOENT") return false;
    throw err;
  }
}
