// Deck pass: keys, links, overlays, the presenter window, print and page widths.
import { DASHES, show } from "./slides.mjs";

const WIDTHS = [360, 390, 768, 1024, 1440];
const STAGE = { width: 1920, height: 1080 };

/** A page on the deck, with fonts loaded. Script errors go to `add`. */
export async function open(context, url, viewport, add) {
  const page = await context.newPage();
  await page.setViewportSize(viewport);
  page.on("pageerror", (e) => add("-", "script-error", "page", e.message));
  // A web font that fails to load is reported once, as the `fonts` warning.
  page.on("console", (m) => m.type() === "error" && !/fonts\.(googleapis|gstatic)\.com/.test(m.location().url) &&
    add("-", "script-error", "console", m.text()));
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  return page;
}

const active = (page) => page.evaluate(() => __ck.active());

async function checkImages(page, file, add) {
  const broken = await page.evaluate(async () => {
    const images = [...document.images].filter((i) => i.getAttribute("src"));
    // Lazy images below the fold have not been asked for yet.
    for (const image of images) image.loading = "eager";
    await Promise.all(images.map((image) => image.decode().catch(() => {})));
    return images.filter((i) => !(i.complete && i.naturalWidth)).map((i) => i.getAttribute("src"));
  });
  for (const src of broken) add("-", "image", file, `${src} does not load`);
}

/** Presses `key` in window `on` until the deck's slide changes (step reveals take the first presses). */
async function press(page, key, on = page) {
  const from = await active(page);
  for (let n = 0; n < 4 && (await active(page)) === from; n++) {
    await on.keyboard.press(key);
    await page.waitForTimeout(350); // a slide transition is 300ms at most
  }
  return active(page);
}

async function checkKeys(page, ids, add) {
  const n = ids.length;
  await show(page, ids, 0);
  await page.keyboard.press("Home");
  for (let i = 0; i < n; i++) {
    const at = await active(page);
    if (at !== i) {
      add(ids[i] || String(i + 1), "keys", "ArrowRight", `stepping by key stops at slide ${at + 1}`);
      break;
    }
    const hash = await page.evaluate(() => location.hash);
    const accepted = ids[i] ? [`#${ids[i]}`] : [`#${i + 1}`, `#slide-${i + 1}`];
    if (i && !accepted.includes(hash)) add(ids[i] || String(i + 1), "deep-link", "location.hash", `is ${hash || "empty"}, not ${accepted[0]}`);
    if (i < n - 1) await press(page, "ArrowRight");
  }

  const mid = Math.min(2, n - 2);
  const moves = [
    ["Home", 0], ["End", n - 1], ["PageDown", mid + 1], ["PageUp", mid - 1], ["ArrowDown", mid + 1],
    ["ArrowUp", mid - 1], ["ArrowLeft", mid - 1], ["Space", mid + 1], ["Shift+Space", mid - 1],
  ];
  for (const [key, to] of moves) {
    await show(page, ids, mid);
    const at = await press(page, key);
    if (at !== to) add("-", "keys", key, `from slide ${mid + 1} goes to ${at + 1}, not ${to + 1}`);
  }
  for (const target of [n, 2]) {
    await show(page, ids, 0);
    for (const key of [...String(target), "Enter"]) await page.keyboard.press(key);
    await page.waitForTimeout(200);
    if ((await active(page)) !== target - 1) add("-", "keys", `${target} Enter`, `does not jump to slide ${target}`);
  }
}

async function checkOverlays(page, ids, add, chrome) {
  await show(page, ids, 1);
  await chrome(page);
  for (const [key, what] of [["o", "overview"], ["?", "help"]]) {
    await page.keyboard.press(key);
    await page.waitForTimeout(450);
    if (!(await page.evaluate(() => __ck.dialogs()))) add("-", "overlay", key, `${what} does not open a dialog`);
    await chrome(page);
    await page.keyboard.press("Escape");
    await page.waitForTimeout(400);
    if (await page.evaluate(() => __ck.dialogs())) add("-", "overlay", "Escape", `does not close the ${what}`);
  }
  await show(page, ids, 1);
  const frame = await page.evaluate(() => __ck.slides()[1].getBoundingClientRect().toJSON());
  for (const [on, off] of [["b", "b"], [".", "Escape"]]) {
    for (const [key, expected, fault] of [[on, true, "does not black out the screen"], [off, false, "does not end the blackout"]]) {
      await page.keyboard.press(key);
      await page.waitForTimeout(250);
      if ((await page.evaluate((f) => __ck.blackedOut(f), frame)) !== expected) add("-", "overlay", key, fault);
    }
  }
}

/** Dashes in whatever the presenter view shows besides the slide copies: the notes. */
async function checkNotes(view, slide, add) {
  for (const text of await view.evaluate(() => __ck.visibleText(false))) {
    for (const [pattern, what] of DASHES) {
      const hit = text.match(pattern);
      if (hit) add(slide, "dash", "presenter notes", `${what}: "${text.slice(Math.max(0, hit.index - 20), hit.index + 20).trim()}"`);
    }
  }
}

/** The second window: it opens, and follows two steps in both directions. */
async function checkWindow(page, ids, add, chrome) {
  await show(page, ids, 1);
  const opening = page.waitForEvent("popup", { timeout: 2000 }).catch(() => null);
  await page.keyboard.press("s");
  const view = await opening;
  if (!view) {
    add("-", "presenter", "S", "opens no second window (the presenter view must be a window, with a modal as fallback)");
    return false;
  }
  await view.waitForLoadState("networkidle");
  await view.waitForTimeout(600);
  if (!view.url().includes("presenter")) add("-", "presenter", "S", "the window is not the deck with ?presenter");
  await chrome(view);
  for (let step = 1; step <= 2; step++) {
    const at = await press(page, "ArrowRight");
    await page.waitForTimeout(500);
    // Current and next: after one step the new slide was already on show as "next".
    const headings = await page.evaluate((i) => [__ck.heading(i), __ck.heading(i + 1)], at);
    const seen = await view.evaluate(() => __ck.visibleText(true).join("").replace(/\s+/g, ""));
    if (!headings.every((heading) => seen.includes(heading))) add("-", "presenter", "window", `does not follow the deck (step ${step})`);
  }
  for (let step = 1; step <= 2; step++) {
    const from = await active(page);
    if ((await press(page, "ArrowRight", view)) !== from + 1) add("-", "presenter", "window", `the deck does not follow the presenter (step ${step})`);
  }
  for (let i = 0; i < ids.length; i++) {
    await show(page, ids, i);
    await checkNotes(view, ids[i] || String(i + 1), add);
  }
  await view.close();
  return true;
}

/** With pop-ups blocked, S must still give the in-page modal. */
async function checkModal(context, url, ids, add, readNotes, chrome) {
  const page = await open(context, url, STAGE, add);
  await page.evaluate(() => (window.open = () => null));
  await show(page, ids, 0);
  await page.keyboard.press("s");
  await page.waitForTimeout(500);
  if (!(await page.evaluate(() => __ck.dialogs()))) {
    add("-", "presenter", "S", "with the pop-up blocked there is no modal fallback");
  } else {
    await chrome(page);
    if (readNotes) {
      for (let i = 0; i < ids.length; i++) {
        await checkNotes(page, ids[i] || String(i + 1), add);
        await press(page, "ArrowRight");
      }
    }
    await page.keyboard.press("Escape");
    await page.waitForTimeout(400);
    if (await page.evaluate(() => __ck.dialogs())) add("-", "overlay", "Escape", "does not close the presenter view");
  }
  await page.close();
}

async function checkLinks(context, url, ids, add) {
  const n = Math.min(5, ids.length);
  const links = [[`#${n}`, n - 1]];
  if (ids[n - 1]) links.push([`#${ids[n - 1]}`, n - 1]);
  for (const [hash, index] of links) {
    const page = await open(context, url + hash, STAGE, add);
    if ((await active(page)) !== index) add("-", "deep-link", hash, `does not open slide ${index + 1}`);
    await page.close();
  }
}

async function checkPrint(context, url, add) {
  const page = await open(context, url, { width: 1280, height: 720 }, add);
  await page.emulateMedia({ media: "print" });
  await page.waitForTimeout(500);
  const p = await page.evaluate(() => __ck.printState());
  if (p.missing.length) add("-", "print", "section.slide", `slides not printed: ${p.missing.join(", ")}`);
  if (p.extra) add("-", "print", "section.slide", `${p.extra} slide copies are printed too`);
  if (p.stacked) add("-", "print", "section.slide", `${p.stacked} printed slides lie on top of each other`);
  if (p.steps) add("-", "print", "[data-step]", `${p.steps} steps are hidden in print`);
  for (const selector of new Set(p.chrome)) add("-", "print", selector, "deck chrome is printed");
  await page.close();
}

async function checkWidths(context, urls, ids, add) {
  for (const [file, url] of urls) {
    for (const width of WIDTHS) {
      const page = await open(context, url, { width, height: 800 }, add);
      if (width === 1440 && file !== "index.html") await checkImages(page, file, add);
      const count = file === "index.html" ? ids.length : 1;
      for (let i = 0; i < count; i++) {
        if (file === "index.html") await show(page, ids, i, 80);
        const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        if (over > 0) {
          const slide = file === "index.html" ? ids[i] || String(i + 1) : "-";
          add(slide, "overflow", file, `scrolls sideways by ${over}px at ${width}px`);
          break;
        }
      }
      await page.close();
    }
  }
}

/** Everything that needs the deck as a whole. `main` is the page the slide pass used. */
export async function deckPass({ context, main, ids, urls, add }) {
  const url = urls[0][1];
  const chrome = async (page) => {
    for (const f of await page.evaluate(() => __ck.chromeType())) add("-", "type-size", f.selector, f.detail);
  };
  await checkImages(main, "index.html", add);
  await checkKeys(main, ids, add);
  await checkOverlays(main, ids, add, chrome);
  const windowed = await checkWindow(main, ids, add, chrome);
  await checkModal(context, url, ids, add, !windowed, chrome);
  await checkLinks(context, url, ids, add);
  await checkPrint(context, url, add);
  await checkWidths(context, urls, ids, add);
}
