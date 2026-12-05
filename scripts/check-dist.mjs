// Post-build checks against dist/ (`npm run build && npm run check`).
// They guard the contracts other tools depend on: the registry shape the CLI
// and agents parse, file URLs that must resolve, the published/planned split,
// and the no-em-dash copy rule.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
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

// Asset kinds and file formats (src/content.config.ts, src/lib/assetFormats.ts).
const ASSET_KINDS = ["empty-state", "scene", "background", "decorative", "icon", "sprite", "isometric", "animated"];
const ASSET_FILE_FORMATS = ["svg", "png", "webp", "gif", "webm", "json", "html", "md"];
const PREVIEW_FORMATS = ["svg", "png", "webp", "gif"];
const extOf = (nameOrUrl) => nameOrUrl.slice(nameOrUrl.lastIndexOf(".") + 1).toLowerCase();

const isBytes = (v) => Number.isInteger(v) && v > 0;
const isCardUrl = (v, kind, slug) => v === `${SITE}/${kind}s/${slug}.md`;

test("registry.json matches the v1.4 shape", () => {
  const r = readJson("registry.json");
  assert.equal(r.version, "1.4.0");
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
    // v1.2: always a list (empty when the theme has no photographs).
    assert.ok(
      Array.isArray(t.files?.media) && t.files.media.every((f) => isString(f.name) && isString(f.url)),
      `${where}: files.media is a list of { name, url }`
    );
    // v1.4: the card, and what each file costs to read.
    assert.ok(isCardUrl(t.markdown, "theme", t.slug), `${where}: markdown is its card`);
    for (const key of ["html", "components", "design"]) {
      assert.ok(isBytes(t.files.bytes?.[key]), `${where}: files.bytes.${key}`);
    }
    assert.ok(t.files.media.every((f) => isBytes(f.bytes)), `${where}: every media file has bytes`);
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
    assert.ok(ASSET_KINDS.includes(a.kind), `${where}: kind`);
    assert.ok(isStringArray(a.tags), `${where}: tags`);
    assert.ok(isFileList(a.files), `${where}: files`);
    // v1.3: the asset's format is its preview's; every file's is its extension.
    assert.ok(PREVIEW_FORMATS.includes(a.format), `${where}: format is an image format`);
    assert.equal(a.format, extOf(a.preview), `${where}: format matches the preview file`);
    for (const f of a.files) {
      assert.ok(ASSET_FILE_FORMATS.includes(f.format), `${where}: ${f.name} has a known format`);
      assert.equal(f.format, extOf(f.name), `${where}: ${f.name} format matches its extension`);
      assert.ok(isBytes(f.bytes), `${where}: ${f.name} has bytes`);
    }
    assert.ok(isCardUrl(a.markdown, "asset", a.slug), `${where}: markdown is its card`);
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
    assert.ok(c.files.every((f) => isBytes(f.bytes)), `${where}: every file has bytes`);
    assert.ok(isCardUrl(c.markdown, "component", c.slug), `${where}: markdown is its card`);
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
    ...r.themes.flatMap((t) => {
      const { media = [], bytes: _sizes, ...core } = t.files;
      return [t.thumbnail, t.markdown, ...Object.values(core), ...media.map((f) => f.url), t.links?.preview];
    }),
    ...r.assets.flatMap((a) => [a.preview, a.bundle, a.markdown, ...a.files.map((f) => f.url)]),
    ...r.components.flatMap((c) => [
      c.preview,
      c.bundle,
      c.markdown,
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

// An agent budgets its context from these numbers, so a wrong one is worse
// than none.
test("every size in registry.json is the built file's size", () => {
  const r = readJson("registry.json");
  const sized = [
    ...r.themes.flatMap((t) => [
      ...["html", "components", "design", "thumbnail"]
        .filter((key) => t.files.bytes[key] !== undefined)
        .map((key) => ({ url: key === "thumbnail" ? t.thumbnail : t.files[key], bytes: t.files.bytes[key] })),
      ...t.files.media,
    ]),
    ...r.assets.flatMap((a) => a.files),
    ...r.components.flatMap((c) => c.files),
    ...r.skills.flatMap((s) => s.files),
  ];
  assert.ok(sized.length > 100, "sizes found");
  const wrong = sized
    .map((f) => ({ url: f.url, stated: f.bytes, actual: statSync(distPathFor(f.url)).size }))
    .filter((f) => f.stated !== f.actual);
  assert.deepEqual(wrong, [], "sizes that differ from the built file");
});

// /llms.txt and the per-kind indexes (/llms/<kind>.txt) are each read whole by
// an agent, so each has a size budget (LLMS_TXT_MAX_BYTES in
// src/lib/llmsIndex.ts). Each kind's index lists all of that kind by its card;
// /llms.txt lists a kind the same way or links its index, never half of it.
const cardLinks = (text, plural) =>
  [...text.matchAll(new RegExp(`\\]\\((https://wishthemes\\.com/${plural}/[^)\\s]+\\.md)\\)`, "g"))].map((m) => m[1]);

test("llms.txt and the kind indexes list every published item by its card, within the size limit", () => {
  const source = readFileSync("src/lib/llmsIndex.ts", "utf8");
  const limit = Number(source.match(/export const LLMS_TXT_MAX_BYTES = ([\d_]+);/)?.[1].replaceAll("_", ""));
  assert.ok(limit > 0, "LLMS_TXT_MAX_BYTES found in src/lib/llmsIndex.ts");
  const r = readJson("registry.json");
  const root = readFileSync(join(DIST, "llms.txt"), "utf8");

  for (const [name, text] of [["llms.txt", root], ...["themes", "components", "assets"].map((p) => [`llms/${p}.txt`, readFileSync(join(DIST, "llms", `${p}.txt`), "utf8")])]) {
    assert.ok(Buffer.byteLength(text) <= limit, `${name} is ${Buffer.byteLength(text)} bytes, over ${limit}`);
    assert.doesNotMatch(text, /(theme|component|asset)-files\//, `${name} links cards, never the design files`);
  }
  for (const plural of ["themes", "components", "assets"]) {
    const cards = r[plural].map((item) => item.markdown).sort();
    const own = readFileSync(join(DIST, "llms", `${plural}.txt`), "utf8");
    assert.deepEqual(cardLinks(own, plural).sort(), cards, `llms/${plural}.txt lists every ${plural} card once`);
    const inRoot = cardLinks(root, plural).sort();
    if (root.includes(`${SITE}/llms/${plural}.txt`)) assert.deepEqual(inRoot, [], `llms.txt links the ${plural} index instead of listing them`);
    else assert.deepEqual(inRoot, cards, `llms.txt lists every ${plural} card once`);
  }
  assert.ok(distPathFor(`${SITE}/planned.md`), "planned.md is built");
});

// A card is the one page an agent reads before choosing what to fetch.
test("every card names its item's spec and stays small", () => {
  const r = readJson("registry.json");
  const spec = { themes: "design.md", components: "component.md", assets: "usage.md" };
  for (const kind of Object.keys(spec)) {
    for (const item of r[kind]) {
      const card = readFileSync(distPathFor(item.markdown), "utf8");
      const where = `${kind}/${item.slug}.md`;
      assert.ok(card.startsWith(`# ${item.title}\n`), `${where}: starts with the title`);
      assert.ok(card.includes(`/${item.slug}/${spec[kind]})`), `${where}: links ${spec[kind]}`);
      assert.ok(Buffer.byteLength(card) <= 8_000, `${where}: ${Buffer.byteLength(card)} bytes, over 8000`);
      const page = readFileSync(distPathFor(`${SITE}/${kind}/${item.slug}/`), "utf8");
      assert.match(page, new RegExp(`<link[^>]+rel="alternate"[^>]+href="/${kind}/${item.slug}\\.md"`), `${where}: its page links it as an alternate`);
    }
  }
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
/** The catalog's format tabs with their build-time ready and planned counts. */
function catalogTabs(html) {
  return [...html.matchAll(/<button\b[^>]*\bdata-tab="([^"]+)"[^>]*>/g)].map(([tag, id]) => ({
    id,
    ready: Number(tag.match(/data-ready="(\d+)"/)?.[1] ?? NaN),
    planned: Number(tag.match(/data-planned="(\d+)"/)?.[1] ?? NaN),
  }));
}

test("every catalog tab has items behind it", () => {
  const html = readFileSync(join(DIST, "catalog", "index.html"), "utf8");
  const tabs = catalogTabs(html);
  assert.ok(tabs.length > 1, "catalog tabs found");
  const bad = tabs.filter((t) => !(t.ready + t.planned > 0)).map((t) => t.id);
  assert.deepEqual(bad, [], "tabs with nothing ready or planned (or missing counts)");
});

// The grid opens on ready items (the script hides planned placeholders until
// the Ready / Planned switch or ?view=planned asks for them). The planned
// cards must still be in the page, and the counts the script reads must
// match the cards the build rendered.
test("catalog keeps planned items one switch away, with counts that match", () => {
  const html = readFileSync(join(DIST, "catalog", "index.html"), "utf8");
  const live = (html.match(/class="cat-item live"/g) || []).length;
  const planned = (html.match(/class="cat-item"/g) || []).length;
  const all = catalogTabs(html).find((t) => t.id === "all");
  assert.ok(all, "All tab found");
  assert.equal(all.ready, live, "All tab data-ready equals the ready cards");
  assert.equal(all.planned, planned, "All tab data-planned equals the planned cards");
  const view = (v) => html.match(new RegExp(`<button\\b[^>]*data-view="${v}"[^>]*>[^<]*<span class="n"[^>]*>(\\d+)</span>`));
  const ready = view("ready");
  const plan = view("planned");
  assert.ok(ready && plan, "Ready / Planned switch found");
  assert.match(ready[0], /aria-pressed="true"/, "Ready is the default view");
  assert.equal(Number(ready[1]), live, "Ready count");
  assert.equal(Number(plan[1]), planned, "Planned count");
});

// The package was first planned as `wish-themes`. One name only: the old
// spelling must not come back in any built page or agent file.
test("built copy never shows the retired `wish-themes` name", () => {
  const offenders = [];
  for (const file of walk(DIST)) {
    const rel = relative(DIST, file);
    if (/^(theme|component|asset)-files/.test(rel) || !/\.(html|txt|md|json)$/.test(file)) continue;
    if (/wish-themes\b/.test(readFileSync(file, "utf8"))) offenders.push(rel);
  }
  assert.deepEqual(offenders, [], "files showing `wish-themes`");
});

// An agent acts on what it reads. While the npm name is unclaimed, `npx
// wishthemes` would run whoever publishes it first, so no file written for
// agents (.txt, .md, .json) may print a runnable command until
// CLI_PUBLISHED is true. Pages for people show it beside a "soon" label.
// The skill is the one exception, checked on its own below: it is installed
// once and read for months, so it cannot be rewritten on publish day.
function cliPublished() {
  const config = readFileSync("src/config/site.ts", "utf8");
  const flag = config.match(/export const CLI_PUBLISHED = (true|false);/);
  assert.ok(flag, "CLI_PUBLISHED found in src/config/site.ts");
  return flag[1] === "true";
}

test("agent files print no npx command while the CLI is unpublished", () => {
  if (cliPublished()) return;
  const offenders = [];
  for (const file of walk(DIST)) {
    const rel = relative(DIST, file);
    if (/^((theme|component|asset)-files|skills)\//.test(rel) || !/\.(txt|md|json)$/.test(file)) continue;
    if (/npx\s+(-y\s+)?wishthemes\b/.test(readFileSync(file, "utf8"))) offenders.push(rel);
  }
  assert.deepEqual(offenders, [], "agent files showing `npx wishthemes` before it is published");
});

// The skill names the command, and tells its reader to run it only after a
// check against the live /llms.txt. That check has to be true to the site:
// the phrase it counts is in /llms.txt exactly when the package is on npm.
const LIVE_CHECK = 'curl -s https://wishthemes.com/llms.txt | grep -c "wishthemes find"';

test("the skill gates the command line behind a check that /llms.txt answers truthfully", () => {
  const skill = readFileSync(join(DIST, "skills", "wishthemes", "SKILL.md"), "utf8");
  assert.match(skill, /^---\nname: wishthemes\n/, "the skill's name is its folder name");
  const check = skill.indexOf(LIVE_CHECK);
  const firstCommand = skill.search(/npx\s+wishthemes\b/);
  assert.ok(check !== -1, "the skill gives the live check");
  assert.ok(firstCommand > check, "the check comes before the first runnable command");

  const llms = readFileSync(join(DIST, "llms.txt"), "utf8");
  assert.equal(llms.includes("wishthemes find"), cliPublished(), "/llms.txt shows `wishthemes find` only once the CLI is published");
});

test("the skill's first address still serves the same file", () => {
  const now = readFileSync(join(DIST, "skills", "wishthemes", "SKILL.md"));
  const before = readFileSync(join(DIST, "skills", "design-skill", "SKILL.md"));
  assert.ok(now.equals(before), "/skills/design-skill/SKILL.md equals /skills/wishthemes/SKILL.md");
});

// Themes ship photographs as photo-*.webp beside index.html, credited in
// PHOTOS.md (docs/design/reference-grounded-brief.md). A missing file is a
// broken image in every copy of the bundle, an uncredited one is a licence
// breach, and an oversized one slows every preview.
const PHOTO_MAX_BYTES = 400 * 1024;
const PHOTO_REF = /photo-[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)*?\.webp/g;

/** Problems with one theme folder's photographs; `dir` holds its served files. */
export function photoProblems(slug, dir) {
  const problems = [];
  const names = readdirSync(dir);
  const photos = names.filter((n) => /^photo-.+\.webp$/i.test(n));
  for (const page of ["index.html", "components.html"].filter((n) => names.includes(n))) {
    const refs = new Set(readFileSync(join(dir, page), "utf8").match(PHOTO_REF) ?? []);
    for (const ref of refs) {
      if (!names.includes(ref)) problems.push(`${slug}: ${page} references ${ref}, which is not in the folder`);
    }
  }
  if (photos.length) {
    const credits = names.includes("PHOTOS.md") ? readFileSync(join(dir, "PHOTOS.md"), "utf8") : null;
    // One table row per file: a line that starts with `|` and names the file.
    const rows = (credits ?? "").split("\n").filter((line) => line.trimStart().startsWith("|"));
    for (const photo of photos) {
      if (credits === null) problems.push(`${slug}: ${photo} has no PHOTOS.md to credit it`);
      else if (!rows.some((row) => row.includes(photo))) problems.push(`${slug}: ${photo} has no row in PHOTOS.md`);
      const bytes = statSync(join(dir, photo)).size;
      if (bytes > PHOTO_MAX_BYTES) {
        problems.push(`${slug}: ${photo} is ${Math.round(bytes / 1024)} KB, over the ${PHOTO_MAX_BYTES / 1024} KB limit`);
      }
    }
  }
  return problems;
}

test("theme photographs exist, are credited in PHOTOS.md, and are at most 400 KB", () => {
  const r = readJson("registry.json");
  const problems = r.themes.flatMap((t) => photoProblems(t.slug, join(DIST, "theme-files", t.slug)));
  assert.deepEqual(problems, [], "theme photograph problems");
});

// No published theme has photographs yet, so the check above passes
// vacuously; this proves it catches each failure on a throwaway folder.
test("the photograph check catches missing, uncredited, and oversized photos", () => {
  const dir = mkdtempSync(join(tmpdir(), "wt-photos-"));
  try {
    writeFileSync(join(dir, "index.html"), '<img src="photo-a.webp"><img src="./photo-gone.webp">');
    writeFileSync(join(dir, "components.html"), '<div style="background:url(photo-b.webp)"></div>');
    writeFileSync(join(dir, "photo-a.webp"), Buffer.alloc(10));
    writeFileSync(join(dir, "photo-b.webp"), Buffer.alloc(401 * 1024));
    writeFileSync(join(dir, "photo-c.webp"), Buffer.alloc(10));
    writeFileSync(join(dir, "PHOTOS.md"), "| File | Shows |\n|---|---|\n| photo-a.webp | a |\n| photo-b.webp | b |\nphoto-c.webp is mentioned outside the table\n");
    assert.deepEqual(photoProblems("fixture", dir), [
      "fixture: index.html references photo-gone.webp, which is not in the folder",
      "fixture: photo-b.webp is 401 KB, over the 400 KB limit",
      "fixture: photo-c.webp has no row in PHOTOS.md",
    ]);
    rmSync(join(dir, "PHOTOS.md"));
    assert.ok(photoProblems("fixture", dir).includes("fixture: photo-a.webp has no PHOTOS.md to credit it"));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

// Raster asset budgets (docs/decision_logs/2026-12-04-raster-assets.md): an
// asset page and every copy of the bundle download these whole, so a heavy
// GIF or PNG slows everyone who opens the set.
const ASSET_BUDGETS = {
  gif: { bytes: 2 * 1024 * 1024, label: "2 MB" },
  png: { bytes: 1.5 * 1024 * 1024, label: "1.5 MB" },
};

/** Asset files in `dir` over their format's budget, named with their size. */
export function assetSizeProblems(slug, dir) {
  return readdirSync(dir)
    .filter((name) => ASSET_BUDGETS[extOf(name)])
    .flatMap((name) => {
      const bytes = statSync(join(dir, name)).size;
      const limit = ASSET_BUDGETS[extOf(name)];
      if (bytes <= limit.bytes) return [];
      const size = `${(bytes / 1024 / 1024).toFixed(2)} MB (${bytes} bytes)`;
      return [`${slug}: ${name} is ${size}, over the ${limit.label} limit for .${extOf(name)}`];
    });
}

test("asset GIFs are at most 2 MB and asset PNGs at most 1.5 MB", () => {
  const r = readJson("registry.json");
  const problems = r.assets.flatMap((a) => assetSizeProblems(a.slug, join(DIST, "asset-files", a.slug)));
  assert.deepEqual(problems, [], "asset files over budget");
});

// While no raster asset is published the check above passes vacuously; this
// proves it catches each case on a throwaway folder.
test("the asset size check catches an oversized GIF and PNG, and passes files at the limit", () => {
  const dir = mkdtempSync(join(tmpdir(), "wt-assets-"));
  try {
    writeFileSync(join(dir, "walk.gif"), Buffer.alloc(ASSET_BUDGETS.gif.bytes + 1));
    writeFileSync(join(dir, "sheet.png"), Buffer.alloc(ASSET_BUDGETS.png.bytes + 1));
    writeFileSync(join(dir, "ok.gif"), Buffer.alloc(ASSET_BUDGETS.gif.bytes));
    writeFileSync(join(dir, "ok.png"), Buffer.alloc(ASSET_BUDGETS.png.bytes));
    writeFileSync(join(dir, "big.webm"), Buffer.alloc(ASSET_BUDGETS.gif.bytes + 1));
    assert.deepEqual(assetSizeProblems("fixture", dir).sort(), [
      "fixture: sheet.png is 1.50 MB (1572865 bytes), over the 1.5 MB limit for .png",
      "fixture: walk.gif is 2.00 MB (2097153 bytes), over the 2 MB limit for .gif",
    ]);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

/** Entries of a STORE-method ZIP (what src/lib/createZip.ts writes), by name. */
function readStoredZip(path) {
  const zip = readFileSync(path);
  const entries = new Map();
  let at = 0;
  while (at + 30 <= zip.length && zip.readUInt32LE(at) === 0x04034b50) {
    assert.equal(zip.readUInt16LE(at + 8), 0, `${path}: entry at ${at} is compressed, expected STORE`);
    const size = zip.readUInt32LE(at + 18);
    const nameLength = zip.readUInt16LE(at + 26);
    const extraLength = zip.readUInt16LE(at + 28);
    const name = zip.toString("utf8", at + 30, at + 30 + nameLength);
    const start = at + 30 + nameLength + extraLength;
    entries.set(name, zip.subarray(start, start + size));
    at = start + size;
  }
  return entries;
}

// Binary files must survive the build untouched: an image that passed through
// a string anywhere would come out corrupted. Every asset file, served alone
// and inside bundle.zip, must equal its source in src/content/assets/.
test("asset files and bundle.zip entries are byte for byte their sources", (t) => {
  const r = readJson("registry.json");
  const SRC = resolve("src/content/assets");
  const problems = [];
  let compared = 0;
  let raster = 0;
  for (const a of r.assets) {
    const source = (name) => readFileSync(join(SRC, a.slug, name));
    const zip = readStoredZip(join(DIST, "asset-files", a.slug, "bundle.zip"));
    for (const f of a.files) {
      const built = readFileSync(join(DIST, "asset-files", a.slug, f.name));
      if (!built.equals(source(f.name))) problems.push(`${a.slug}/${f.name}: served file differs from its source`);
      const entry = zip.get(f.name);
      if (!entry) problems.push(`${a.slug}/${f.name}: missing from bundle.zip`);
      else if (!entry.equals(source(f.name))) problems.push(`${a.slug}/${f.name}: bundle.zip copy differs from its source`);
      compared++;
      if (["png", "webp", "gif", "webm"].includes(extOf(f.name))) raster++;
    }
  }
  t.diagnostic(`compared ${compared} asset files (${raster} raster) with their sources`);
  assert.ok(compared > 0, "no asset files to compare");
  assert.deepEqual(problems, [], "asset files changed by the build");
});

// Social cards. Crawlers (LinkedIn, X, Slack) show og:image at about 1.91:1
// and trust og:image:width/height, so a stated size must match the file.
const metaContent = (html, key) => {
  const tag = html.match(new RegExp(`<meta[^>]+(?:property|name)="${key}"[^>]*>`))?.[0];
  return tag?.match(/content="([^"]*)"/)?.[1];
};
/** Width and height from a PNG's IHDR chunk. */
function pngSize(path) {
  const head = readFileSync(path).subarray(0, 24);
  assert.equal(head.toString("latin1", 12, 16), "IHDR", `${path} is not a PNG`);
  return { width: head.readUInt32BE(16), height: head.readUInt32BE(20) };
}

test("every page's og:image is built, sized as stated, and shared with twitter:image", () => {
  const problems = [];
  let pages = 0;
  for (const file of walk(DIST)) {
    const rel = relative(DIST, file);
    // Bundle files are theme/component demos, not site pages.
    if (!file.endsWith(".html") || /^(theme|asset|component)-files\//.test(rel)) continue;
    const html = readFileSync(file, "utf8");
    const image = metaContent(html, "og:image");
    if (!image) continue;
    pages++;
    const width = Number(metaContent(html, "og:image:width"));
    const height = Number(metaContent(html, "og:image:height"));
    if (!width || !height) problems.push(`${rel}: og:image without og:image:width/height`);
    if (metaContent(html, "twitter:image") !== image) problems.push(`${rel}: twitter:image differs from og:image`);
    if (metaContent(html, "twitter:card") !== "summary_large_image") problems.push(`${rel}: twitter:card is not summary_large_image`);
    if (!metaContent(html, "og:image:alt")) problems.push(`${rel}: og:image:alt missing`);
    const built = image.startsWith(SITE) ? distPathFor(image) : undefined;
    if (!built) {
      problems.push(`${rel}: og:image ${image} has no built file`);
      continue;
    }
    const size = pngSize(built);
    if (size.width !== width || size.height !== height) {
      problems.push(`${rel}: og:image is ${size.width}x${size.height}, meta says ${width}x${height}`);
    }
  }
  assert.ok(pages > 0, "no page has an og:image");
  assert.deepEqual(problems, [], "og:image problems");
});

test("every theme page uses its own 1200x630 card", () => {
  const r = readJson("registry.json");
  const problems = r.themes.flatMap((t) => {
    const page = join(DIST, "themes", t.slug, "index.html");
    if (!existsSync(page)) return [`theme ${t.slug}: no built page`];
    const image = metaContent(readFileSync(page, "utf8"), "og:image");
    const expected = `${SITE}/og/themes/${t.slug}.png`;
    if (image !== expected) return [`theme ${t.slug}: og:image is ${image}, expected ${expected}`];
    const built = distPathFor(image);
    if (!built) return [`theme ${t.slug}: ${image} was not built`];
    const { width, height } = pngSize(built);
    return width === 1200 && height === 630 ? [] : [`theme ${t.slug}: card is ${width}x${height}, not 1200x630`];
  });
  assert.deepEqual(problems, [], "theme card problems");
});

// The contract's thumbnail is the first 1440x900 viewport. Catalog cards and
// the social card are cut from it, so a smaller shot shows up soft in both.
test("every theme thumbnail.png is exactly 1440x900", () => {
  const r = readJson("registry.json");
  const problems = r.themes.flatMap((t) => {
    const built = distPathFor(t.thumbnail);
    if (!built) return [`theme ${t.slug}: thumbnail ${t.thumbnail} was not built`];
    const { width, height } = pngSize(built);
    return width === 1440 && height === 900 ? [] : [`theme ${t.slug}: thumbnail.png is ${width}x${height}, not 1440x900`];
  });
  assert.deepEqual(problems, [], "theme thumbnail problems");
});

// Tips: design articles under src/content/tips/<slug>/index.md, each with an
// article page and a Markdown twin for agents (src/lib/tipMarkdown.ts), listed
// in /llms.txt with the twin's size. Decision: docs/decision_logs/2026-12-05-tips.md.
const TIPS_SRC = resolve("src/content/tips");

/** Slugs of the posts in the source tree (a folder counts once its index.md exists). */
function tipSlugs() {
  if (!existsSync(TIPS_SRC)) return [];
  return readdirSync(TIPS_SRC, { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(join(TIPS_SRC, d.name, "index.md")))
    .map((d) => d.name)
    .sort();
}

/** The site's size label (cardSize in src/lib/itemCard.ts). */
const sizeLabel = (bytes) =>
  bytes >= 1_000_000 ? `${(bytes / 1_000_000).toFixed(1)} MB` : bytes >= 1000 ? `${Math.round(bytes / 1000)} KB` : `${bytes} B`;

const withoutFences = (md) => md.replace(/^ {0,3}(```|~~~)[\s\S]*?^ {0,3}\1/gm, "");

/** Built file for a site URL in another dist folder (distPathFor, parameterised). */
function builtFile(dist, url) {
  const path = decodeURIComponent(new URL(url).pathname);
  const direct = join(dist, path);
  if (existsSync(direct) && statSync(direct).isFile()) return direct;
  const index = join(dist, path, "index.html");
  return existsSync(index) ? index : undefined;
}

/**
 * Problems with the built posts in `dist`: each needs a page that links its
 * twin as an alternate, and a twin that is Markdown (not HTML), states its own
 * size truthfully, and links only absolute URLs that resolve in `dist`. The
 * theme links resolving is what proves every `themes` slug exists.
 */
export function tipProblems(dist, slugs) {
  const problems = [];
  for (const slug of slugs) {
    const page = join(dist, "tips", slug, "index.html");
    const twinPath = join(dist, "tips", `${slug}.md`);
    if (!existsSync(page)) problems.push(`${slug}: no page at /tips/${slug}`);
    else if (!new RegExp(`<link[^>]+rel="alternate"[^>]+type="text/markdown"[^>]+href="/tips/${slug}\\.md"`).test(readFileSync(page, "utf8"))) {
      problems.push(`${slug}: the page does not link /tips/${slug}.md as an alternate`);
    }
    if (!existsSync(twinPath)) {
      problems.push(`${slug}: no twin at /tips/${slug}.md`);
      continue;
    }
    const twin = readFileSync(twinPath, "utf8");
    const bytes = Buffer.byteLength(twin);
    // Judged by its start only: a post may show HTML in code, an HTML page never starts with "# ".
    if (!/^# \S/.test(twin)) {
      problems.push(`${slug}: the twin is not Markdown (it must start with "# <title>")`);
    }
    if (!twin.includes(`- URL: ${SITE}/tips/${slug}\n`)) problems.push(`${slug}: the twin does not state its page URL`);
    const stated = twin.match(/^- Size: ([^,\n]+)/m)?.[1];
    if (stated !== sizeLabel(bytes)) problems.push(`${slug}: the twin says it is ${stated}, it is ${sizeLabel(bytes)}`);
    const prose = withoutFences(twin);
    for (const [, url] of prose.matchAll(/\]\(\s*<?([^)\s>]+)/g)) {
      if (!/^(https?:|mailto:|#)/.test(url)) problems.push(`${slug}: the twin links ${url}, not an absolute URL`);
      else if (url.startsWith(SITE) && !builtFile(dist, url.split("#")[0])) problems.push(`${slug}: the twin links ${url}, which is not built`);
    }
  }
  return problems;
}

/** Problems with the Tips section of llms.txt: every post once, by its twin, with its true size. */
export function llmsTipProblems(dist, text, slugs) {
  const problems = [];
  const lines = [...text.matchAll(/^- \[[^\]]+\]\(https:\/\/wishthemes\.com\/tips\/([^)\s]+)\.md\).*\((\d[^)]*)\)$/gm)];
  const listed = lines.map((m) => m[1]);
  for (const slug of slugs) {
    const n = listed.filter((s) => s === slug).length;
    if (n !== 1) problems.push(`llms.txt lists ${slug} ${n} times`);
  }
  for (const slug of listed) if (!slugs.includes(slug)) problems.push(`llms.txt lists ${slug}, which is not a post`);
  for (const [, slug, stated] of lines) {
    const twin = join(dist, "tips", `${slug}.md`);
    if (existsSync(twin) && stated !== sizeLabel(statSync(twin).size)) {
      problems.push(`llms.txt says ${slug}.md is ${stated}, it is ${sizeLabel(statSync(twin).size)}`);
    }
  }
  if (slugs.length && !/\n## Tips \(\d+\)\n/.test(text)) problems.push("llms.txt has no Tips section");
  return problems;
}

test("every tip has a page and a Markdown twin, and llms.txt lists each once with its size", (t) => {
  const slugs = tipSlugs();
  t.diagnostic(`${slugs.length} tips`);
  assert.deepEqual(tipProblems(DIST, slugs), [], "tip problems");
  assert.deepEqual(llmsTipProblems(DIST, readFileSync(join(DIST, "llms.txt"), "utf8"), slugs), [], "llms.txt tip problems");

  // The catalog: one card per post, and a Tips chip exactly when there is one.
  const html = readFileSync(join(DIST, "catalog", "index.html"), "utf8");
  assert.equal((html.match(/data-type="tips"/g) || []).length, slugs.length, "tip cards in the catalog");
  const chip = catalogTabs(html).find((tab) => tab.id === "tips");
  if (slugs.length === 0) assert.equal(chip, undefined, "no Tips chip without posts");
  else assert.deepEqual(chip, { id: "tips", ready: slugs.length, planned: slugs.length }, "Tips chip counts every post in both views");
});

// While no post is published the checks above pass vacuously; this proves
// they catch each failure on a throwaway build.
test("the tip checks catch a missing page, a bad twin and a wrong llms.txt line", () => {
  const dist = mkdtempSync(join(tmpdir(), "wt-tips-"));
  const write = (path, text) => {
    mkdirSync(join(dist, path, ".."), { recursive: true });
    writeFileSync(join(dist, path), text);
  };
  try {
    const twin = (slug, body) => {
      let size = "";
      let text = "";
      for (let i = 0; i < 4; i++) {
        text = `# A post\n\n- URL: ${SITE}/tips/${slug}\n- Size: ${size}, under 1k tokens\n\n${body}\n`;
        const next = sizeLabel(Buffer.byteLength(text));
        if (next === size) break;
        size = next;
      }
      return text;
    };
    const alternate = (slug) => `<link rel="alternate" type="text/markdown" href="/tips/${slug}.md">`;
    write("themes/crm-dashboard.md", "# CRM\n");
    write("tips/good/index.html", alternate("good"));
    write("tips/good.md", twin("good", `See [the card](${SITE}/themes/crm-dashboard.md), wrap it in a \`<div>\`.\n\n\`\`\`html\n<div class="card"><a href="/inside-code">[relative](/inside-code)</a></div>\n\`\`\``));
    write("tips/bad/index.html", "<html></html>");
    write("tips/bad.md", twin("bad", `See [a theme](/themes/crm-dashboard), ![chart](chart.svg) and [gone](${SITE}/themes/gone.md).`));
    write("tips/lies.md", `# Lies\n\n- URL: ${SITE}/tips/lies\n- Size: 9 KB, about 2k tokens\n`);
    write("tips/html.md", "<!doctype html><html><body></body></html>");

    const sizeOf = (slug) => sizeLabel(statSync(join(dist, "tips", `${slug}.md`)).size);
    assert.deepEqual(tipProblems(dist, ["good"]), []);
    assert.deepEqual(tipProblems(dist, ["bad", "lies", "html", "none"]), [
      "bad: the page does not link /tips/bad.md as an alternate",
      "bad: the twin links /themes/crm-dashboard, not an absolute URL",
      "bad: the twin links chart.svg, not an absolute URL",
      `bad: the twin links ${SITE}/themes/gone.md, which is not built`,
      "lies: no page at /tips/lies",
      `lies: the twin says it is 9 KB, it is ${sizeOf("lies")}`,
      "html: no page at /tips/html",
      'html: the twin is not Markdown (it must start with "# <title>")',
      "html: the twin does not state its page URL",
      `html: the twin says it is undefined, it is ${sizeOf("html")}`,
      "none: no page at /tips/none",
      "none: no twin at /tips/none.md",
    ]);

    const good = sizeLabel(statSync(join(dist, "tips/good.md")).size);
    const llms = `# Wish Themes\n\n## Tips (2)\n\n- [Good](${SITE}/tips/good.md): A post. (${good})\n- [Good](${SITE}/tips/good.md): Twice. (${good})\n- [Lies](${SITE}/tips/lies.md): Wrong size. (12 KB)\n`;
    assert.deepEqual(llmsTipProblems(dist, llms, ["good", "lies", "missing"]), [
      "llms.txt lists good 2 times",
      "llms.txt lists missing 0 times",
      `llms.txt says lies.md is 12 KB, it is ${sizeOf("lies")}`,
    ]);
    assert.deepEqual(llmsTipProblems(dist, "# Wish Themes\n", ["good"]), [
      "llms.txt lists good 0 times",
      "llms.txt has no Tips section",
    ]);
  } finally {
    rmSync(dist, { recursive: true, force: true });
  }
});

// ---------------------------------------------------------------------------
// What's inside and typefaces (docs/design/agent-surface.md, section 6).
// A theme's `inside` block is written by hand, so these compare it with the
// theme's own index.html: a renamed or removed part, or a dark mode that is
// claimed but absent, fails here. They are tripwires, not proof: a part name
// can be in the file and still open a stub, which only a look at the page
// catches. The typeface on a catalog card must be one the page itself loads.

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'", "#x27": "'", apos: "'", nbsp: " " };
const decodeEntities = (s) => s.replace(/&(amp|lt|gt|quot|#39|#x27|apos|nbsp);/g, (_, e) => ENTITIES[e]);
const INSIDE_CARD_MAX_BYTES = 900; // INSIDE_CARD_MAX_BYTES in src/lib/themeInside.ts
const SUITS_MAX = 200; // INSIDE_LIMITS.suits in src/lib/themeInside.ts
const FONT_BADGE_CHARS = 30; // FONT_BADGE_CHARS in src/lib/designTokens.ts
const SYSTEM_UI = "System UI";

/** The "What's inside" section of a built theme page: unit, scheme, part names and lede; undefined when absent. */
export function readInside(pageHtml) {
  const open = pageHtml.match(/<section\b[^>]*\bdata-inside-unit="([^"]+)"[^>]*\bdata-inside-scheme="([^"]+)"[^>]*>/);
  if (!open) return undefined;
  const body = pageHtml.slice(open.index, pageHtml.indexOf("</section>", open.index));
  const names = [...body.matchAll(/<li class="dp-part">\s*<span class="dp-part-name">([^<]*)<\/span>/g)].map((m) =>
    decodeEntities(m[1]).trim()
  );
  const lede = body.match(/<p class="dp-lede"[^>]*>([^<]*)<\/p>/)?.[1];
  return { unit: open[1], scheme: open[2], names, lede: lede === undefined ? undefined : decodeEntities(lede).trim() };
}

/** Problems with one theme's `inside`, as its page shows it, against the theme's index.html. */
export function insideProblems(slug, inside, themeHtml) {
  const problems = [];
  const text = decodeEntities(themeHtml).toLowerCase();
  if (inside.names.length === 0) problems.push(`${slug}: What's inside lists no parts`);
  for (const name of inside.names) {
    if (!text.includes(name.toLowerCase())) problems.push(`${slug}: part "${name}" does not occur in its index.html`);
  }
  if (inside.scheme === "both" && !/prefers-color-scheme:\s*dark|data-theme/.test(themeHtml)) {
    problems.push(`${slug}: scheme is both, but index.html has no prefers-color-scheme: dark or data-theme`);
  }
  if (!inside.lede) problems.push(`${slug}: index.md has no who-it-suits paragraph before its first heading`);
  else {
    if (!inside.lede.startsWith("For ")) problems.push(`${slug}: the who-it-suits paragraph does not start with "For "`);
    if (inside.lede.length > SUITS_MAX) {
      problems.push(`${slug}: the who-it-suits paragraph is ${inside.lede.length} characters, over ${SUITS_MAX}`);
    }
  }
  return problems;
}

/** The card's "## What is inside" section, up to the next heading; undefined when absent. */
const cardInside = (card) => card.match(/^## What is inside\n[\s\S]*?(?=^## )/m)?.[0];

test("every What's inside names parts its index.html has, and its card says the same within budget", (t) => {
  const r = readJson("registry.json");
  const problems = [];
  let written = 0;
  for (const theme of r.themes) {
    const inside = readInside(readFileSync(join(DIST, "themes", theme.slug, "index.html"), "utf8"));
    const card = readFileSync(distPathFor(theme.markdown), "utf8");
    const section = cardInside(card);
    if (!inside) {
      // `inside` is required in the schema, so a page without the section is a rendering fault.
      problems.push(`${theme.slug}: the page has no What's inside section`);
      continue;
    }
    written++;
    const html = readFileSync(join(DIST, "theme-files", theme.slug, "index.html"), "utf8");
    problems.push(...insideProblems(theme.slug, inside, html));
    if (!section) problems.push(`${theme.slug}: the page has What's inside, the card does not`);
    else {
      const bytes = Buffer.byteLength(section);
      if (bytes > INSIDE_CARD_MAX_BYTES) problems.push(`${theme.slug}: the card's What is inside is ${bytes} bytes, over ${INSIDE_CARD_MAX_BYTES}`);
      const unit = inside.unit.charAt(0).toUpperCase() + inside.unit.slice(1);
      const line = `- ${unit} (${inside.names.length}): ${inside.names.join(", ")}`;
      if (!section.includes(`${line}\n`)) problems.push(`${theme.slug}: the card does not list the page's parts as "${line}"`);
    }
  }
  t.diagnostic(`${written} of ${r.themes.length} themes have What's inside`);
  assert.equal(written, r.themes.length, "every theme page has a What's inside section");
  assert.deepEqual(problems, [], "What's inside problems");
});

test("the What's inside check catches a missing part, a false dark mode and a bad lede", () => {
  const page = `<section class="dp-section" aria-labelledby="inside-h" data-inside-unit="views" data-inside-scheme="both">
    <p class="dp-lede">A board for deals.</p><ul class="dp-parts">
    <li class="dp-part"> <span class="dp-part-name">Deals</span> <p>Board.</p></li>
    <li class="dp-part"> <span class="dp-part-name">Pay runs &amp; Ledger</span> <p>Runs.</p></li>
    <li class="dp-part is-absent"> <span class="dp-part-name">Not included</span> <p>Sign-in.</p></li></ul></section>`;
  const inside = readInside(page);
  assert.deepEqual(inside, { unit: "views", scheme: "both", names: ["Deals", "Pay runs & Ledger"], lede: "A board for deals." });
  assert.equal(readInside("<section class=\"dp-section\"><h2>Files</h2></section>"), undefined);
  assert.deepEqual(insideProblems("fixture", inside, "<nav>DEALS</nav><h2>Pay runs &amp; ledger</h2>"), [
    "fixture: scheme is both, but index.html has no prefers-color-scheme: dark or data-theme",
    'fixture: the who-it-suits paragraph does not start with "For "',
  ]);
  assert.deepEqual(
    insideProblems("fixture", { ...inside, lede: `For ${"x".repeat(SUITS_MAX)}` }, '<html data-theme="light">Deals'),
    [
      'fixture: part "Pay runs & Ledger" does not occur in its index.html',
      `fixture: the who-it-suits paragraph is ${SUITS_MAX + 4} characters, over ${SUITS_MAX}`,
    ]
  );
  assert.deepEqual(insideProblems("fixture", { ...inside, names: [], lede: undefined, scheme: "dark" }, ""), [
    "fixture: What's inside lists no parts",
    "fixture: index.md has no who-it-suits paragraph before its first heading",
  ]);
  assert.equal(cardInside("# T\n\n## What is inside\n\nFor x.\n\n- Views (1): A\n\n## Files\n"), "## What is inside\n\nFor x.\n\n- Views (1): A\n\n");
});

// Same pattern as readFontStylesheets in src/lib/designTokens.ts.
const FONT_SHEET = /(?:href=["']|@import\s+url\(["']?)(https:\/\/(?:fonts\.googleapis\.com|api\.fontshare\.com)\/[^"')\s]+)/gi;
/** A stylesheet URL as comparable text: `family=Public+Sans` and `f[]=general-sans` read as "public sans", "general sans". */
function fontSheetText(url) {
  let text = url.replaceAll("&amp;", "&");
  try {
    text = decodeURIComponent(text);
  } catch {
    // A stray % leaves the URL as it is.
  }
  return text.toLowerCase().replace(/[+_-]+/g, " ");
}

/** Theme cards in the built catalog, by slug: every derived family, and the typeface badges shown. */
export function readThemeCards(catalogHtml) {
  return new Map(
    [...catalogHtml.matchAll(/<a class="theme-card"[^>]*\bdata-slug="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)].map(([, slug, body]) => {
      const fonts = body.match(/\bdata-fonts="([^"]*)"/)?.[1];
      const badge = (attr) =>
        [...body.matchAll(new RegExp(`<span class="badge"${attr}[^>]*>([^<]*)</span>`, "g"))].map((m) => decodeEntities(m[1]).trim());
      return [slug, { fonts: fonts ? decodeEntities(fonts).split("|") : [], fontBadges: badge(" data-font"), badges: badge("") }];
    })
  );
}

/** Problems with one theme card's typefaces, against the stylesheets its index.html loads. */
export function fontProblems(slug, card, themeHtml) {
  const problems = [];
  if (!card.fonts.length) return [`${slug}: design.md gives no readable typeface, so the card shows none`];
  const sheets = [...themeHtml.matchAll(FONT_SHEET)].map((m) => fontSheetText(m[1]));
  for (const font of card.fonts) {
    if (font !== SYSTEM_UI && !sheets.some((sheet) => sheet.includes(font.toLowerCase()))) {
      problems.push(`${slug}: ${font} is named in design.md but no font stylesheet in index.html loads it`);
    }
  }
  const [first, second, ...rest] = card.fontBadges;
  if (first !== card.fonts[0]) problems.push(`${slug}: the first typeface badge is not the heading family ${card.fonts[0]}`);
  if (rest.length) problems.push(`${slug}: ${card.fontBadges.length} typeface badges, at most 2`);
  if (second && first.length + second.length > FONT_BADGE_CHARS) {
    problems.push(`${slug}: "${first}" and "${second}" are over ${FONT_BADGE_CHARS} characters together, so the row would wrap`);
  }
  return problems;
}

// Expected outputs of the rule (gitignored/wave5/gaps-advice.md, gap 1):
// a pair, platform stacks, and a mono family that must not win.
const EXPECTED_FONTS = {
  "crm-dashboard": ["Public Sans"],
  "restaurant-booking-site": ["Fraunces", "Albert Sans"],
  "apparel-store": ["Newsreader", "Hanken Grotesk"],
  "social-reels-template": ["Spectral", "Outfit"],
  "fitness-tracker-mobile-app": [SYSTEM_UI],
  "food-delivery-mobile-app": [SYSTEM_UI],
  "accounting-dashboard": ["Chivo"],
  "game-landing-page": ["Sofia Sans Extra Condensed", "Atkinson Hyperlegible Next"],
};

test("every theme card names a typeface its page loads, on one row, and no HTML badge", () => {
  const r = readJson("registry.json");
  const cards = readThemeCards(readFileSync(join(DIST, "catalog", "index.html"), "utf8"));
  const problems = [];
  for (const theme of r.themes) {
    const card = cards.get(theme.slug);
    if (!card) {
      problems.push(`${theme.slug}: no card in the catalog`);
      continue;
    }
    problems.push(...fontProblems(theme.slug, card, readFileSync(join(DIST, "theme-files", theme.slug, "index.html"), "utf8")));
    const htmlOnly = theme.frameworks.length === 1 && theme.frameworks[0] === "HTML";
    if (card.fonts.length && htmlOnly && card.badges.includes("HTML")) problems.push(`${theme.slug}: the card still shows the HTML badge`);
    const expected = EXPECTED_FONTS[theme.slug];
    if (expected && card.fonts.join("|") !== expected.join("|")) {
      problems.push(`${theme.slug}: typefaces are ${card.fonts.join(", ")}, expected ${expected.join(", ")}`);
    }
  }
  assert.deepEqual(problems, [], "typeface problems");
  // Sofia Sans Extra Condensed and Atkinson Hyperlegible Next are 52 characters: the heading shows alone.
  if (cards.has("game-landing-page")) assert.deepEqual(cards.get("game-landing-page").fontBadges, ["Sofia Sans Extra Condensed"]);
});

test("the typeface check catches a family the page does not load, a wrapping row and a missing family", () => {
  const html = `<link href="https://fonts.googleapis.com/css2?family=Public+Sans:wght@400;700&amp;display=swap" rel="stylesheet">
    <style>@import url('https://api.fontshare.com/v2/css?f[]=general-sans@400&display=swap');</style>`;
  const ok = { fonts: ["Public Sans", "General Sans"], fontBadges: ["Public Sans", "General Sans"], badges: [] };
  assert.deepEqual(fontProblems("fixture", ok, html), []);
  assert.deepEqual(fontProblems("fixture", { ...ok, fonts: [SYSTEM_UI], fontBadges: [SYSTEM_UI] }, ""), []);
  assert.deepEqual(
    fontProblems("fixture", { fonts: ["Fraunces", "Public Sans"], fontBadges: ["Public Sans", "Sofia Sans Extra Condensed", "X"], badges: [] }, html),
    [
      "fixture: Fraunces is named in design.md but no font stylesheet in index.html loads it",
      "fixture: the first typeface badge is not the heading family Fraunces",
      "fixture: 3 typeface badges, at most 2",
      `fixture: "Public Sans" and "Sofia Sans Extra Condensed" are over ${FONT_BADGE_CHARS} characters together, so the row would wrap`,
    ]
  );
  assert.deepEqual(fontProblems("fixture", { fonts: [], fontBadges: [], badges: ["HTML"] }, html), [
    "fixture: design.md gives no readable typeface, so the card shows none",
  ]);
  const cards = readThemeCards(
    '<a class="theme-card" href="/x" data-slug="x" data-astro-cid-1><div class="framework-badges" data-fonts="A &amp; B|C" data-astro-cid-1>' +
      '<span class="badge" data-font data-astro-cid-1>A &amp; B</span><span class="badge" data-astro-cid-1>Vue</span></div></a>'
  );
  assert.deepEqual(cards.get("x"), { fonts: ["A & B", "C"], fontBadges: ["A & B"], badges: ["A & B", "Vue"] });
});

// The derivation rules themselves, on front matter no published theme has
// yet (hr-saas-landing writes `{fonts.font-display}` references). These load
// the TypeScript sources directly, which needs Node's type stripping (22.18+).
const canStripTypes = Boolean(process.features?.typescript);
const NO_TS = !canStripTypes && "this Node cannot import .ts files (needs 22.18 or later)";

test("themeFonts resolves references, drops monospace, skips string entries", { skip: NO_TS }, async () => {
  const { themeFonts, fontBadges } = await import("../src/lib/designTokens.ts");
  const hr = {
    fonts: {
      "font-display": '"Radio Canada Big", ui-sans-serif, system-ui, sans-serif',
      "font-sans": '"Radio Canada", ui-sans-serif, system-ui, sans-serif',
    },
    fontSizes: { "text-h1": "64px", "text-body": "17px", "text-sm": "14px" },
    typography: {
      "font-sans": '"Mona Sans", sans-serif',
      h1: { fontFamily: "{fonts.font-display}", fontSize: "{fontSizes.text-h1}" },
      // Unquoted in YAML, a reference arrives as a one-key mapping.
      body: { fontFamily: { "fonts.font-sans": null }, fontSize: { "fontSizes.text-body": null } },
      small: { fontFamily: "{fonts.font-sans}", fontSize: "{fontSizes.text-sm}" },
      figure: { fontFamily: "Chivo Mono, ui-monospace, monospace", fontSize: "5rem" },
    },
  };
  assert.deepEqual(themeFonts(hr), ["Radio Canada Big", "Radio Canada"]);
  assert.deepEqual(fontBadges(themeFonts(hr)), ["Radio Canada Big", "Radio Canada"]);
  // clamp() reads its floor (52px beats 3rem = 48px); with no body* style the smallest is the body.
  const display = {
    display: { fontFamily: "Fraunces, Georgia, serif", fontSize: "clamp(52px, 6vw, 88px)" },
    label: { fontFamily: "'Albert Sans', sans-serif", fontSize: "3rem" },
    caption: { fontFamily: "Albert Sans", fontSize: "12px" },
  };
  assert.deepEqual(themeFonts({ typography: display }), ["Fraunces", "Albert Sans"]);
  const platform = { title: { fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, Roboto, sans-serif", fontSize: "28px" } };
  assert.deepEqual(themeFonts({ typography: platform }), ["System UI"]);
  assert.deepEqual(themeFonts({ typography: { "font-sans": "Inter" } }), []);
  assert.deepEqual(themeFonts(undefined), []);
  assert.deepEqual(fontBadges(["Sofia Sans Extra Condensed", "Atkinson Hyperlegible Next"]), ["Sofia Sans Extra Condensed"]);
});

test("the card's What is inside fits its budget at every limit, and the rules pointer reads right", { skip: NO_TS }, async () => {
  const { INSIDE_LIMITS, INSIDE_CARD_MAX_BYTES: max, insideCardSection, rulesPointer, whoItSuits } = await import(
    "../src/lib/themeInside.ts"
  );
  assert.equal(max, INSIDE_CARD_MAX_BYTES, "the check's budget is the source's");
  const fill = (n) => "x".repeat(n);
  const widest = {
    unit: "sections",
    scheme: "both",
    parts: Array.from({ length: INSIDE_LIMITS.maxParts }, () => ({ name: fill(INSIDE_LIMITS.name), what: fill(INSIDE_LIMITS.what) })),
    notIncluded: fill(INSIDE_LIMITS.notIncluded),
  };
  const bytes = Buffer.byteLength(insideCardSection(widest, fill(INSIDE_LIMITS.suits)));
  assert.ok(bytes <= max, `What is inside at every limit is ${bytes} bytes, over ${max}`);
  assert.equal(insideCardSection(undefined, "For anyone."), "");

  assert.equal(rulesPointer([]), "");
  assert.equal(rulesPointer(["Do and don't"]), ' design.md has a "Do and don\'t" list: treat it as a constraint of the design, not a suggestion.');
  assert.equal(rulesPointer(["Adaptation boundaries"]), ' design.md has an "Adaptation boundaries" section: treat it as a constraint of the design, not a suggestion.');
  assert.equal(
    rulesPointer(["Do's and Don'ts", "Adaptation boundaries"]),
    ' design.md has a "Do\'s and Don\'ts" list and "Adaptation boundaries": treat them as constraints of the design, not suggestions.'
  );
  assert.equal(whoItSuits("\nFor a CRM.\n\n## Files\n"), "For a CRM.");
  assert.equal(whoItSuits("## Files\n\n- a"), undefined);
});
