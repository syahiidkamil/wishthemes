import { cardPath, cardSize, markdownResponse, tokenEstimate } from "./itemCard";
import { tipDay, type CatalogTip } from "./tips";

// A post's Markdown twin, served at /tips/<slug>.md for agents and linked from
// /llms.txt with its size. One renderer for both, so the size /llms.txt states
// is the size of the file it links. Same rule as the item cards
// (docs/design/agent-surface.md): say what a file costs before it is read.

export interface TipContext {
  /** Site origin without a trailing slash, e.g. https://wishthemes.com. */
  base: string;
  /** Title of every published theme, by slug, for the "Themes in this post" line. */
  themeTitles: Map<string, string>;
}

/** Site-relative URL of a post's twin. */
export const tipPath = (slug: string) => `/tips/${slug}.md`;

const FENCE = /^ {0,3}(```|~~~)/;

/**
 * A link target as an absolute URL: site paths (`/themes/x`) gain the origin,
 * file names (`cover.png`, `./chart.svg`) point at /tip-files/<slug>/, and
 * full URLs and in-page anchors stay as written.
 */
function absolute(url: string, slug: string, base: string): string {
  if (/^[a-z][a-z0-9+.-]*:/i.test(url) || url.startsWith("#") || url.startsWith("//")) return url;
  if (url.startsWith("/")) return base + url;
  return `${base}/tip-files/${slug}/${url.replace(/^\.\//, "")}`;
}

/** The body with every link and image target absolute; fenced code is left alone. */
export function absolutizeBody(body: string, slug: string, base: string): string {
  let inFence = false;
  return body
    .split("\n")
    .map((line) => {
      if (FENCE.test(line)) {
        inFence = !inFence;
        return line;
      }
      if (inFence) return line;
      return line
        .replace(/(\]\(\s*<?)([^)\s>]+)/g, (_, open, url) => open + absolute(url, slug, base))
        .replace(/^(\s{0,3}\[[^\]]+\]:\s*<?)(\S+?)(>?(?:\s|$))/, (_, open, url, close) => open + absolute(url, slug, base) + close);
    })
    .join("\n");
}

function render(tip: CatalogTip, ctx: TipContext, size: string): string {
  const { base, themeTitles } = ctx;
  const themes = tip.themes.map(
    (slug) => `[${themeTitles.get(slug) ?? slug}](${base}${cardPath("theme", slug)})`
  );
  const sources = tip.sources.length
    ? `\n\n## Sources\n\n${tip.sources.map((s) => `- [${s.title}](${s.url})`).join("\n")}`
    : "";
  const header = [
    `Date: ${tipDay(tip.date)}`,
    `URL: ${base}/tips/${tip.slug}`,
    `Size: ${size}, ${tip.minutes} min read for a person`,
    `Tags: ${tip.tags.join(", ")}`,
    themes.length && `Themes in this post (each link is the theme's card, 2 to 5 KB): ${themes.join(", ")}`,
  ]
    .filter(Boolean)
    .map((line) => `- ${line}`)
    .join("\n");

  return `# ${tip.title}

> ${tip.description}

${header}

---

${absolutizeBody(tip.body.trim(), tip.slug, base)}${sources}

---

A design tip from Wish Themes. Index of every item and tip: ${base}/llms.txt.
`;
}

/**
 * The twin's text. Its header states its own size, so it renders until the
 * stated size matches the result (two passes, three when a digit rolls over).
 */
export function tipMarkdown(tip: CatalogTip, ctx: TipContext): string {
  let size = "";
  let text = render(tip, ctx, size);
  for (let i = 0; i < 4; i++) {
    const bytes = Buffer.byteLength(text);
    const next = `${cardSize(bytes)}, ${tokenEstimate(bytes)}`;
    if (next === size) break;
    size = next;
    text = render(tip, ctx, size);
  }
  return text;
}

export const tipMarkdownResponse = (tip: CatalogTip, ctx: TipContext) =>
  markdownResponse(tipMarkdown(tip, ctx));
