// Per-slide pass at 1920 x 1080: the verify hook, layout and type on each slide,
// dashes in rendered text and figures that nothing vouches for.

const TOKEN = /(?<currency>[$\u20AC\u00A3\u00A5]\s?|\b(?:USD|EUR|GBP|CHF|DKK|SEK|NOK|NZD|AUD|CAD|JPY)\s)?(?<number>\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?)(?<suffix>%|(?:bn|[kMB])(?![A-Za-z])|[x\u00D7](?![A-Za-z0-9]))?/g;
const DATES_AND_TIMES = /\b\d{4}-\d{2}-\d{2}\b|\b\d{1,2}[/.]\d{1,2}[/.]\d{2,4}\b|\b\d{1,2}:\d{2}(?::\d{2})?\b/g;
const SCALE = { k: 1e3, M: 1e6, B: 1e9, bn: 1e9 };
export const DASHES = [
  [/\u2014/, "em dash"],
  [/\u2013/, "en dash"],
  [/[\p{L}\p{N}%.,)] - [\p{L}\p{N}$(]/u, "spaced hyphen used as a dash"],
  [/--/, "double hyphen"],
];

/** Figures in a line of text: currency, percentages, multiples, 3+ digits, k/M/B. */
export function figureTokens(line) {
  const text = line.replace(DATES_AND_TIMES, " ");
  const out = [];
  for (const m of text.matchAll(TOKEN)) {
    const { currency, number, suffix } = m.groups;
    const before = text.slice(0, m.index), after = text.slice(m.index + m[0].length);
    // Joined to letters: C57.91, SUB-104, M2-0142, 28th.
    if (!currency && /[A-Za-z_][\w.\-/]*$/.test(before)) continue;
    if (!suffix && /^[A-Za-z_]/.test(after)) continue;
    const digits = number.replace(/,/g, "");
    if (!currency && !suffix && digits.split(".")[0].length < 3) continue;
    if (!currency && !suffix && /^(19\d\d|20\d\d|2100)$/.test(number)) continue;
    const unit = SCALE[suffix] ?? 1;
    const value = Number(digits) * unit;
    const decimals = digits.split(".")[1]?.length ?? 0;
    out.push({ token: m[0].trim(), value, percent: suffix === "%", within: 0.5 * 10 ** -decimals * unit + 1e-9 * value });
  }
  return out;
}

/** Every number in the hook's `figures`, however it is nested or typed. */
function numbersIn(value) {
  if (typeof value === "number") return [value];
  if (typeof value === "string") {
    return /^-?[\d.]+$/.test(value) ? [Number(value)] : figureTokens(value).map((t) => t.value);
  }
  return value && typeof value === "object" ? Object.values(value).flatMap(numbersIn) : [];
}

const vouched = (t, numbers) =>
  numbers.some((n) => Math.abs(Math.abs(n) - t.value) <= t.within || (t.percent && Math.abs(Math.abs(n) * 100 - t.value) <= t.within));

/** Opens slide `index` by its link, else by keys. Returns whether it is on screen. */
export async function show(page, ids, index, wait = 450) {
  await page.evaluate((hash) => (location.hash = hash), `#${ids[index] || index + 1}`);
  await page.waitForTimeout(wait);
  const active = () => page.evaluate(() => __ck.active());
  if ((await active()) === index) return true;
  await page.keyboard.press("Home");
  for (let n = 0; n < ids.length * 4 && (await active()) < index; n++) await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(wait);
  return (await active()) === index;
}

function checkVerify(hook, add) {
  if (!hook) return add("-", "verify", "window.__DECK_VERIFY__", "hook is missing");
  if (hook.error) return add("-", "verify", "window.__DECK_VERIFY__", `throws: ${hook.error}`);
  const at = "window.__DECK_VERIFY__";
  if (hook.reconciles !== true) add("-", "verify", at, `reconciles is ${hook.reconciles}`);
  if (!Array.isArray(hook.checks) || !hook.checks.length) add("-", "verify", at, "returns no checks list");
  else for (const c of hook.checks) if (c.ok !== true) add("-", "verify", at, `check failed: ${c.name}`);
  if (!hook.figures || !Object.keys(hook.figures).length) add("-", "verify", at, "returns no figures map");
}

/** Runs the per-slide checks on an open deck page. Returns the slide ids. */
export async function slidePass(page, add) {
  const ids = await page.evaluate(() => __ck.slides().map((s) => s.id));
  if (!ids.length) {
    add("-", "contract", "section.slide", "no slides found");
    return ids;
  }
  const unnamed = ids.flatMap((id, i) => (id ? [] : [i + 1]));
  if (unnamed.length) add("-", "contract", "section.slide", `${unnamed.length} of ${ids.length} slides have no id`);

  const hook = await page.evaluate(() => {
    if (typeof window.__DECK_VERIFY__ !== "function") return null;
    try {
      return window.__DECK_VERIFY__();
    } catch (e) {
      return { error: e.message };
    }
  });
  checkVerify(hook, add);
  const numbers = numbersIn(hook?.figures);

  let sourced = 0;
  for (let i = 0; i < ids.length; i++) {
    const slide = ids[i] || String(i + 1);
    if (!(await show(page, ids, i))) {
      add(slide, "keys", "section.slide", "cannot be opened by its link or by keys");
      continue;
    }
    const m = await page.evaluate((n) => __ck.measure(n), i);
    for (const f of m.found) add(slide, f.rule, f.selector, f.detail);
    sourced += m.hasSource ? 1 : 0;
    const listed = new Set();
    for (const block of m.blocks) {
      for (const [pattern, what] of DASHES) {
        const hit = block.text.match(pattern);
        if (hit) add(slide, "dash", block.selector, `${what}: "${block.text.slice(Math.max(0, hit.index - 20), hit.index + 20).trim()}"`);
      }
      for (const t of figureTokens(block.figures)) {
        if (listed.has(t.token) || vouched(t, numbers)) continue;
        listed.add(t.token);
        if (m.hasSource) add(slide, "figure", block.selector, `${t.token} is not in figures (slide has a source line)`, "warn");
        else add(slide, "figure", block.selector, `${t.token} is not in figures and the slide has no source line`);
      }
    }
  }
  if (!sourced) add("-", "contract", ".slide-source", "no slide has a .slide-source line, so every slide reads as unsourced");
  return ids;
}
