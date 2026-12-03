import path from "node:path";
import { CliError } from "./errors.js";

/**
 * Plain file or folder names only: letters, digits, dot, dash, underscore,
 * not starting with a dot. Registry data is remote input, so anything that
 * could climb out of the target folder (`..`, `/`, `\`, drive letters, NUL)
 * or hide a file is refused rather than cleaned up.
 */
const SAFE_NAME = /^[A-Za-z0-9_-][A-Za-z0-9._-]*$/;

/**
 * Resolves `name` inside `dir`, refusing anything that is not a plain name or
 * that would land outside `dir`. Two independent checks on purpose: the name
 * pattern, then a containment check on the resolved path.
 *
 * @param {string} dir   absolute target folder
 * @param {string} name  file name from the registry
 * @returns {string} absolute path inside dir
 */
export function safeTarget(dir, name) {
  if (typeof name !== "string" || !SAFE_NAME.test(name) || name.includes("..")) {
    throw unsafe(name);
  }
  const root = path.resolve(dir);
  const target = path.resolve(root, name);
  if (path.dirname(target) !== root) throw unsafe(name);
  return target;
}

/** Same rule for a slug used as a folder name under ./wishthemes/. */
export function assertSafeSlug(slug) {
  if (typeof slug !== "string" || !SAFE_NAME.test(slug) || slug.includes("..")) {
    throw unsafe(slug, "slug");
  }
}

function unsafe(name, what = "file name") {
  return new CliError(`refusing unsafe ${what} from the registry: ${JSON.stringify(name)}`, {
    hint: "Only plain names are installed; report this registry entry if it is wishthemes.com.",
  });
}
