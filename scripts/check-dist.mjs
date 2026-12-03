// Post-build checks against dist/ (`npm run build && npm run check`).
// They guard the contracts other tools depend on: the registry shape the CLI
// and agents parse, file URLs that must resolve, the published/planned split,
// and the no-em-dash copy rule.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";

const DIST = resolve(process.env.DIST_DIR ?? "dist");
const SITE = "https://wishthemes.com";

const readJson = (name) => JSON.parse(readFileSync(join(DIST, name), "utf8"));

/** Built file for a site URL: /a/b.json -> dist/a/b.json, /a/ -> dist/a/index.html. */
function distPathFor(url) {
  const path = decodeURIComponent(new URL(url).pathname);
  const direct = join(DIST, path);
  if (existsSync(direct) && statSync(direct).isFile()) return direct;
  const index = join(DIST, path, "index.html");
  return existsSync(index) ? index : undefined;
}

function* walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else yield path;
  }
}

const isString = (v) => typeof v === "string" && v.length > 0;
const isStringArray = (v) => Array.isArray(v) && v.every((x) => typeof x === "string");
const isDay = (v) => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v);
const isFileList = (v) =>
  Array.isArray(v) && v.length > 0 && v.every((f) => isString(f.name) && isString(f.url));

test("dist/ exists (run `npm run build` first)", () => {
  assert.ok(existsSync(join(DIST, "index.html")), `no build found in ${DIST}`);
});

test("registry.json matches the v1.1 shape", () => {
  const r = readJson("registry.json");
  assert.equal(r.version, "1.1.0");
  assert.ok(!Number.isNaN(Date.parse(r.generatedAt)), "generatedAt is a date");
  for (const key of ["themes", "assets", "components", "skills"]) {
    assert.ok(Array.isArray(r[key]), `registry.${key} is a list`);
  }
  assert.equal(r.count, r.themes.length, "count counts themes");

  for (const t of r.themes) {
    const where = `theme ${t.slug}`;
    for (const key of ["slug", "title", "category", "description", "thumbnail", "group"]) {
      assert.ok(isString(t[key]), `${where}: ${key}`);
    }
    assert.ok(isStringArray(t.tags) && isStringArray(t.frameworks), `${where}: tags/frameworks`);
    for (const key of ["html", "components", "design", "bundle"]) {
      assert.ok(isString(t.files?.[key]), `${where}: files.${key}`);
    }
    assert.equal(typeof t.links, "object", `${where}: links`);
    assert.equal(typeof t.featured, "boolean", `${where}: featured`);
    assert.ok(isDay(t.date), `${where}: date`);
    if ("backlogId" in t) assert.match(t.backlogId, /^T\d{3}$/, `${where}: backlogId`);
  }

  for (const a of r.assets) {
    const where = `asset ${a.slug}`;
    for (const key of ["slug", "title", "kind", "description", "preview", "bundle", "group"]) {
      assert.ok(isString(a[key]), `${where}: ${key}`);
    }
    assert.ok(["empty-state", "scene", "background", "decorative"].includes(a.kind), `${where}: kind`);
    assert.ok(isStringArray(a.tags), `${where}: tags`);
    assert.ok(isFileList(a.files), `${where}: files`);
    assert.ok(isDay(a.date), `${where}: date`);
    if ("backlogId" in a) assert.match(a.backlogId, /^A\d{3}$/, `${where}: backlogId`);
  }

  for (const c of r.components) {
    const where = `component ${c.slug}`;
    for (const key of ["slug", "title", "group", "description", "preview", "bundle"]) {
      assert.ok(isString(c[key]), `${where}: ${key}`);
    }
    assert.match(c.group, /^components\//, `${where}: group`);
    assert.match(c.backlogId ?? "", /^C\d{3}$/, `${where}: backlogId`);
    assert.ok(isStringArray(c.tags), `${where}: tags`);
    assert.ok(isFileList(c.files), `${where}: files`);
    const names = c.files.map((f) => f.name);
    assert.ok(names.includes("index.html") && names.includes("component.md"), `${where}: index.html and component.md`);
    assert.ok(isDay(c.date), `${where}: date`);
  }

  assert.ok(r.skills.length > 0, "at least one skill");
  for (const s of r.skills) {
    assert.ok(isString(s.slug) && isString(s.title) && isString(s.description), `skill ${s.slug}`);
    assert.ok(isFileList(s.files), `skill ${s.slug}: files`);
  }
});

test("every file URL in registry.json exists in dist/", () => {
  const r = readJson("registry.json");
  const urls = [
    ...r.themes.flatMap((t) => [t.thumbnail, ...Object.values(t.files), t.links?.preview]),
    ...r.assets.flatMap((a) => [a.preview, a.bundle, ...a.files.map((f) => f.url)]),
    ...r.components.flatMap((c) => [
      c.preview,
      c.bundle,
      ...c.files.map((f) => f.url),
      `${SITE}/components/${c.slug}/`,
    ]),
    ...r.skills.flatMap((s) => s.files.map((f) => f.url)),
  ].filter(Boolean);

  const missing = urls.filter((url) => url.startsWith(SITE) && !distPathFor(url));
  assert.deepEqual(missing, [], "registry URLs with no built file");
  const foreign = urls.filter((url) => !url.startsWith(SITE));
  assert.deepEqual(foreign, [], "registry file URLs must be absolute wishthemes.com URLs");
});

test("published items are gone from backlog.json", () => {
  const r = readJson("registry.json");
  const backlog = readJson("backlog.json");
  const published = new Set(
    [...r.themes, ...r.assets, ...r.components].map((item) => item.backlogId).filter(Boolean)
  );
  const stillPlanned = backlog.items.filter((item) => published.has(item.id)).map((i) => i.id);
  assert.deepEqual(stillPlanned, [], "published backlog ids still listed as planned");
  assert.equal(backlog.count, backlog.items.length, "backlog count matches items");
});

test("no em dash in built HTML, txt, or md (theme files excluded)", () => {
  const offenders = [];
  for (const file of walk(DIST)) {
    const rel = relative(DIST, file);
    if (rel.startsWith("theme-files") || !/\.(html|txt|md)$/.test(file)) continue;
    const lines = readFileSync(file, "utf8").split("\n");
    lines.forEach((line, i) => {
      const at = line.indexOf("—");
      if (at !== -1) offenders.push(`${rel}:${i + 1}: ...${line.slice(Math.max(0, at - 40), at + 40)}...`);
    });
  }
  assert.deepEqual(offenders, [], "em dashes found");
});

// Tabs are computed from the data: a format with nothing published and
// nothing planned must not be offered as a filter.
test("every catalog tab has items behind it", () => {
  const html = readFileSync(join(DIST, "catalog", "index.html"), "utf8");
  // Astro adds a scope attribute (data-astro-cid-*) to the count span.
  const tabs = [...html.matchAll(/data-tab="([^"]+)"[^>]*>[^<]*<span class="n"[^>]*>(\d+)<\/span>/g)];
  assert.ok(tabs.length > 1, "catalog tabs found");
  const empty = tabs.filter(([, , n]) => Number(n) === 0).map(([, id]) => id);
  assert.deepEqual(empty, [], "tabs with a zero count");
});

// npm may refuse the second package name as too similar to `wish-themes`, so
// built copy must only ever show `npx wish-themes ...`.
test("built copy only shows the `npx wish-themes` command", () => {
  const offenders = [];
  for (const file of walk(DIST)) {
    const rel = relative(DIST, file);
    if (rel.startsWith("theme-files") || !/\.(html|txt|md|json)$/.test(file)) continue;
    if (/npx\s+wishthemes\b/.test(readFileSync(file, "utf8"))) offenders.push(rel);
  }
  assert.deepEqual(offenders, [], "files showing `npx wishthemes`");
});
