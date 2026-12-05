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

// /llms.txt is read whole by every agent that starts there, so its size is a
// budget (LLMS_TXT_MAX_BYTES in src/pages/llms.txt.ts), and it must list each
// published item once, by its card.
test("llms.txt lists every published item once, by its card, within its size limit", () => {
  const source = readFileSync("src/pages/llms.txt.ts", "utf8");
  const limit = Number(source.match(/export const LLMS_TXT_MAX_BYTES = ([\d_]+);/)?.[1].replaceAll("_", ""));
  assert.ok(limit > 0, "LLMS_TXT_MAX_BYTES found in src/pages/llms.txt.ts");
  const text = readFileSync(join(DIST, "llms.txt"), "utf8");
  assert.ok(Buffer.byteLength(text) <= limit, `llms.txt is ${Buffer.byteLength(text)} bytes, over ${limit}`);

  const r = readJson("registry.json");
  const cards = [...r.themes, ...r.components, ...r.assets].map((item) => item.markdown);
  const linked = [...text.matchAll(/\]\((https:\/\/wishthemes\.com\/(?:themes|components|assets)\/[^)\s]+\.md)\)/g)].map((m) => m[1]);
  assert.deepEqual([...linked].sort(), [...cards].sort(), "card links in llms.txt equal the registry's items");
  assert.doesNotMatch(text, /(theme|component|asset)-files\//, "llms.txt links cards, never the design files");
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
