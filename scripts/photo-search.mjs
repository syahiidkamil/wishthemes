// Search openly licensed photographs for theme imagery and (optionally) save a contact sheet of the results.
//
// Usage:
//   node scripts/photo-search.mjs "<query>" [--source=openverse|commons] [--n=24] [--page=1]
//                                 [--license=cc0,pdm,by] [--orientation=wide|tall|square]
//                                 [--sheet=path/to/sheet.png] [--json=path/to/results.json]
//
// Only CC0, Public Domain Mark and CC BY results are requested by default: those can ship inside a
// theme bundle with a credit line. Results print as: index, licence, size, creator, landing page, file URL.
// The client name below is generic on purpose; do not add personal or project details to requests.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const UA = "theme-photo-search/1.0";
const args = process.argv.slice(2);
const query = args.find((a) => !a.startsWith("--"));
const opt = Object.fromEntries(
  args.filter((a) => a.startsWith("--")).map((a) => {
    const [k, ...v] = a.slice(2).split("=");
    return [k, v.join("=") || "1"];
  })
);
if (!query) {
  console.error('usage: node scripts/photo-search.mjs "<query>" [--source=openverse|commons] [--n=24] [--sheet=out.png]');
  process.exit(2);
}
const n = Math.min(+(opt.n ?? 24), 60);
const page = +(opt.page ?? 1);
const source = opt.source ?? "openverse";
const wantLicences = (opt.license ?? "cc0,pdm,by").split(",");

async function getJson(url) {
  const res = await fetch(url, { headers: { "User-Agent": UA, Accept: "application/json" } });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  return res.json();
}

async function openverse() {
  const p = new URLSearchParams({
    q: query,
    license: wantLicences.join(","),
    page_size: String(Math.min(n, 20)), // anonymous requests are capped at 20 per page
    page: String(page),
    mature: "false",
  });
  if (opt.orientation) p.set("aspect_ratio", opt.orientation);
  if (opt.size !== "any") p.set("size", "large");
  if (opt.category) p.set("category", opt.category); // photograph | illustration | digitized_artwork
  if (opt.provider) p.set("source", opt.provider); // e.g. stocksnap,rawpixel,flickr,wikimedia,met
  const out = [];
  let pg = page;
  while (out.length < n) {
    p.set("page", String(pg));
    const data = await getJson(`https://api.openverse.org/v1/images/?${p}`);
    for (const r of data.results ?? []) {
      out.push({
        licence: `${r.license}${r.license_version ? " " + r.license_version : ""}`.toUpperCase(),
        width: r.width,
        height: r.height,
        creator: r.creator ?? "unknown",
        title: r.title ?? "",
        page: r.foreign_landing_url,
        file: r.url,
        thumb: r.thumbnail,
        provider: r.source,
      });
    }
    if (!data.results?.length || pg >= (data.page_count ?? 1)) break;
    pg++;
  }
  return out.slice(0, n);
}

const COMMONS_OK = /^(cc0|public domain|pd|cc[- ]by[- ]\d|cc by \d|cc-by-\d)/i;

async function commons() {
  const p = new URLSearchParams({
    action: "query",
    format: "json",
    generator: "search",
    gsrsearch: `${query} filetype:bitmap`,
    gsrnamespace: "6",
    gsrlimit: String(Math.min(n * 2, 50)),
    gsroffset: String((page - 1) * Math.min(n * 2, 50)),
    prop: "imageinfo",
    iiprop: "url|size|extmetadata",
    iiurlwidth: "640",
  });
  const data = await getJson(`https://commons.wikimedia.org/w/api.php?${p}`);
  const out = [];
  for (const pg of Object.values(data.query?.pages ?? {})) {
    const ii = pg.imageinfo?.[0];
    if (!ii) continue;
    const meta = ii.extmetadata ?? {};
    const licence = meta.LicenseShortName?.value ?? "unknown";
    // Share-alike, non-commercial and no-derivatives licences are left out on purpose.
    if (!COMMONS_OK.test(licence) || /sa|nc|nd/i.test(licence.replace(/^cc[- ]by[- ]?/i, ""))) continue;
    if (ii.width < 1400) continue;
    out.push({
      licence,
      width: ii.width,
      height: ii.height,
      creator: (meta.Artist?.value ?? "unknown").replace(/<[^>]+>/g, "").trim().slice(0, 60),
      title: pg.title,
      page: ii.descriptionurl,
      file: ii.url,
      thumb: ii.thumburl,
      provider: "wikimedia",
    });
  }
  return out.slice(0, n);
}

const results = source === "commons" ? await commons() : await openverse();
results.forEach((r, i) =>
  console.log(
    `${String(i + 1).padStart(2)} ${r.licence.padEnd(10)} ${String(r.width).padStart(5)}x${String(r.height).padEnd(5)} ${r.provider.padEnd(10)} ${r.creator.slice(0, 28).padEnd(28)} ${r.page}\n   ${r.file}`
  )
);
console.log(`${results.length} results for "${query}" from ${source}`);

if (opt.json) {
  mkdirSync(dirname(opt.json), { recursive: true });
  writeFileSync(opt.json, JSON.stringify(results, null, 2));
}

if (opt.sheet && results.length) {
  const { default: sharp } = await import("sharp");
  const cols = 6, cw = 320, ch = 240, gap = 8;
  const rows = Math.ceil(results.length / cols);
  const cells = [];
  for (const [i, r] of results.entries()) {
    try {
      const res = await fetch(r.thumb ?? r.file, { headers: { "User-Agent": UA } });
      if (!res.ok) throw new Error(String(res.status));
      const img = await sharp(Buffer.from(await res.arrayBuffer()))
        .resize(cw, ch, { fit: "inside", background: "#222222" })
        .extend({ top: 0, bottom: 0, left: 0, right: 0 })
        .png()
        .toBuffer();
      const label = Buffer.from(
        `<svg xmlns="http://www.w3.org/2000/svg" width="44" height="26"><rect width="44" height="26" fill="#000"/><text x="22" y="19" font-family="Helvetica" font-size="17" font-weight="700" fill="#fff" text-anchor="middle">${i + 1}</text></svg>`
      );
      const left = gap + (i % cols) * (cw + gap), top = gap + Math.floor(i / cols) * (ch + gap);
      cells.push({ input: img, left, top }, { input: label, left, top });
    } catch (e) {
      console.error(`thumb ${i + 1} failed: ${e.message}`);
    }
  }
  mkdirSync(dirname(opt.sheet), { recursive: true });
  await sharp({
    create: { width: gap + cols * (cw + gap), height: gap + rows * (ch + gap), channels: 3, background: "#222222" },
  })
    .composite(cells)
    .png()
    .toFile(opt.sheet);
  console.log(`sheet: ${opt.sheet}`);
}
