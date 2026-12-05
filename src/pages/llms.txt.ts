import type { APIRoute } from "astro";
import { isThemePhoto, loadCatalog, type CatalogTheme } from "../lib/catalog";
import { countByFormat } from "../lib/assetFormats";
import {
  CLI_NAME,
  CLI_PUBLISHED,
  DESIGN_SKILL,
  GITHUB_URL,
  cli,
} from "../config/site";

// /llms.txt: the llmstxt.org convention, a concise markdown map of the site
// for LLMs and coding agents. Pairs with /registry.json (full machine-readable
// data for published themes, components, assets, and the agent skill).
export const GET: APIRoute = async ({ site }) => {
  const base = site ? site.toString().replace(/\/$/, "") : "";
  const { themes, assets, components, planned } = await loadCatalog();

  // Photographs are separate files the page needs; say so, and where the
  // credits (and their non-MIT licences) are.
  const photoNote = (t: CatalogTheme) => {
    const photos = t.media.filter((m) => isThemePhoto(m.name)).length;
    const credits = t.media.find((m) => m.name === "PHOTOS.md");
    if (!photos) return "";
    const creditsText = credits ? `credits in [PHOTOS.md](${base}${credits.url})` : "credits missing";
    return `, ${photos} ${photos === 1 ? "photo" : "photos"}, ${creditsText}`;
  };
  const themeLines =
    themes
      .map(
        (t) =>
          `- [${t.title}](${base}/themes/${t.slug}): ${t.description} Files: [index.html](${base}${t.files.html}), [design.md](${base}${t.files.design}), [components.html](${base}${t.files.components}), [ZIP bundle](${base}${t.files.bundle})${photoNote(t)}`
      )
      .join("\n") || "No theme bundles are published yet.";

  // "3 SVG" for a vector set, "1 PNG, 1 JSON" for a sprite sheet and its frame map.
  const fileSummary = (files: string[]) =>
    countByFormat(files).map((c) => `${c.count} ${c.label}`).join(", ");
  const assetLines =
    assets
      .map(
        (a) =>
          `- [${a.title}](${base}/assets/${a.slug}) (${a.kind}, ${fileSummary(a.files)}): ${a.description} [ZIP bundle](${base}/asset-files/${a.slug}/bundle.zip)`
      )
      .join("\n") || "No assets are published yet.";

  const componentLines =
    components
      .map(
        (c) =>
          `- [${c.title}](${base}/components/${c.slug}) (\`${c.group}\`): ${c.description} Files: [index.html](${base}/component-files/${c.slug}/index.html), [component.md](${base}/component-files/${c.slug}/component.md), [ZIP bundle](${base}/component-files/${c.slug}/bundle.zip)`
      )
      .join("\n") || "No standalone components are published yet.";

  const plannedOf = (type: string) => planned.filter((i) => i.type === type).length;
  const tier1Lines = planned
    .filter((i) => i.tier === 1)
    .map((i) => `- ${i.name} (\`${i.group}\`, ${i.type})`)
    .join("\n");

  const cliLines = CLI_PUBLISHED
    ? `- CLI: \`${cli.search("<query>")}\`, \`${cli.add("<slug>")}\`, \`${cli.list()}\`, \`${cli.info("<slug>")}\`
- Install the agent skill: \`${cli.add(DESIGN_SKILL.slug)}\``
    : // No runnable command while the npm name is unclaimed: an agent acts on
      // what it reads here, and `npx <name>` would run whoever publishes it.
      `- CLI: the \`${CLI_NAME}\` package is planned, not published. Do not run it yet: until this line shows the commands, a package of that name on npm is not from Wish Themes. Use the links in this file, or the registry.`;

  const body = `# Wish Themes

> Free, open-source, human-curated design for AI coding agents. Every theme is one HTML page (index.html, the ground truth, with inline CSS and JS and no build step) with a design.md that documents its tokens, layout, components, and reasoning, so an agent can rebuild the design in any stack: React, Vue, Svelte, Laravel, anything. Themes that use photographs ship them alongside as WebP files, with a PHOTOS.md that lists the credit and licence of each. Components are single working HTML files with a component.md spec. Assets are recolorable SVG sets, or raster sets (PNG or WebP sprite sheets with a JSON frame map, isometric renders, animated GIFs) whose colours are fixed; each asset's \`format\` in the registry says which. MIT licensed, donation-supported, never gated.

Wish Themes exists because LLMs hold design knowledge without design experience: they can build anything but can't tell good from generic. The catalog encodes human taste, information density, and vertical nuance in files an agent can read.

## Published themes

${themeLines}

## Published components

Each is one working index.html (every state, themed through CSS custom properties so it adopts the host's tokens) plus a component.md with its anatomy, states, tokens, and accessibility notes.

${componentLines}

## Published assets

${assetLines}

## Machine access

- [Registry (JSON, v1.3)](${base}/registry.json): for programs. Published themes (with their photographs as \`files.media\`), components, assets (each with a \`format\`, and a \`format\` per file), and the agent skill, with absolute file URLs. Several times the size of this file: query it with a command, do not read it whole. New minor versions only add fields
- [Agent skill](${base}${DESIGN_SKILL.path}): ${DESIGN_SKILL.description}
${cliLines}

## Catalog (in development)

Still planned: ${plannedOf("theme")} themes, ${plannedOf("component")} components, and ${plannedOf("asset")} assets, prioritized in four tiers. Published items are removed from this list. Full machine-readable list: [backlog.json](${base}/backlog.json). Tier 1 (shipping first):

${tier1Lines}

## Wishlist

Anyone can wish a theme into existence: wishes are [GitHub issues](${GITHUB_URL}/issues), votes are reactions, and granted wishes link to the shipped theme. Browse: [wishlist](${base}/wishlist).

## Project

- [Homepage](${base}/): browse and search the full catalog
- [Catalog](${base}/catalog): all use cases with search and filters
- [Docs](${base}/docs): tutorials, workflows, bundle reference, and release status
- [Hall of Fame](${base}/hall-of-fame): supporters who keep the project free
- [About](${base}/about): mission and model
- [License (MIT)](${base}/license): free for commercial and personal use
- [GitHub](${GITHUB_URL}): source, wishes, and contributions
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
