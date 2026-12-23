import {
  isThemePhoto,
  type CatalogAsset,
  type CatalogComponent,
  type CatalogTheme,
} from "./catalog";
import { formatOf } from "./assetFormats";
import { insideCardSection, rulesPointer } from "./themeInside";
import { CLI_NAME, CLI_PUBLISHED, cli } from "../config/site";

// The item card: one small markdown page per published item, served at
// /themes/<slug>.md, /components/<slug>.md and /assets/<slug>.md. It is the
// step between the index (/llms.txt, one line per item) and the files
// themselves, and it exists for one reason: an agent's context is the scarce
// resource, and a theme's index.html runs from 55 KB to 250 KB. The card says
// what each file is, what it costs to read whole, and what to read first, so
// the agent decides before it pays. `wishthemes show <slug>` prints this same
// text, so there is one renderer for both ways in.
// Design: docs/design/agent-surface.md.

export interface CardContext {
  /** Site origin without a trailing slash, e.g. https://wishthemes.com. */
  base: string;
}

/** File formats an agent reads as text, where a token estimate means something. */
const TEXT_FORMATS = new Set(["html", "md", "json", "svg", "txt", "css", "js"]);

/** "182 KB" in decimal units; under 1 KB reads as bytes. */
export function cardSize(bytes: number): string {
  if (bytes >= 1_000_000) return `${(bytes / 1_000_000).toFixed(1)} MB`;
  if (bytes >= 1000) return `${Math.round(bytes / 1000)} KB`;
  return `${bytes} B`;
}

/**
 * Rough reading cost of a text file. Four bytes per token is the usual rule of
 * thumb for English and markup; it is an estimate for deciding whether to read
 * a file whole, never a measurement.
 */
export function tokenEstimate(bytes: number): string {
  const tokens = bytes / 4;
  if (tokens < 1000) return "under 1k tokens";
  return `about ${Math.round(tokens / 1000)}k tokens`;
}

function sizeCell(name: string, bytes: number | undefined): string {
  if (bytes === undefined) return "";
  const size = cardSize(bytes);
  return TEXT_FORMATS.has(formatOf(name)) ? `${size}, ${tokenEstimate(bytes)}` : size;
}

const row = (name: string, url: string, bytes: number | undefined, what: string) =>
  `| [${name}](${url}) | ${sizeCell(name, bytes)} | ${what} |`;

const TABLE_HEAD = "| File | Size | What it is |\n|---|---|---|";

/** Past this many files of one format, an asset card lists them in one row. */
const MAX_ROWS_PER_FORMAT = 12;

/** How an agent gets the files: the CLI once it is on npm, plain fetches before. */
function getTheFiles(slug: string, specFile: string): string {
  if (CLI_PUBLISHED) {
    return `## Get the files

- \`${cli.add(slug)}\` writes them into \`./${CLI_NAME}/${slug}/\`, where you can search and read them in parts.
- \`${cli.show(slug, specFile)}\` prints ${specFile} and writes nothing, for when you only need the spec.
- Without a shell, fetch the links in the table.`;
  }
  return `## Get the files

Fetch the links in the table, or download bundle.zip and unpack it. With a shell, save the large files to disk (\`curl -sO <url>\`) and read the parts you need instead of fetching them into your context.`;
}

const footer = ({ base }: CardContext) =>
  `Index of every item: ${base}/llms.txt. Machine-readable catalog: ${base}/registry.json.`;

const meta = (lines: (string | false | undefined)[]) =>
  lines.filter(Boolean).map((l) => `- ${l}`).join("\n");

export function themeCard(t: CatalogTheme, ctx: CardContext): string {
  const { base } = ctx;
  const photos = t.media.filter((m) => isThemePhoto(m.name));
  const credits = t.media.find((m) => m.name === "PHOTOS.md");
  const otherMedia = t.media.filter((m) => !isThemePhoto(m.name) && m !== credits);
  const html = t.bytes["index.html"];

  const rows = [
    row(
      "design.md",
      base + t.files.design,
      t.bytes["design.md"],
      "The spec: tokens in YAML front matter, then layout, components and the reasoning. Read it first, whole."
    ),
    row(
      "index.html",
      base + t.files.html,
      html,
      `The design itself in one self-contained file (inline CSS and JS, no build step). Ground truth where it disagrees with design.md.${
        html && html > 60_000 ? " Too large to read whole: save it and read the `:root` tokens, then one section at a time." : ""
      }`
    ),
    row(
      "components.html",
      base + t.files.components,
      t.bytes["components.html"],
      "The same design's components, standalone. Read it when you build one of them."
    ),
    row("thumbnail.png", base + t.thumbnail, t.bytes["thumbnail.png"], "Screenshot of the first viewport, 1440 x 900."),
    ...otherMedia.map((m) => row(m.name, base + m.url, m.bytes, "Used by index.html; keep it in the same folder.")),
    `| [bundle.zip](${base}${t.files.bundle}) | | Every file of the theme in one archive. |`,
  ];

  const photoBytes = photos.reduce((sum, p) => sum + p.bytes, 0);
  const photoSection = photos.length
    ? `## Photographs

${photos.length} ${photos.length === 1 ? "photograph" : "photographs"}, ${cardSize(photoBytes)} in all. index.html loads them by relative path, so they sit in the same folder. They are not covered by the MIT licence: ${
        credits
          ? `[PHOTOS.md](${base}${credits.url}) (${cardSize(credits.bytes)}) lists the credit and licence of each. Keep it with them`
          : "their credits file is missing, so do not redistribute them"
      }, or replace them with the user's own images.

${
        credits && photos.length > MAX_ROWS_PER_FORMAT
          ? `Too many to list here: PHOTOS.md names each one. Each is at \`${base}/theme-files/${t.slug}/<name>\`, and bundle.zip holds them all.`
          : photos.map((p) => `- [${p.name}](${base}${p.url}) ${cardSize(p.bytes)}`).join("\n")
      }

`
    : "";

  return `# ${t.title}

> ${t.description}

${meta([
  `Kind: theme, category \`${t.category}\`, group \`${t.group}\``,
  `Slug: \`${t.slug}\``,
  t.tags.length > 0 && `Tags: ${t.tags.join(", ")}`,
  `Page for people: ${base}/themes/${t.slug}`,
  t.links.preview && `Live preview: ${base}${t.links.preview}`,
  `Licence: MIT${photos.length ? " for the design and code; the photographs carry their own licences (below)" : ""}`,
])}

${insideCardSection(t.inside, t.suits)}## Files

In reading order. The size is what the file costs to read whole.

${TABLE_HEAD}
${rows.join("\n")}

${photoSection}${getTheFiles(t.slug, "design.md")}

## Use it

1. Read design.md, then the parts of index.html you need. Take real values, layout and states from the page.${rulesPointer(t.designRules)}
2. Rebuild it in the project's own stack. Port the tokens into its theme system, keep the hierarchy, density and component anatomy, and replace the sample content with the user's. Paste the HTML as it is only when the user wants a static page.
3. Check the result from 360px to 1440px wide, with keyboard focus visible and reduced motion respected, as the original is.

${footer(ctx)}
`;
}

export function componentCard(c: CatalogComponent, ctx: CardContext): string {
  const { base } = ctx;
  const url = (name: string) => `${base}/component-files/${c.slug}/${name}`;
  const WHAT: Record<string, string> = {
    "component.md": "The spec: anatomy, states, the CSS custom properties it reads, accessibility and keyboard behaviour. Read it first.",
    "index.html": "The component working in every state, in one file, themed only through CSS custom properties.",
  };
  const ordered = ["component.md", "index.html", ...c.files.filter((f) => !(f in WHAT))];
  const rows = [
    ...ordered.map((name) => row(name, url(name), c.bytes[name], WHAT[name] ?? "Extra file used by the component.")),
    `| [bundle.zip](${url("bundle.zip")}) | | Every file of the component in one archive. |`,
  ];

  return `# ${c.title}

> ${c.description}

${meta([
  `Kind: component, group \`${c.group}\``,
  `Slug: \`${c.slug}\``,
  c.tags.length > 0 && `Tags: ${c.tags.join(", ")}`,
  `Page for people: ${base}/components/${c.slug}`,
  `Live component: ${base}${c.preview}`,
  "Licence: MIT",
])}

## Files

In reading order. The size is what the file costs to read whole.

${TABLE_HEAD}
${rows.join("\n")}

${getTheFiles(c.slug, "component.md")}

## Use it

1. Read component.md, then index.html: every state is in it (default, hover, focus, disabled, empty, error and loading where they apply).
2. Rebuild it as a component in the project's stack. Map its custom properties to the project's existing tokens so it matches the rest of the interface.
3. Keep the ARIA roles, focus order and keyboard handling. They are part of the design.

${footer(ctx)}
`;
}

export function assetCard(a: CatalogAsset, ctx: CardContext): string {
  const { base } = ctx;
  const url = (name: string) => `${base}/asset-files/${a.slug}/${name}`;
  const isSvg = a.format === "svg";
  const WHAT: Record<string, string> = {
    svg: "Vector art. Colours come from CSS custom properties with fallbacks, so it recolors when inlined.",
    png: "Raster image; colours are fixed in the pixels.",
    webp: "Raster image; colours are fixed in the pixels.",
    gif: "Animated loop; colours are fixed in the pixels.",
    webm: "The same loop as video, smaller than the GIF.",
    json: "Frame map in the shape Aseprite and TexturePacker export. Load it with the engine's loader.",
  };
  // A set can hold twenty files of one format: say what the format is once.
  const described = new Set<string>();
  const whatOnce = (name: string) => {
    const format = formatOf(name);
    if (described.has(format)) return `As the first .${format} file above.`;
    described.add(format);
    return WHAT[format] ?? "Part of the set.";
  };
  // An icon set holds dozens of files of one format: a row each would push the
  // card past its size budget, so such a format gets one row naming every file.
  const byFormat = new Map<string, string[]>();
  for (const name of a.files) byFormat.set(formatOf(name), [...(byFormat.get(formatOf(name)) ?? []), name]);
  const listed = new Set<string>();
  const fileRows = a.files.flatMap((name) => {
    const format = formatOf(name);
    const group = byFormat.get(format) ?? [name];
    if (group.length <= MAX_ROWS_PER_FORMAT) return [row(name, url(name), a.bytes[name], whatOnce(name))];
    if (listed.has(format)) return [];
    listed.add(format);
    const sizes = group.map((n) => a.bytes[n] ?? 0);
    const total = sizes.reduce((sum, b) => sum + b, 0);
    const size = `${cardSize(total)} in all; the largest ${sizeCell(name, Math.max(...sizes))}`;
    return [`| ${group.length} .${format} files, each at \`${url(`<name>.${format}`)}\` | ${size} | ${whatOnce(name)} Names: ${group.map((n) => n.slice(0, -format.length - 1)).join(", ")}. |`];
  });
  const rows = [
    ...(a.hasUsage
      ? [row("usage.md", url("usage.md"), a.bytes["usage.md"], "How to embed it, the custom properties or frames it has, and the sizes it was made for. Read it first.")]
      : []),
    ...fileRows,
    `| [bundle.zip](${url("bundle.zip")}) | | Every file of the set in one archive. |`,
  ];
  // A set with a raster preview can still be vector art (an icon set previewed as a PNG).
  const use = isSvg || byFormat.has("svg")
    ? `1. Read usage.md for the custom properties the art reads and the sizes it was drawn for.
2. Inline the SVG where it should recolor (CSS variables only reach inline SVG; an \`<img>\` shows the fallback colours) and set the variables to the project's palette.
3. Keep the SVG's \`<title>\` when the art carries meaning; add \`aria-hidden="true"\` when it is decoration.`
    : `1. Read usage.md for the sizes, the frames and how to load them.
2. Use the art as drawn: a raster asset cannot be recolored. Scale pixel art by whole numbers with \`image-rendering: pixelated\`.
3. Load a sprite sheet's JSON frame map with the engine's Aseprite or TexturePacker loader instead of hard-coding frame positions.`;

  return `# ${a.title}

> ${a.description}

${meta([
  `Kind: asset, \`${a.kind}\`, format \`${a.format}\`, group \`${a.group}\``,
  `Slug: \`${a.slug}\``,
  a.tags.length > 0 && `Tags: ${a.tags.join(", ")}`,
  `Page for people: ${base}/assets/${a.slug}`,
  "Licence: MIT",
])}

## Files

${TABLE_HEAD}
${rows.join("\n")}

${getTheFiles(a.slug, "usage.md")}

## Use it

${use}

${footer(ctx)}
`;
}

/** Site-relative URL of an item's card. */
export const cardPath = (kind: "theme" | "component" | "asset", slug: string) =>
  `/${kind}s/${slug}.md`;

export const markdownResponse = (body: string) =>
  new Response(body, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
