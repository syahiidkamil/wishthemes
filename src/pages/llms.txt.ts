import type { APIRoute } from "astro";
import { loadCatalog } from "../lib/catalog";
import {
  CLI_PUBLISHED,
  DESIGN_SKILL,
  GITHUB_URL,
  cli,
} from "../config/site";

// /llms.txt: the llmstxt.org convention, a concise markdown map of the site
// for LLMs and coding agents. Pairs with /registry.json (full machine-readable
// data for published themes, assets, and the agent skill).
export const GET: APIRoute = async ({ site }) => {
  const base = site ? site.toString().replace(/\/$/, "") : "";
  const { themes, assets, planned } = await loadCatalog();

  const themeLines =
    themes
      .map(
        (t) =>
          `- [${t.title}](${base}/themes/${t.slug}): ${t.description} Files: [index.html](${base}${t.files.html}), [design.md](${base}${t.files.design}), [components.html](${base}${t.files.components}), [ZIP bundle](${base}${t.files.bundle})`
      )
      .join("\n") || "No theme bundles are published yet.";

  const assetLines =
    assets
      .map(
        (a) =>
          `- [${a.title}](${base}/assets/${a.slug}) (${a.kind}, ${a.files.length} SVG): ${a.description} [ZIP bundle](${base}/asset-files/${a.slug}/bundle.zip)`
      )
      .join("\n") || "No SVG assets are published yet.";

  const plannedOf = (type: string) => planned.filter((i) => i.type === type).length;
  const tier1Lines = planned
    .filter((i) => i.tier === 1)
    .map((i) => `- ${i.name} (\`${i.group}\`, ${i.type})`)
    .join("\n");

  const cliLines = CLI_PUBLISHED
    ? `- CLI: \`${cli.search("<query>")}\`, \`${cli.add("<slug>")}\`, \`${cli.list()}\`, \`${cli.info("<slug>")}\`
- Install the agent skill: \`${cli.add(DESIGN_SKILL.slug)}\``
    : `- CLI (not on npm yet): \`${cli.search("<query>")}\`, \`${cli.add("<slug>")}\`, \`${cli.list()}\`, \`${cli.info("<slug>")}\`. Until it ships, fetch the registry directly.`;

  const body = `# Wish Themes

> Free, open-source, human-curated design for AI coding agents. Every theme is a single-file HTML page (index.html, the ground truth) with a design.md that documents its tokens, layout, components, and reasoning, so an agent can rebuild the design in any stack: React, Vue, Svelte, Laravel, anything. Assets are recolorable SVG sets. MIT licensed, donation-supported, never gated.

Wish Themes exists because LLMs hold design knowledge without design experience: they can build anything but can't tell good from generic. The catalog encodes human taste, information density, and vertical nuance in files an agent can read.

## Published themes

${themeLines}

## Published SVG assets

${assetLines}

## Machine access

- [Registry (JSON, v1.1)](${base}/registry.json): published themes, assets, and the agent skill, with absolute file URLs
- [Agent skill](${base}${DESIGN_SKILL.path}): ${DESIGN_SKILL.description}
${cliLines}

## Catalog (in development)

Still planned: ${plannedOf("theme")} themes, ${plannedOf("component")} components, and ${plannedOf("asset")} SVG assets, prioritized in four tiers. Published items are removed from this list. Full machine-readable list: [backlog.json](${base}/backlog.json). Tier 1 (shipping first):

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
