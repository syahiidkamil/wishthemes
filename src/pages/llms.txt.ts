import type { APIRoute } from "astro";
import { loadCatalog, type Catalog } from "../lib/catalog";
import { cardPath, cardSize } from "../lib/itemCard";
import { tipMarkdown, tipPath } from "../lib/tipMarkdown";
import { CLI_NAME, CLI_PUBLISHED, DESIGN_SKILL, GITHUB_URL, cli } from "../config/site";

// /llms.txt: the index for agents that can only fetch (llmstxt.org shape).
// One line per published item, each linking the item's card, never the design
// files themselves: the index stays small enough to read whole, and the card
// (src/lib/itemCard.ts) tells the agent what each file costs before it fetches
// one. Design: docs/design/agent-surface.md.

/**
 * The size this file must stay under; `npm run check` enforces it. When full
 * descriptions no longer fit, the index falls back to each item's first
 * sentence (the card keeps the full text), which roughly doubles the room.
 * Past that, the index splits into one file per kind.
 */
export const LLMS_TXT_MAX_BYTES = 30_000;
/** Switch to first sentences a little early, so the limit is never the surprise. */
const FULL_TEXT_BUDGET = LLMS_TXT_MAX_BYTES - 2_000;

const firstSentence = (text: string) => text.split(/(?<=\.)\s/)[0];

function render(base: string, catalog: Catalog, describe: (text: string) => string): string {
  const { themes, components, assets, counts } = catalog;
  const link = (title: string, kind: "theme" | "component" | "asset", slug: string) =>
    `[${title}](${base}${cardPath(kind, slug)})`;

  const themeLines = themes
    .map((t) => `- ${link(t.title, "theme", t.slug)} \`${t.category}\`: ${describe(t.description)}`)
    .join("\n");
  const componentLines = components
    .map((c) => `- ${link(c.title, "component", c.slug)} \`${c.group}\`: ${describe(c.description)}`)
    .join("\n");
  const assetLines = assets
    .map((a) => `- ${link(a.title, "asset", a.slug)} \`${a.kind}\`, ${a.format}: ${describe(a.description)}`)
    .join("\n");

  // No runnable command while the npm name is unclaimed: an agent acts on what
  // it reads here, and `npx <name>` would run whoever publishes it first.
  const cliLine = CLI_PUBLISHED
    ? `- Command line, when you can run commands: \`${cli.find("<what you need>")}\` ranks published and planned items, \`${cli.show("<slug>")}\` prints an item's card, \`${cli.show("<slug>", "design.md")}\` prints one of its text files, and \`${cli.add("<slug>")}\` writes its files into \`./${CLI_NAME}/<slug>/\`. \`${cli.init()}\` installs the skill below into a project. Every command takes \`--json\`.`
    : `- Command line: the \`${CLI_NAME}\` package is planned, not published. Do not run it yet: until this line shows the commands, a package of that name on npm is not from Wish Themes. Use the links in this file.`;

  return `# Wish Themes

> Free, MIT-licensed interface designs made to be read by AI coding agents and rebuilt in the project's own stack. A theme is a whole page or app as one self-contained index.html with a design.md spec. A component is one working index.html with a component.md spec. An asset is a recolorable SVG set, or a raster set (sprite sheets with a JSON frame map, isometric renders, animated GIFs).

## How to use this file

This is the index: one line for each of the ${counts.published} published items. It does not link the design files, because they are large (a theme's index.html runs from 55 KB to 250 KB).

1. Choose an item below by its title and description. If two or three fit, show the user their titles and let them choose.
2. Fetch its card, the link on its line. A card is 2 KB to 5 KB and lists every file of the item with its size, what it is for and the order to read them in.
3. Fetch only what the card tells you to, starting with the spec (design.md, component.md or usage.md).
4. If nothing fits, the item may be planned: [planned.md](${base}/planned.md) lists the ${counts.planned} planned items, one line each, and says how the user can wish for one. Never present a planned item as available.

## Tools

${cliLine}
- [Agent skill](${base}${DESIGN_SKILL.path}): ${DESIGN_SKILL.description}
- [Registry](${base}/registry.json) (JSON, version 1.4): the same catalog for programs, with absolute file URLs, file sizes in bytes and each item's card as \`markdown\`. It is several times the size of this file: query it with a command, do not read it whole. New minor versions only add fields.

## Themes (${themes.length})

Full pages and apps, slide decks and motion templates. The word in backticks is the category.

${themeLines || "None published yet."}

## Components (${components.length})

Single interface pieces, themed through CSS custom properties so they take on the host's tokens. The path in backticks is the group.

${componentLines || "None published yet."}

## Assets (${assets.length})

Illustration, background, sprite and icon sets. Backticks give the kind, then the format: SVG sets recolor from CSS, raster sets do not.

${assetLines || "None published yet."}

## About

- [Catalog for people](${base}/catalog): the same items with previews, search and filters
- [Docs](${base}/docs): how the bundles are built and how to use them with an agent
- [Wishlist](${base}/wishlist): designs people asked for; wishes are [GitHub issues](${GITHUB_URL}/issues)
- [License](${base}/license): MIT, free for commercial and personal use. Photographs in a theme carry their own licences, listed in its PHOTOS.md
- [Source](${GITHUB_URL})
${tipsSection(base, catalog, describe)}`;
}

/**
 * Design articles, last: they are reading, not items to build from. Each line
 * links the post's Markdown twin and ends with the twin's size, the same
 * renderer the twin route uses, so the stated cost is the file's.
 */
function tipsSection(base: string, catalog: Catalog, describe: (text: string) => string): string {
  const { tips, themes } = catalog;
  if (tips.length === 0) return "";
  const ctx = { base, themeTitles: new Map(themes.map((t) => [t.slug, t.title])) };
  const lines = tips
    .map((tip) => {
      const size = cardSize(Buffer.byteLength(tipMarkdown(tip, ctx)));
      return `- [${tip.title}](${base}${tipPath(tip.slug)}): ${describe(tip.description)} (${size})`;
    })
    .join("\n");
  return `
## Tips (${tips.length})

Short design articles that show a technique on the catalog's own themes, newest first. The size in brackets is what reading the post costs. Each post names the themes it uses, with links to their cards.

${lines}
`;
}

export const GET: APIRoute = async ({ site }) => {
  const base = site ? site.toString().replace(/\/$/, "") : "";
  const catalog = await loadCatalog();

  let body = render(base, catalog, (text) => text);
  if (Buffer.byteLength(body) > FULL_TEXT_BUDGET) body = render(base, catalog, firstSentence);

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
