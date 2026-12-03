// Screenshot pages of a running site and report console/page errors.
// Usage: node scripts/shot.mjs <baseUrl> <outDir> 'name|/path|width|height|fullPage(0|1)' ...
// baseUrl may be a file:// directory URL to shoot standalone theme files.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const [, , base, outDir, ...pages] = process.argv;
if (!base || !outDir || pages.length === 0) {
  console.error("usage: node scripts/shot.mjs <baseUrl> <outDir> 'name|/path|w|h|full' ...");
  process.exit(2);
}
mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch();
let failed = 0;
for (const spec of pages) {
  const [name, path, w = "1440", h = "900", full = "0"] = spec.split("|");
  const page = await browser.newPage({ viewport: { width: +w, height: +h } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("requestfailed", (r) => errors.push(`request failed: ${r.url()}`));
  await page
    .goto(base + path, { waitUntil: "networkidle", timeout: 30000 })
    .catch((e) => errors.push("nav: " + e.message));
  await page.waitForTimeout(600);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  if (overflow > 1) errors.push(`horizontal overflow ${overflow}px`);
  await page.screenshot({ path: `${outDir}/${name}.png`, fullPage: full === "1" });
  if (errors.length) failed++;
  console.log(name, errors.length ? "ERRORS: " + errors.join(" ; ") : "ok");
  await page.close();
}
await browser.close();
process.exit(failed ? 1 : 0);
