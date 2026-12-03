import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

/**
 * JSON fetch with a small on-disk cache.
 *
 * - Fresh entry (younger than ttlMs) and useCache: served without a request.
 * - Otherwise fetched and written back.
 * - Fetch fails at the network level (or 5xx) and any entry exists: the stale
 *   entry is served with a warning, so search keeps working offline.
 * - useCache false (--no-cache): never read, always fetch, still written.
 *
 * @param {string} url
 * @param {{ dir: string, ttlMs: number, useCache: boolean,
 *   getJson: (url: string) => Promise<unknown>, now: () => number,
 *   warn: (msg: string) => void }} deps
 */
export async function cachedJson(url, deps) {
  const { dir, ttlMs, useCache, getJson, now, warn } = deps;
  const file = path.join(dir, `${createHash("sha256").update(url).digest("hex").slice(0, 24)}.json`);
  const entry = useCache ? await readEntry(file, url, warn) : null;

  if (entry && now() - entry.fetchedAt < ttlMs) return entry.body;

  let body;
  try {
    body = await getJson(url);
  } catch (err) {
    if (entry && err.retryable) {
      warn(`${err.message}; using the cached copy from ${ago(now() - entry.fetchedAt)}.`);
      return entry.body;
    }
    throw err;
  }
  await writeEntry(dir, file, { url, fetchedAt: now(), body }, warn);
  return body;
}

async function readEntry(file, url, warn) {
  let text;
  try {
    text = await readFile(file, "utf8");
  } catch (err) {
    if (err.code === "ENOENT") return null;
    warn(`could not read cache file ${file}: ${err.message}`);
    return null;
  }
  try {
    const entry = JSON.parse(text);
    // A hash collision or a hand-edited file must not serve the wrong origin.
    if (entry?.url !== url || typeof entry.fetchedAt !== "number") return null;
    return entry;
  } catch {
    warn(`ignoring corrupt cache file ${file}`);
    return null;
  }
}

/** A cache that cannot be written (read-only home, sandbox) is not fatal. */
async function writeEntry(dir, file, entry, warn) {
  try {
    await mkdir(dir, { recursive: true });
    await writeFile(file, JSON.stringify(entry));
  } catch (err) {
    warn(`could not write cache in ${dir}: ${err.message}`);
  }
}

function ago(ms) {
  const minutes = Math.round(ms / 60_000);
  if (minutes < 1) return "less than a minute ago";
  if (minutes < 120) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 48) return `${hours} h ago`;
  return `${Math.round(hours / 24)} days ago`;
}
