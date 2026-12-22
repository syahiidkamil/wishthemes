// The shared checker for slide-deck themes, straight from their source folders
// (no build needed). It reads the files, measures every slide at 1920 x 1080 and
// drives the deck: keys, links, overlays, presenter window, print, widths.
// It does not judge taste.
//
//   node scripts/check-deck.mjs <slug> [...] | --all   [--json] [--root <themes dir>]
//
// --all takes every theme with `category: "slides"`. One line per finding:
//   slug  #slide-id  rule  selector  detail
// Exit 1 on any failure (warnings do not fail), 2 on a usage error.
//
// What a deck provides: slides as `section.slide[id]`, a `.slide-source` line,
// and `window.__DECK_VERIFY__()` returning {reconciles, checks:[{name, ok}],
// figures:{name: value}}. Opt-outs, each counted in the report: data-over-photo,
// data-figure-exempt, data-truncate-ok.
import { chromium } from "playwright";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { staticPass } from "./check-deck/static.mjs";
import { install } from "./check-deck/page.mjs";
import { slidePass } from "./check-deck/slides.mjs";
import { deckPass, open } from "./check-deck/deck.mjs";

const OPT_OUTS = ["data-over-photo", "data-figure-exempt", "data-truncate-ok"];

const args = process.argv.slice(2);
const json = args.includes("--json");
const rootAt = args.indexOf("--root");
const themes = rootAt >= 0
  ? resolve(args[rootAt + 1] ?? "")
  : resolve(dirname(fileURLToPath(import.meta.url)), "..", "src/content/themes");
let slugs = args.filter((a, i) => !a.startsWith("--") && (rootAt < 0 || i !== rootAt + 1));
if (args.includes("--all")) {
  slugs = readdirSync(themes).filter((slug) => {
    const meta = join(themes, slug, "index.md");
    return existsSync(meta) && /^category:\s*["']?slides["']?\s*$/m.test(readFileSync(meta, "utf8"));
  });
}
const unknown = slugs.filter((slug) => !existsSync(join(themes, slug, "index.html")));
if (!slugs.length || unknown.length) {
  if (unknown.length) console.error(`no index.html for: ${unknown.join(", ")}`);
  console.error("usage: node scripts/check-deck.mjs <slug> [...] | --all [--json] [--root <themes dir>]");
  process.exit(2);
}

async function checkDeck(browser, slug) {
  const dir = join(themes, slug);
  const findings = staticPass(dir);
  const seen = new Set();
  const add = (slide, rule, selector, detail, level = "fail") => {
    const key = [slide, rule, selector, detail].join("|");
    if (!seen.has(key)) findings.push({ slide, rule, level, selector, detail });
    seen.add(key);
  };
  const urls = ["index.html", "components.html"]
    .filter((f) => existsSync(join(dir, f)))
    .map((f) => [f, pathToFileURL(join(dir, f)).href]);
  const context = await browser.newContext();
  await context.addInitScript(install);
  const optOuts = {};
  try {
    const main = await open(context, urls[0][1], { width: 1920, height: 1080 }, add);
    const fonts = await main.evaluate(() => ({
      linked: !!document.querySelector('link[href*="fonts.googleapis.com/css"]'),
      loaded: [...document.fonts].some((f) => f.status === "loaded"),
    }));
    if (fonts.linked && !fonts.loaded) add("-", "fonts", "document.fonts", "web fonts did not load: sizes are of fallback fonts", "warn");
    for (const name of OPT_OUTS) {
      optOuts[name] = await main.evaluate((a) => document.querySelectorAll(`section.slide [${a}], section.slide[${a}]`).length, name);
    }
    const ids = await slidePass(main, add);
    if (ids.length > 1) await deckPass({ context, main, ids, urls, add });
  } catch (error) {
    add("-", "crash", "checker", `stopped early: ${error.message.split("\n")[0]}`);
  }
  await context.close();
  const counts = {};
  for (const f of findings) if (f.level === "fail") counts[f.rule] = (counts[f.rule] ?? 0) + 1;
  const warnings = findings.filter((f) => f.level === "warn").length;
  return { slug, failures: findings.length - warnings, warnings, counts, optOuts, findings };
}

// An installed Chrome can freeze on its first context when several start at once (seen with
// five runs side by side). Ask for one with a time limit, and start another Chrome if it hangs.
async function startBrowser() {
  for (let attempt = 1; attempt <= 3; attempt++) {
    const browser = await chromium.launch();
    const answered = browser.newContext().then((context) => context.close()).then(() => true, () => false);
    if (await Promise.race([answered, new Promise((done) => setTimeout(done, 20_000))])) return browser;
  }
  console.error("the browser does not answer: run the check again");
  process.exit(2);
}

const browser = await startBrowser();
const decks = [];
for (const slug of slugs) decks.push(await checkDeck(browser, slug));

const ok = decks.every((d) => !d.failures);
if (json) console.log(JSON.stringify({ ok, decks }, null, 2));
else {
  for (const d of decks) {
    for (const f of d.findings) {
      console.log(`${d.slug}  #${f.slide}  ${f.rule}  ${f.selector}  ${f.detail}${f.level === "warn" ? "  (warning)" : ""}`);
    }
    const rules = Object.entries(d.counts).sort((a, b) => b[1] - a[1]).map(([rule, n]) => `${rule} ${n}`);
    const optOuts = Object.entries(d.optOuts).map(([name, n]) => `${name} ${n}`);
    console.log(`${d.slug}: ${d.failures} failures, ${d.warnings} warnings${rules.length ? ` (${rules.join(", ")})` : ""}; opt-outs: ${optOuts.join(", ")}`);
  }
}
// An installed Chrome can take long to shut down, or hang when several close at once, so the
// report is out first and the wait is capped. Playwright kills the browser when the process exits.
await Promise.race([browser.close(), new Promise((done) => setTimeout(done, 5000))]);
process.stdout.write("", () => process.exit(ok ? 0 : 1));
