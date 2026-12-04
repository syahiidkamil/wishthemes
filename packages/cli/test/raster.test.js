import assert from "node:assert/strict";
import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { after, before, test } from "node:test";
import { normalizeRegistry } from "../src/catalog.js";
import * as siteSearch from "../src/generated/catalog-search.js";
import { mirrorDocs, searchItems } from "../src/search.js";
import { binaryFor, listFiles, runCli, startServer, tempDir } from "./helpers.js";

// Registry 1.3: raster assets (sprite sheets, isometric renders, animated
// GIFs) carry a `format`, search by it, and install byte for byte.

let server;
before(async () => {
  server = await startServer();
});
after(() => server.close());

async function project(t, scenario = "v13") {
  const tmp = await tempDir(t);
  const cwd = path.join(tmp, "sandbox", "project");
  await mkdir(cwd, { recursive: true });
  const run = (...args) => runCli(args, { cwd, registry: server.url(scenario), cacheDir: path.join(tmp, "cache") });
  return { cwd, run };
}

test("add <sprite sheet> installs the PNG, its JSON frame map and usage.md", async (t) => {
  const { cwd, run } = await project(t);
  const res = await run("add", "pixel-hero-walk");
  assert.equal(res.code, 0, res.stderr);
  const dir = "wishthemes/pixel-hero-walk";
  assert.deepEqual(res.stdout.trim().split("\n"), ["walk.png", "walk.json", "usage.md"].map((n) => `${dir}/${n}`));
  assert.deepEqual(await listFiles(cwd), ["usage.md", "walk.json", "walk.png"].map((n) => path.join(dir, n)));
});

test("the sprite sheet PNG is written byte for byte (never through a string)", async (t) => {
  const { cwd, run } = await project(t);
  assert.equal((await run("add", "pixel-hero-walk")).code, 0);
  const written = await readFile(path.join(cwd, "wishthemes/pixel-hero-walk/walk.png"));
  assert.ok(written.equals(binaryFor("walk.png")), "walk.png differs from what the server sent");
});

test("search finds a raster asset by its real format, and SVG assets still by svg", async (t) => {
  const { run } = await project(t);
  const png = await run("search", "png", "--json");
  assert.equal(png.code, 0, png.stderr);
  const pngIds = JSON.parse(png.stdout).results.map((r) => r.id);
  assert.equal(pngIds[0], "pixel-hero-walk");

  // "svg" shares a synonym group with "asset", so every asset matches; the
  // facet still ranks real SVG sets above the PNG sprite.
  const svg = JSON.parse((await run("search", "svg", "--json")).stdout).results.map((r) => r.id);
  assert.ok(svg.includes("empty-state-404"), "SVG asset found by svg");
  assert.ok(svg.indexOf("empty-state-404") < svg.indexOf("pixel-hero-walk"), "SVG set ranks above the PNG sprite");
});

test("info shows the asset format; --json carries it as assetFormat", async (t) => {
  const { run } = await project(t);
  const text = await run("info", "pixel-hero-walk");
  assert.equal(text.code, 0, text.stderr);
  assert.match(text.stdout, /^kind\s+asset \(sprite\)$/m);
  assert.match(text.stdout, /^format\s+png$/m);
  const body = JSON.parse((await run("info", "pixel-hero-walk", "--json")).stdout);
  assert.equal(body.assetFormat, "png");
  assert.equal(body.group, "assets/sprites");
});

test("an asset from a 1.2 registry (no format) shows and searches exactly as before", async (t) => {
  const v12 = await project(t, "v12");
  const info = await v12.run("info", "empty-state-404");
  assert.doesNotMatch(info.stdout, /^format/m);
  assert.equal("assetFormat" in JSON.parse((await v12.run("info", "empty-state-404", "--json")).stdout), false);
});

const ctx = { registryUrl: "https://example.test/registry.json", base: "https://example.test/", warn: () => {} };
const asset = (extra) => ({ slug: "a", title: "A", kind: "sprite", tags: ["walk"], description: "Walk.", files: [], ...extra });

test("normalizeRegistry: format becomes assetFormat; sprite kind falls back to assets/sprites", () => {
  const [old] = normalizeRegistry({ version: "1.2.0", themes: [], assets: [asset({ kind: "empty-state" })] }, ctx);
  assert.equal(old.assetFormat, undefined);
  const [png] = normalizeRegistry({ version: "1.3.0", themes: [], assets: [asset({ format: "png" })] }, ctx);
  assert.equal(png.assetFormat, "png");
  assert.equal(png.group, "assets/sprites");
  for (const kind of ["isometric", "animated"]) {
    const [item] = normalizeRegistry({ version: "1.3.0", themes: [], assets: [asset({ kind })] }, ctx);
    assert.equal(item.group, `assets/${kind}`);
  }
});

test("site and mirror build the same asset document, with or without a format", () => {
  for (const extra of [{}, { format: "svg" }, { format: "png" }, { format: "gif", kind: "animated" }]) {
    const raw = asset(extra);
    const items = normalizeRegistry({ version: "1.3.0", themes: [], assets: [raw] }, ctx);
    const [site] = siteSearch.toSearchDocs({ assets: [{ ...raw, group: items[0].group }] });
    const [mirror] = mirrorDocs(items);
    assert.equal(mirror.extra, site.extra, JSON.stringify(extra));
    assert.match(site.extra, new RegExp(` ${raw.kind} ${extra.format ?? "svg"}$`));
  }
  // And search through the shared builder ranks by the real format.
  const items = normalizeRegistry(
    { version: "1.3.0", themes: [], assets: [asset({ slug: "s", format: "png" }), asset({ slug: "v", kind: "decorative", format: "svg" })] },
    ctx
  );
  assert.deepEqual(searchItems(items, "png").map((h) => h.item.id), ["s"]);
});
