// Page-side helpers. `install` runs inside the deck (context.addInitScript), so it
// may use nothing from outside its own body. It defines window.__ck.

export function install() {
  const ck = (window.__ck = {});
  const style = (el) => getComputedStyle(el);
  const DIALOG = 'dialog, [role="dialog"], [aria-modal="true"]';
  let slides;
  /** The deck's own slides, not the clones an overview or presenter view makes. */
  ck.slides = () => (slides ??= [...document.querySelectorAll("section.slide")].filter((s) => !s.closest(DIALOG)));

  const opacity = (el) => {
    let value = 1;
    for (let n = el; n; n = n.parentElement) {
      const s = style(n);
      if (s.display === "none") return 0;
      value *= Number(s.opacity);
      // Screen-reader-only boxes: 1px, clipped.
      if (n.offsetWidth <= 1 && n.offsetHeight <= 1 && s.overflow === "hidden" && s.position === "absolute") return 0;
    }
    return value;
  };
  const shown = (el) => {
    const r = el.getBoundingClientRect();
    return style(el).visibility === "visible" && opacity(el) > 0.05 && r.width > 1 && r.height > 1;
  };
  ck.active = () => ck.slides().findIndex((s) => style(s).visibility === "visible" && opacity(s) > 0.5);

  const name = (el) =>
    el.tagName.toLowerCase() + (el.id ? `#${el.id}` : [...el.classList].slice(0, 2).map((c) => `.${c}`).join(""));
  const path = (el) =>
    el.id || el.classList.length || !el.parentElement ? name(el) : `${name(el.parentElement)} > ${name(el)}`;

  /** Text nodes under `root` that paint, with their element. */
  function textNodes(root) {
    const out = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const el = node.parentElement;
      if (!node.textContent.trim() || el.closest("script, style, title, desc, noscript, template")) continue;
      if (style(el).visibility !== "visible" || opacity(el) <= 0.05) continue;
      out.push({ node, el, svg: el instanceof SVGElement });
    }
    return out;
  }

  /** Font size in stage px; SVG text is measured as rendered, since a viewBox scales it. */
  function fontPx({ el, svg }, scale) {
    const size = parseFloat(style(el).fontSize);
    if (!svg) return size;
    const m = el.getScreenCTM();
    return m ? (size * Math.hypot(m.a, m.b)) / scale : size;
  }

  /** Screen rects of one text node, trimmed to 1em high so tight leading is not read as a collision. */
  function rectsOf(item, scale) {
    const range = document.createRange();
    range.selectNodeContents(item.node);
    const rotated = item.svg && Math.abs(item.el.getScreenCTM()?.b ?? 0) > 0.01;
    const em = item.px * scale;
    const rects = item.svg ? [item.el.getBoundingClientRect()] : [...range.getClientRects()];
    return rects.filter((r) => r.width > 1 && r.height > 1).map((r) => {
      const h = rotated ? r.height : Math.min(r.height, em);
      const top = r.top + (r.height - h) / 2;
      return { left: r.left, right: r.right, top, bottom: top + h };
    });
  }

  const hits = (a, b, by) =>
    Math.min(a.right, b.right) - Math.max(a.left, b.left) > by && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > by;
  const quote = (item) => `"${item.node.textContent.trim().replace(/\s+/g, " ").slice(0, 40)}"`;

  function isLabel({ el }, px) {
    const s = style(el);
    if (el.closest(".slide-source")) return true;
    if (/mono|courier|consolas|menlo/i.test(s.fontFamily)) return true;
    const caps = s.textTransform === "uppercase" || !/\p{Ll}/u.test(el.textContent);
    return caps && parseFloat(s.letterSpacing) >= 0.04 * parseFloat(s.fontSize) - 0.01 && px > 0;
  }

  /** Everything measured on slide `index`, which must be on screen. */
  ck.measure = (index) => {
    const slide = ck.slides()[index];
    const frame = slide.getBoundingClientRect();
    const scale = frame.width / 1280;
    const found = new Map();
    const add = (rule, el, detail) => {
      const selector = typeof el === "string" ? el : path(el);
      found.set(`${rule} ${selector} ${detail}`, { rule, selector, detail });
    };
    const items = textNodes(slide);
    for (const item of items) {
      item.px = fontPx(item, scale);
      item.rects = rectsOf(item, scale);
    }

    for (const item of items) {
      for (const r of item.rects) {
        const out = Math.max(frame.left - r.left, r.right - frame.right, frame.top - r.top, r.bottom - frame.bottom) / scale;
        if (out > 1) {
          add("clipped", item.el, `${quote(item)} leaves the slide by ${out.toFixed(0)}px`);
          continue;
        }
        for (let a = item.el; a && a !== slide; a = a.parentElement) {
          const s = style(a);
          if (s.textOverflow === "ellipsis") break; // reported as truncated below
          const box = a.getBoundingClientRect();
          const x = s.overflowX !== "visible" ? Math.max(box.left - r.left, r.right - box.right) / scale : 0;
          const y = s.overflowY !== "visible" ? Math.max(box.top - r.top, r.bottom - box.bottom) / scale : 0;
          if (Math.max(x, y) > 1) {
            add("clipped", item.el, `${quote(item)} is cut off by ${path(a)}`);
            break;
          }
        }
      }
      if (item.px < 10.95) add("type-size", item.el, `${item.px.toFixed(1)}px ${quote(item)}`);
      else if (item.px < 11.95 && !isLabel(item, item.px)) {
        add("type-size", item.el, `${item.px.toFixed(1)}px is under 12px and not a label: ${quote(item)}`);
      }
    }

    for (const el of slide.querySelectorAll("*")) {
      const s = style(el);
      if (!shown(el)) continue;
      if (s.textOverflow === "ellipsis" && el.scrollWidth > el.clientWidth && !el.closest("[data-truncate-ok]")) {
        add("truncated", el, "text is cut with an ellipsis");
      }
      const scrolls = (mode, have, room) => (mode === "auto" || mode === "scroll") && have > room + 1;
      if (scrolls(s.overflowY, el.scrollHeight, el.clientHeight) || scrolls(s.overflowX, el.scrollWidth, el.clientWidth)) {
        add("inner-scroll", el, "scrolls inside the slide");
      }
    }

    items.forEach((a, i) => {
      for (const b of items.slice(i + 1)) {
        const sameSvgText = a.svg && b.svg && a.el.closest("text") === b.el.closest("text");
        if (!sameSvgText && a.rects.some((r) => b.rects.some((q) => hits(r, q, 2 * scale)))) {
          add("overlap", a.el, `${quote(a)} overlaps ${quote(b)}`);
        }
      }
    });
    for (const photo of [...slide.querySelectorAll("img, picture, video, image")].filter(shown)) {
      const box = photo.getBoundingClientRect();
      for (const item of items) {
        if (item.el.closest("[data-over-photo]")) continue;
        if (item.rects.some((r) => hits(r, box, 2 * scale))) add("over-photo", item.el, `${quote(item)} sits on ${path(photo)}`);
      }
    }

    // Text by block (or SVG <text>), so "<span>22.4%</span> CMGR" reads as one line.
    const blocks = new Map();
    // A <br> or a visible gap between elements is a space, or "$3.2M<br>Seed" would read as one word.
    const apart = (a, b) => a && b && (b.top >= a.bottom - 1 || b.left - a.right > 2 * scale);
    for (const item of items) {
      let block = item.svg ? item.el.closest("text") : item.el;
      while (!item.svg && block !== slide && style(block).display.startsWith("inline")) block = block.parentElement;
      const entry = blocks.get(block) ?? { selector: path(block), text: "", figures: "" };
      const gap = item.node.previousSibling?.nodeName === "BR" || apart(entry.last, item.rects[0]) ? " " : "";
      const text = gap + item.node.textContent.replace(/\s+/g, " ");
      entry.last = item.rects.at(-1);
      entry.text += text;
      entry.figures += item.el.closest("code, pre, kbd, [data-figure-exempt]") ? " " : text;
      blocks.set(block, entry);
    }

    let transition = 0;
    const s = style(slide);
    const list = (v) => v.split(",").map((x) => parseFloat(x) || 0);
    const durations = list(s.transitionDuration), delays = list(s.transitionDelay);
    s.transitionProperty.split(",").forEach((prop, i) => {
      if (prop.trim() !== "visibility") transition = Math.max(transition, durations[i % durations.length] + delays[i % delays.length]);
    });
    if (s.animationName !== "none") transition = Math.max(transition, list(s.animationDuration)[0] + list(s.animationDelay)[0]);
    if (transition > 0.3) add("motion", slide, `slide transition takes ${Math.round(transition * 1000)}ms`);

    for (const el of slide.querySelectorAll("[data-step]")) {
      if (!shown(el)) add("steps", el, "hidden when the slide is opened by its link");
    }
    return {
      found: [...found.values()],
      blocks: [...blocks.values()].map(({ selector, text, figures }) => ({ selector, text, figures })),
      hasSource: [...slide.querySelectorAll(".slide-source")].some((e) => e.textContent.trim()),
    };
  };

  /** Text under 11px in the deck's own chrome (bar, overlays), at 1:1. */
  ck.chromeType = () =>
    textNodes(document.body)
      .filter((item) => !item.el.closest(".slide") && parseFloat(style(item.el).fontSize) < 10.95)
      .map((item) => ({ selector: path(item.el), detail: `${parseFloat(style(item.el).fontSize)}px ${quote(item)} in the deck chrome` }));

  /** Painted text: all of it, or only what is outside slide copies (the notes and labels). */
  ck.visibleText = (withSlides) =>
    textNodes(document.body)
      .filter((item) => withSlides || !item.el.closest(".slide"))
      .map((item) => item.node.textContent.replace(/\s+/g, " "));

  /** Slide `index`'s heading without spaces; "" past the last slide. */
  ck.heading = (index) => {
    const slide = ck.slides()[index];
    return (slide?.querySelector("h1, h2") ?? slide)?.textContent.replace(/\s+/g, "") ?? "";
  };

  ck.dialogs = () => [...document.querySelectorAll(DIALOG)].filter(shown).length;

  /** True when something black, outside the slides, covers the box `frame`. */
  ck.blackedOut = (frame) => {
    for (let el = document.elementFromPoint(frame.x + frame.width / 2, frame.y + frame.height / 2); el; el = el.parentElement) {
      if (el.closest("section.slide")) return false;
      const [r, g, b, a = 1] = (style(el).backgroundColor.match(/[\d.]+/g) ?? []).map(Number);
      const box = el.getBoundingClientRect();
      if (a > 0.95 && Math.max(r, g, b) <= 10 && box.width >= frame.width - 1 && box.height >= frame.height - 1) return true;
    }
    return false;
  };

  /** What print media lays out. */
  ck.printState = () => {
    const own = ck.slides();
    const printed = [...document.querySelectorAll("section.slide")].filter(shown);
    const boxes = printed.map((s) => s.getBoundingClientRect());
    return {
      missing: own.map((s, i) => (printed.includes(s) && opacity(s) > 0.99 ? null : i + 1)).filter(Boolean),
      extra: printed.filter((s) => !own.includes(s)).length,
      stacked: boxes.filter((a, i) => boxes.slice(i + 1).some((b) => hits(a, b, 2))).length,
      steps: own.flatMap((s) => [...s.querySelectorAll("[data-step]")]).filter((el) => !shown(el)).length,
      chrome: [...document.querySelectorAll(`button, nav, ${DIALOG}, a[href^="#"]`)]
        .filter((el) => !el.closest("section.slide") && shown(el)).map(path),
    };
  };
}
