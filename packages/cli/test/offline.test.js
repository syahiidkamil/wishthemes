import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { runCli, startServer, tempDir } from "./helpers.js";

/** Fills a cache from a live server, then stops the server so its port refuses connections. */
async function cacheThenGoOffline(t) {
  const dir = await tempDir(t);
  const server = await startServer();
  const registry = server.url("v11");
  const cacheDir = path.join(dir, "cache");
  const run = (args, env) => runCli(args, { cwd: dir, registry, cacheDir, env });
  const warm = await run(["search", "warehouse"]);
  assert.equal(warm.code, 0, warm.stderr);
  await server.close();
  return { dir, registry, run };
}

test("offline with a fresh cache: served from cache without a warning", async (t) => {
  const { run } = await cacheThenGoOffline(t);
  const res = await run(["search", "warehouse"]);
  assert.equal(res.code, 0, res.stderr);
  assert.match(res.stdout, /inventory-warehouse-admin/);
  assert.equal(res.stderr.includes("warning"), false);
});

test("offline with a stale cache: falls back to it and says so", async (t) => {
  const { run } = await cacheThenGoOffline(t);
  const res = await run(["search", "crm"], { WISH_THEMES_CACHE_TTL: "0" });
  assert.equal(res.code, 0, res.stderr);
  assert.match(res.stdout, /T132/);
  assert.match(res.stderr, /could not reach .*using the cached copy/);
});

test("offline with --no-cache: fails with a hint instead of using the cache", async (t) => {
  const { run } = await cacheThenGoOffline(t);
  const res = await run(["search", "warehouse", "--no-cache"]);
  assert.equal(res.code, 1);
  assert.match(res.stderr, /could not reach/);
  assert.match(res.stderr, /hint: /);
});

test("offline with no cache at all: exit 1 and a one-line fix hint", async (t) => {
  const { dir, registry } = await cacheThenGoOffline(t);
  const res = await runCli(["search", "warehouse"], { cwd: dir, registry, cacheDir: path.join(dir, "empty-cache") });
  assert.equal(res.code, 1);
  assert.match(res.stderr, /^error: could not reach http:\/\/127\.0\.0\.1:\d+\/v11\/registry\.json \(ECONNREFUSED\)$/m);
  assert.match(res.stderr, /hint: Check your connection/);
  assert.equal(res.stdout, "");
});
