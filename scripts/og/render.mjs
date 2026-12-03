// Renders the site's default social card, public/og.png (1200 x 630), from
// scripts/og/template.html plus a strip of real theme thumbnails.
// Re-run after themes land: `npm run og`. Only published themes (folders with
// an index.md) are used, in shelf order (`order`, then featured, then newest), at most four; no slug is
// named here. `npm run og -- <path>` writes elsewhere, to preview a card
// without touching public/og.png.
import { chromium } from "playwright";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const themesDir = resolve(root, "src/content/themes");
const MAX_THUMBS = 4;

const field = (md, name) => md.match(new RegExp(`^${name}:\\s*"?([^"\\n]*)"?`, "m"))?.[1];

function publishedThumbnails() {
  return readdirSync(themesDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => ({ dir: resolve(themesDir, d.name), index: resolve(themesDir, d.name, "index.md") }))
    .filter((t) => existsSync(t.index) && existsSync(resolve(t.dir, "thumbnail.png")))
    .map((t) => {
      const md = readFileSync(t.index, "utf8");
      return {
        png: resolve(t.dir, "thumbnail.png"),
        order: Number(field(md, "order") ?? Number.POSITIVE_INFINITY),
        featured: field(md, "featured") === "true",
        date: field(md, "date") ?? "",
      };
    })
    .sort((a, b) => a.order - b.order || Number(b.featured) - Number(a.featured) || b.date.localeCompare(a.date))
    .slice(0, MAX_THUMBS);
}

const dataUri = (path, type) => `data:${type};base64,${readFileSync(path).toString("base64")}`;

const thumbs = publishedThumbnails();
const html = readFileSync(resolve(root, "scripts/og/template.html"), "utf8")
  .replace("{{LOGO}}", dataUri(resolve(root, "public/wishthemes_logo.webp"), "image/webp"))
  .replace(
    "{{THUMBS}}",
    thumbs.map((t) => `<div class="shot"><img src="${dataUri(t.png, "image/png")}" alt="" /></div>`).join("")
  );

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(html, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  if (thumbs.length === 0) await page.evaluate(() => document.body.classList.add("empty"));
  const out = process.argv[2] ? resolve(process.argv[2]) : resolve(root, "public/og.png");
  await page.screenshot({ path: out });
  console.log(`wrote ${out} with ${thumbs.length} theme thumbnail(s)`);
} finally {
  await browser.close();
}
