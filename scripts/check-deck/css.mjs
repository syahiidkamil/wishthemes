// Banned CSS for slide decks (no browser): a small declaration parser and the
// checks for blur, glow, purple-blue, neo-brutalist chrome, glass, entrance
// choreography and gimmicks. var() is followed, so a token cannot hide a value.

const NAMED = {
  black: "#000", white: "#fff", red: "#f00", blue: "#00f", green: "#008000", purple: "#800080",
  violet: "#ee82ee", indigo: "#4b0082", orange: "#ffa500", yellow: "#ff0", pink: "#ffc0cb",
  cyan: "#0ff", magenta: "#f0f", fuchsia: "#f0f", teal: "#008080", lime: "#0f0", gold: "#ffd700",
};
const COLOUR = new RegExp(
  `#[0-9a-f]{3,8}\\b|(?:rgb|hsl)a?\\([^()]*\\)|(?<![-\\w])(?:${Object.keys(NAMED).join("|")}|currentcolor)(?![-\\w])`,
  "gi",
);
const PURPLE = /#(?:6366f1|8b5cf6|7c3aed|a855f7|4f46e5)\b/gi;

export const lineAt = (text, index) => text.slice(0, index).split("\n").length;
/** Replaces a match with spaces, so line numbers after it do not move. */
export const blank = (text, pattern) => text.replace(pattern, (m) => m.replace(/[^\n]/g, " "));

/** `prop: value` pairs of every <style> block and style="" attribute, with selector and line. */
export function declarations(html) {
  const source = blank(blank(html, /<!--[\s\S]*?-->/g), /\/\*[\s\S]*?\*\//g);
  const out = [];
  for (const m of source.matchAll(/(<style[^>]*>)([\s\S]*?)<\/style>/gi)) {
    parse(source, m.index + m[1].length, m[2], [], out);
  }
  for (const m of blank(source, /<style[^>]*>[\s\S]*?<\/style>/gi).matchAll(/\sstyle="([^"]*)"/gi)) {
    parse(source, m.index + m[0].indexOf('"') + 1, m[1], ["[style]"], out);
  }
  return out;
}

function parse(source, base, css, stack, out) {
  let buffer = "", start = 0, parens = 0, quote = "";
  const emit = () => {
    const m = buffer.match(/^\s*([-\w]+)\s*:\s*([\s\S]*)$/);
    if (m && stack.length) {
      out.push({ prop: m[1].toLowerCase(), value: m[2].trim(), selector: stack.join(" "), line: lineAt(source, base + start) });
    }
    buffer = "";
  };
  for (let i = 0; i < css.length; i++) {
    const c = css[i];
    if (quote) {
      if (c === quote) quote = "";
    } else if (c === '"' || c === "'") quote = c;
    else if (c === "(") parens++;
    else if (c === ")") parens--;
    else if (!parens && c === "{") {
      stack.push(buffer.trim().replace(/\s+/g, " "));
      buffer = "";
      continue;
    } else if (!parens && (c === ";" || c === "}")) {
      emit();
      if (c === "}") stack.pop();
      continue;
    }
    if (!buffer.trim()) start = i;
    buffer += c;
  }
  emit();
}

function resolveVars(value, props, depth = 0) {
  if (depth > 5 || !value.includes("var(")) return value;
  const next = value.replace(/var\(\s*(--[\w-]+)\s*(?:,\s*((?:[^()]|\([^()]*\))*))?\)/g, (all, name, fallback) =>
    props.get(name) ?? fallback ?? all);
  return next === value ? value : resolveVars(next, props, depth + 1);
}

function parseColour(raw) {
  let s = raw.toLowerCase();
  s = NAMED[s] ?? s;
  if (s.startsWith("#")) {
    let h = s.slice(1);
    if (h.length < 5) h = [...h].map((c) => c + c).join("");
    const [r, g, b, a = 255] = h.match(/../g).map((x) => parseInt(x, 16));
    return { r, g, b, a: a / 255 };
  }
  const parts = s.slice(s.indexOf("(") + 1, -1).split(/[\s,/]+/).filter(Boolean);
  const num = (x, scale) => (x.endsWith("%") ? (parseFloat(x) / 100) * scale : parseFloat(x));
  const a = parts[3] === undefined ? 1 : num(parts[3], 1);
  if (s.startsWith("rgb")) return { r: num(parts[0], 255), g: num(parts[1], 255), b: num(parts[2], 255), a };
  const h = parseFloat(parts[0]), sat = parseFloat(parts[1]) / 100, l = parseFloat(parts[2]) / 100;
  const f = (n) => {
    const k = (n + h / 30) % 12;
    return 255 * (l - sat * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1)));
  };
  return { r: f(0), g: f(8), b: f(4), a };
}

const coloursIn = (value) =>
  (value.match(COLOUR) ?? []).filter((c) => !/^currentcolor$/i.test(c)).map(parseColour).filter((c) => !Number.isNaN(c.r));
const chromatic = (c) => c.a > 0.05 && Math.max(c.r, c.g, c.b) - Math.min(c.r, c.g, c.b) > 30;

function hue({ r, g, b }) {
  const max = Math.max(r, g, b), d = max - Math.min(r, g, b);
  const h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return (h * 60 + 360) % 360;
}

function luminance({ r, g, b }) {
  const lin = (v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

/** Splits on commas that are not inside parentheses. */
function layers(value) {
  const out = [""];
  let depth = 0;
  for (const c of value) {
    if (c === "(") depth++;
    if (c === ")") depth--;
    if (c === "," && !depth) out.push("");
    else out[out.length - 1] += c;
  }
  return out;
}

/** A shadow layer's lengths in px: [x, y, blur, spread]. */
const lengths = (layer) =>
  layer.replace(COLOUR, " ").split(/\s+/).filter((t) => /^-?(\d*\.)?\d+(px|r?em)?$/.test(t))
    .map((t) => parseFloat(t) * (t.endsWith("em") ? 16 : 1));

function hueSpread(gradient) {
  const hues = coloursIn(gradient).filter(chromatic).map(hue);
  let spread = 0;
  for (const a of hues) for (const b of hues) spread = Math.max(spread, Math.min(Math.abs(a - b), 360 - Math.abs(a - b)));
  return spread;
}

/** Delay in seconds of one `animation` or `transition` layer: its second time value. */
const delayOf = (layer) => parseFloat((layer.replace(/\([^()]*\)/g, " ").match(/(?<![\w.-])-?(\d*\.)?\d+m?s\b/g) ?? [])[1] ?? "0");

const CHECKS = [
  ["blur", (p, v) => (p === "filter" && /\bblur\(\s*(?!0)/.test(v)) && "filter: blur()"],
  ["blur", (p, v) => p.startsWith("background") && (v.match(/radial-gradient\(/g)?.length ?? 0) > 1 && "stacked radial gradients"],
  ["glow", (p, v) => /^(box-shadow|text-shadow|filter)$/.test(p) && layers(v).some((l) => {
    const layer = p === "filter" ? (l.match(/drop-shadow\((.*)\)/)?.[1] ?? "") : l;
    return (lengths(layer)[2] ?? 0) >= 12 && coloursIn(layer).some(chromatic);
  }) && `chromatic ${p} of 12px blur or more`],
  ["purple-blue", (p, v) => (v.match(/(?:linear|radial|conic)-gradient\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\)/g) ?? [])
    .some((g) => hueSpread(g) > 40) && "gradient stops more than 40 degrees apart in hue"],
  ["brutalist", (p, v) => {
    if (!/^border(-(top|right|bottom|left|block|inline)(-(start|end))?)?$/.test(p) || !/\bsolid\b/.test(v)) return false;
    if (!((lengths(v)[0] ?? 0) >= 3)) return false;
    const [colour] = coloursIn(v);
    return (!colour || (colour.a > 0.5 && luminance(colour) < 0.05)) && `solid ink border: ${v}`;
  }],
  ["brutalist", (p, v) => p === "box-shadow" && layers(v).some((l) => {
    const [x = 0, y = 0, blur = 0] = lengths(l);
    return !/\binset\b/.test(l) && blur === 0 && (Math.abs(x) >= 4 || Math.abs(y) >= 4) && coloursIn(l).every((c) => c.a > 0);
  }) && "hard offset shadow"],
  ["glass", (p, v) => /^(-webkit-)?backdrop-filter$/.test(p) && v !== "none" && "backdrop-filter"],
  ["motion", (p, v) => /^(animation|transition)-delay$/.test(p) && v.split(",").some((t) => parseFloat(t) !== 0) && `${p}: ${v}`],
  // `visibility 0s linear 220ms` only holds the outgoing slide until it has faded: not choreography.
  ["motion", (p, v) => /^(animation|transition)$/.test(p) &&
    layers(v).some((l) => delayOf(l) !== 0 && !/^\s*visibility\b/.test(l)) && `delayed ${p}: ${v}`],
  ["motion", (p, v, selector) => /^animation(-iteration-count)?$/.test(p) && /\binfinite\b/.test(v) &&
    !/live/i.test(selector) && "looping animation that is not a live indicator"],
  ["gimmick", (p, v) => p === "cursor" && v.startsWith("none") && "cursor: none"],
  ["gimmick", (p, v) => (p === "perspective" || /perspective\(|rotateX/i.test(v)) && `3D: ${p}: ${v}`],
];

/** Banned CSS found in one document: [{rule, line, detail}]. */
export function bannedCss(html) {
  const found = [];
  const decls = declarations(html);
  const props = new Map(decls.filter((d) => d.prop.startsWith("--")).map((d) => [d.prop, d.value]));
  for (const d of decls) {
    if (d.prop.startsWith("--")) continue;
    const value = resolveVars(d.value.replace(/\s*!important/, ""), props);
    for (const [rule, test] of CHECKS) {
      const detail = test(d.prop, value, d.selector);
      if (detail) found.push({ rule, line: d.line, detail: `${detail} (${d.selector.slice(0, 60)})` });
    }
  }
  const source = blank(html, /<!--[\s\S]*?-->/g);
  const scan = (rule, pattern, detail) => {
    for (const m of source.matchAll(pattern)) found.push({ rule, line: lineAt(source, m.index), detail: detail(m) });
  };
  scan("purple-blue", PURPLE, (m) => `banned colour ${m[0]}`);
  scan("motion", /\.style\.(transitionDelay|animationDelay)\s*=/g, (m) => `script sets ${m[1]}`);
  scan("gimmick", /\.style\.cursor\s*=\s*['"]none/g, () => "cursor: none");
  scan("gimmick", /<canvas\b(?![^>]*chart)[^>]*>/gi, () => "canvas that is not marked as a chart");
  scan("gimmick", /(?:class|id)\s*=\s*"[^"]*(particle|scan-?line)[^"]*"|^\s*[.#][\w-]*(particle|scan-?line)[\w-]*/gim,
    (m) => `${m[1] ?? m[2]} effect`);
  return found;
}
