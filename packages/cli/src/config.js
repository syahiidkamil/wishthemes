import { realpathSync } from "node:fs";
import path from "node:path";
import { usageError } from "./errors.js";

/**
 * The working directory as the user's shell names it.
 *
 * process.cwd() comes from the OS with symlinks resolved (/private/var/... on
 * macOS for /var/..., or a real path behind a symlinked project folder), while
 * the user and their agent know the logical path their shell shows. Paths
 * printed by `add` must be in the user's form, or anything that relativises
 * them against the cwd it knows gets ../../.. garbage.
 *
 * Shells keep the logical path in PWD. PWD can be stale (a parent process
 * changed directory without updating it), so it is used only when it resolves
 * to the same directory as process.cwd(). INIT_CWD is not used: npm sets it to
 * where `npm run` started, which is not where this process runs.
 *
 * @param {string} realCwd  process.cwd()
 * @param {Record<string, string | undefined>} env
 */
export function logicalCwd(realCwd, env) {
  const pwd = env.PWD;
  if (!pwd || !path.isAbsolute(pwd)) return realCwd;
  try {
    return realpathSync(pwd) === realpathSync(realCwd) ? path.resolve(pwd) : realCwd;
  } catch {
    // PWD names a folder that no longer exists, so it cannot be the cwd.
    return realCwd;
  }
}

export const DEFAULT_ORIGIN = "https://wishthemes.com";
export const REPO = "syahiidkamil/wishthemes";
/** Short enough that a new theme shows up within minutes, long enough for a burst of searches. */
export const DEFAULT_CACHE_TTL_SECONDS = 600;

/**
 * Works out the registry and backlog URLs from --registry or the environment.
 * Accepts an origin ("http://localhost:4321"), a folder URL, or the
 * registry.json URL itself; backlog.json is always its sibling.
 *
 * @param {string | undefined} flag  value of --registry
 * @param {Record<string, string | undefined>} env
 * @returns {{ registry: string, backlog: string, base: string }}
 *   base is the site root, used to build page links.
 */
export function resolveEndpoints(flag, env) {
  const raw = flag || env.WISH_THEMES_REGISTRY || DEFAULT_ORIGIN;
  let url;
  try {
    url = new URL(raw);
  } catch {
    throw usageError(
      `invalid registry URL: ${raw}`,
      "Pass a full URL, for example --registry http://localhost:4321"
    );
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw usageError(`registry URL must be http or https: ${raw}`);
  }
  url.search = "";
  url.hash = "";
  if (!url.pathname.endsWith(".json") && !url.pathname.endsWith("/")) {
    url.pathname += "/";
  }
  const registry = url.pathname.endsWith(".json") ? url : new URL("registry.json", url);
  return {
    registry: registry.href,
    backlog: new URL("backlog.json", registry).href,
    base: new URL("./", registry).href,
  };
}

/**
 * The per-user cache folder. WISH_THEMES_CACHE_DIR wins (tests, sandboxes),
 * then the platform convention: XDG on Linux and macOS, LOCALAPPDATA on Windows.
 */
export function resolveCacheDir(env, platform, homedir) {
  if (env.WISH_THEMES_CACHE_DIR) return path.resolve(env.WISH_THEMES_CACHE_DIR);
  if (platform === "win32" && env.LOCALAPPDATA) {
    return path.join(env.LOCALAPPDATA, "wish-themes", "Cache");
  }
  const base = env.XDG_CACHE_HOME || path.join(homedir, ".cache");
  return path.join(base, "wish-themes");
}

/** Cache freshness in milliseconds; WISH_THEMES_CACHE_TTL is in seconds. */
export function resolveCacheTtlMs(env) {
  const raw = env.WISH_THEMES_CACHE_TTL;
  if (raw === undefined || raw === "") return DEFAULT_CACHE_TTL_SECONDS * 1000;
  const seconds = Number(raw);
  if (!Number.isFinite(seconds) || seconds < 0) {
    throw usageError(
      `WISH_THEMES_CACHE_TTL must be a number of seconds, got "${raw}"`,
      "Unset it or set it to a number such as 600."
    );
  }
  return seconds * 1000;
}
