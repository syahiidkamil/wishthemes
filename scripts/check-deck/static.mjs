// Static pass: what the files say, with no browser.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { bannedCss, blank, lineAt } from "./css.mjs";

const PAGES = ["index.html", "components.html"];
const DOCS = ["design.md", "index.md", "index.draft.md", "PHOTOS.md"];
const EMOJI = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu;
const COPY = /\b(unlock\w*|seamless\w*|supercharg\w*|elevat(?:e|es|ed|ing)|empower\w*|leverag\w*|revolution\w*|game[- ]chang\w*|cutting[- ]edge|next[- ]gen\w*|holistic\w*|synerg\w*|world[- ]class|end[- ]to[- ]end|data-driven insights)\b/gi;
const PLACEHOLDER = /\b(lorem|john doe|your logo|company name|acme|headline describing|insert (?:your|a|an|the|company|name|text|title|image|logo|headline|here))\b|\[insert\b/gi;
const HOSTS_OK = new Set(["fonts.googleapis.com", "fonts.gstatic.com", "www.w3.org"]);
const IMAGE = /\.(webp|png|jpe?g|gif|svg|avif)$/i;
const REFERENCE = /(?:\bsrc|\bposter|\bhref)\s*=\s*["']([^"']+)["']|url\(\s*["']?([^"')]+?)["']?\s*\)|["'`]([\w./-]+\.(?:webp|png|jpe?g|gif|svg|avif))["'`]/gi;

/** Character references for dashes and symbols, decoded so they cannot slip past. */
const decode = (text) =>
  text.replace(/&mdash;/g, "\u2014").replace(/&ndash;/g, "\u2013")
    .replace(/&#(x[0-9a-f]+|\d+);/gi, (all, n) => {
      const code = n[0] === "x" || n[0] === "X" ? parseInt(n.slice(1), 16) : Number(n);
      return code > 0x7f && code <= 0x10ffff ? String.fromCodePoint(code) : all;
    });

/** The page without comments and styles: markup, attribute text and script strings remain. */
function copyOf(html) {
  const text = blank(blank(html, /<!--[\s\S]*?-->/g), /<style[^>]*>[\s\S]*?<\/style>/gi);
  return decode(text.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, (s) =>
    blank(blank(s, /\/\*[\s\S]*?\*\//g), /(?<=^|\s)\/\/[^\n]*/gm)));
}

/** Findings from the files of one deck folder. */
export function staticPass(dir) {
  const found = [];
  const seen = new Set();
  const add = (rule, file, line, detail) => {
    const finding = { slide: "-", rule, level: "fail", selector: line ? `${file}:${line}` : file, detail };
    const key = `${rule} ${finding.selector} ${detail}`;
    if (!seen.has(key)) found.push(finding);
    seen.add(key);
  };
  const read = (file) => (existsSync(join(dir, file)) ? readFileSync(join(dir, file), "utf8") : null);
  const scan = (text, file, rule, pattern, detail) => {
    for (const m of text.matchAll(pattern)) add(rule, file, lineAt(text, m.index), detail(m));
  };

  for (const file of [...PAGES, ...DOCS]) {
    const raw = read(file);
    if (raw === null) {
      if (PAGES.includes(file)) add("contract", file, 0, "file is missing");
      continue;
    }
    scan(decode(raw), file, "dash", /\u2014/g, () => "em dash (U+2014)");
    if (!PAGES.includes(file)) continue;

    const copy = copyOf(raw);
    scan(copy, file, "dash", /\u2013/g, () => "en dash (U+2013): write ranges with \"to\"");
    scan(decode(raw), file, "emoji", EMOJI, (m) => `U+${m[0].codePointAt(0).toString(16).toUpperCase()} ${m[0]}`);
    scan(copy, file, "vague-copy", COPY, (m) => `"${m[0]}"`);
    scan(copy, file, "placeholder", PLACEHOLDER, (m) => `"${m[0]}"`);

    const host = (m) => {
      const name = m[1].toLowerCase();
      if (!name.endsWith(".example") && !HOSTS_OK.has(name)) add("domain", file, lineAt(copy, m.index), `${name} is not .example`);
    };
    for (const m of copy.matchAll(/(?:https?:)?\/\/((?:[a-z0-9-]+\.)+[a-z]{2,})/gi)) host(m);
    for (const m of copy.matchAll(/[a-z0-9._%+-]+@((?:[a-z0-9-]+\.)+[a-z]{2,})/gi)) host(m);
    const markup = blank(copy, /<script[^>]*>[\s\S]*?<\/script>/gi);
    const bare = /(?<![\w@./-])((?:[a-z0-9-]+\.)+(?:com|net|org|io|co|app|dev|ai|edu|gov|uk|de|nl|au|nz|jp|dk|ee|se|si|pt|es|be|at|ca|fr|it|ch))(?![\w-])/gi;
    for (const m of markup.matchAll(bare)) host(m);

    for (const m of blank(raw, /<!--[\s\S]*?-->/g).matchAll(REFERENCE)) {
      const ref = (m[1] ?? m[2] ?? m[3]).split(/[?#]/)[0];
      if (!IMAGE.test(ref) || /^(data:|https?:|\/\/)|\$\{/.test(ref)) continue;
      if (ref.startsWith("/") || !existsSync(join(dir, ref))) add("image", file, lineAt(raw, m.index), `${ref} is not in the folder`);
    }
  }

  const index = read("index.html");
  if (index !== null) for (const css of bannedCss(index)) add(css.rule, "index.html", css.line, css.detail);

  const thumb = join(dir, "thumbnail.png");
  if (!existsSync(thumb)) add("thumbnail", "thumbnail.png", 0, "file is missing");
  else {
    const png = readFileSync(thumb);
    const size = png.length > 24 ? `${png.readUInt32BE(16)} x ${png.readUInt32BE(20)}` : "unreadable";
    if (size !== "1440 x 900") add("thumbnail", "thumbnail.png", 0, `is ${size}, not 1440 x 900`);
  }
  return found;
}
