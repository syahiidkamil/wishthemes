// Rewrites the theme gallery in README.md from the published themes, between the
// `<!-- themes:start -->` and `<!-- themes:end -->` markers. A theme is published
// once its index.md exists. Shelf order matches the site: `order` first, then title.
// Usage: node scripts/readme-gallery.mjs
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = "src/content/themes";
const SITE = "https://wishthemes.com";
const COLUMNS = 3;
const START = "<!-- themes:start -->";
const END = "<!-- themes:end -->";

/** Reads one scalar from YAML front matter; enough for title, category and order. */
const field = (source, name) => {
  const match = source.match(new RegExp(`^${name}:\\s*"?([^"\\n]+)"?\\s*$`, "m"));
  return match ? match[1].trim() : undefined;
};

const themes = readdirSync(ROOT)
  .filter((slug) => existsSync(join(ROOT, slug, "index.md")))
  .map((slug) => {
    const source = readFileSync(join(ROOT, slug, "index.md"), "utf8");
    const order = field(source, "order");
    return { slug, title: field(source, "title") ?? slug, order: order === undefined ? Infinity : Number(order) };
  })
  .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));

const cell = ({ slug, title }) => {
  const [brand, kind] = title.split(": ");
  const label = kind ? `<b>${brand}</b><br>${kind}` : `<b>${title}</b>`;
  return `<td width="33%" valign="top"><a href="${SITE}/themes/${slug}"><img src="${ROOT}/${slug}/thumbnail.png" alt="${title.replace(/"/g, "&quot;")}"></a><br>${label}</td>`;
};

const rows = [];
for (let i = 0; i < themes.length; i += COLUMNS) {
  rows.push(`<tr>\n${themes.slice(i, i + COLUMNS).map(cell).join("\n")}\n</tr>`);
}
const gallery = `${START}\n<table>\n${rows.join("\n")}\n</table>\n${END}`;

const readme = readFileSync("README.md", "utf8");
const from = readme.indexOf(START);
const to = readme.indexOf(END);
if (from === -1 || to === -1) {
  console.error("README.md has no theme gallery markers");
  process.exit(1);
}
writeFileSync("README.md", readme.slice(0, from) + gallery + readme.slice(to + END.length));
console.log(`gallery: ${themes.length} themes`);
