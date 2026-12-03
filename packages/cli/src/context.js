import { cachedJson } from "./cache.js";
import { normalizeBacklog, normalizeRegistry } from "./catalog.js";
import { createHttp } from "./http.js";

/**
 * Everything a command needs, built once per run from injected dependencies.
 *
 * @param {{ endpoints: { registry: string, backlog: string, base: string },
 *   cacheDir: string, cacheTtlMs: number, useCache: boolean,
 *   fetch: typeof fetch, userAgent: string, out: ReturnType<import("./output.js").createOutput>,
 *   now?: () => number }} deps
 */
export function createContext(deps) {
  const { endpoints, out } = deps;
  const http = createHttp({ fetch: deps.fetch, userAgent: deps.userAgent });
  const cacheDeps = {
    dir: deps.cacheDir,
    ttlMs: deps.cacheTtlMs,
    useCache: deps.useCache,
    getJson: http.getJson,
    now: deps.now ?? Date.now,
    warn: out.warn,
  };

  let published;
  /** Published items from /registry.json. Required: failures propagate. */
  async function loadPublished() {
    published ??= normalizeRegistry(await cachedJson(endpoints.registry, cacheDeps), {
      registryUrl: endpoints.registry,
      base: endpoints.base,
      warn: out.warn,
    });
    return published;
  }

  /**
   * Planned items from /backlog.json. Optional: an older or partial site may
   * not serve it, so a failure is a warning and an empty list.
   */
  async function loadPlanned() {
    const pub = await loadPublished();
    try {
      return normalizeBacklog(await cachedJson(endpoints.backlog, cacheDeps), pub);
    } catch (err) {
      out.warn(`planned items unavailable: ${err.message}`);
      return [];
    }
  }

  return { endpoints, out, http, loadPublished, loadPlanned };
}
