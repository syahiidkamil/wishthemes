// Review captures for one theme, straight from its source folder (no build needed).
// Scrolls the page first so scroll reveals and lazy images fire, then writes viewport slices
// and prints the checks a reviewer wants before reading the pictures.
//
//   node scripts/review-theme.mjs <slug> [width ...]        (default widths: 1440 360)
//
// Output: gitignored/review/<slug>/<width>-<n>.png
import { chromium } from "playwright";
import { mkdirSync, rmSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const [slug, ...rest] = process.argv.slice(2);
if (!slug) {
  console.error("usage: node scripts/review-theme.mjs <slug> [width ...]");
  process.exit(1);
}
const widths = rest.length ? rest.map(Number) : [1440, 360];
const file = process.env.REVIEW_FILE ?? "index.html";
const url = pathToFileURL(resolve(root, "src/content/themes", slug, file)).href;
const out = resolve(root, "gitignored/review", slug);
if (file === "index.html") rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const prefix = file === "index.html" ? "" : file.replace(/\.html$/, "") + "-";

/** Height of one slice. Tall enough to keep the count low, short enough to stay legible. */
const sliceHeight = (w) => (w >= 1000 ? 1600 : 1400);

const browser = await chromium.launch();
for (const w of widths) {
  const page = await browser.newPage({ viewport: { width: w, height: 900 } });
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("requestfailed", (r) => errors.push("failed " + r.url().split("/").pop()));
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) {
      scrollTo({ top: y, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 120));
    }
    scrollTo({ top: 0, behavior: "instant" });
  });
  await page.waitForTimeout(900);

  const facts = await page.evaluate(() => {
    const imgs = [...document.images].filter((i) => i.getAttribute("src"));
    const name = (i) => i.getAttribute("src").split("/").pop();
    const seen = new Map();
    for (const i of imgs) seen.set(name(i), (seen.get(name(i)) ?? 0) + 1);
    const dpr = 1;
    return {
      height: document.documentElement.scrollHeight,
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      images: imgs.length,
      broken: imgs.filter((i) => i.complete && i.naturalWidth === 0).map(name),
      repeated: [...seen].filter(([, n]) => n > 1).map(([k, n]) => `${k} x${n}`),
      // Shown wider than the file has pixels for: soft on a 1x screen, worse on 2x.
      upscaled: imgs
        .filter((i) => i.naturalWidth && i.clientWidth * dpr > i.naturalWidth * 1.05)
        .map((i) => `${name(i)} ${i.naturalWidth}px shown at ${i.clientWidth}px`),
      fonts: [...new Set([...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family.replace(/"/g, "")))],
      emDash: (document.body.innerText.match(/—/g) ?? []).length,
    };
  });

  const step = sliceHeight(w);
  const slices = Math.ceil(facts.height / step);
  for (let n = 0; n < slices; n++) {
    const y = n * step;
    await page.screenshot({
      path: `${out}/${prefix}${w}-${String(n + 1).padStart(2, "0")}.png`,
      fullPage: true,
      clip: { x: 0, y, width: w, height: Math.min(step, facts.height - y) },
    });
  }
  console.log(
    `${slug}/${file} @${w}: height ${facts.height}, ${slices} slices, overflow ${facts.overflow}, ` +
      `${facts.images} images, em dashes ${facts.emDash}`,
  );
  console.log(`  fonts: ${facts.fonts.join(", ") || "none loaded"}`);
  if (facts.broken.length) console.log(`  BROKEN: ${facts.broken.join(", ")}`);
  if (facts.repeated.length) console.log(`  repeated: ${facts.repeated.join(", ")}`);
  if (facts.upscaled.length) console.log(`  upscaled: ${facts.upscaled.join("; ")}`);
  if (errors.length) console.log(`  errors: ${[...new Set(errors)].join(" | ")}`);
  await page.close();
}
await browser.close();
