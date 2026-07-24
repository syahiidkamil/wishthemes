import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import backlog from "../data/backlog.json";

// /llms.txt — the llmstxt.org convention: a concise, markdown-formatted map
// of the site for LLMs and coding agents. Pairs with /registry.json (full
// machine-readable theme data).
export const GET: APIRoute = async ({ site }) => {
  const base = site ? site.toString().replace(/\/$/, "") : "";

  const entries = await getCollection("themes");
  const themes = entries.sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime()
  );

  const counts = {
    theme: backlog.filter((i) => i.type === "theme").length,
    component: backlog.filter((i) => i.type === "component").length,
    asset: backlog.filter((i) => i.type === "asset").length,
  };
  const tier1 = backlog.filter((i) => i.tier === 1);

  const themeLines = themes
    .map(
      (t) =>
        `- [${t.data.title}](${base}/themes/${t.id}): ${t.data.description} Files: [ZIP bundle](${base}${t.data.files.bundle}), [index.html](${base}${t.data.files.html}), [components.html](${base}${t.data.files.components}), [design.md](${base}${t.data.files.design})`
    )
    .join("\n") || "No theme bundles are currently published.";

  const tier1Lines = tier1
    .map((i) => `- ${i.name} (\`${i.group}\`, ${i.type})`)
    .join("\n");

  const body = `# Wish Themes

> Free, open-source, human-curated design systems for AI coding agents. Every theme is a single-file HTML page paired with a design.md spec (tokens, layout, components, and the reasoning) so an agent can rebuild the design in any framework: React, Vue, Svelte, Laravel, anything. MIT licensed, donation-supported, never gated.

Wish Themes exists because LLMs hold design knowledge without design experience: they can build anything but can't tell good from generic. The catalog encodes human taste, information density, and vertical nuance in files an agent can read.

## Published themes

${themeLines}

## Machine access

- [Registry (JSON)](${base}/registry.json): published theme metadata and absolute file URLs
- CLI (coming soon): \`npx wish-themes search "<query>"\`, \`npx wish-themes add <slug>\`
- Agent skill (coming soon): \`npx wish-themes add design-skill\`

## Catalog (in development)

The planned catalog covers ${counts.theme} themes, ${counts.component} components, and ${counts.asset} SVG assets, prioritized in four tiers. Full machine-readable list: [backlog.json](${base}/backlog.json). Tier-1 (shipping first):

${tier1Lines}

## Wishlist

Anyone can wish a theme into existence: wishes are [GitHub issues](https://github.com/syahiidkamil/wishthemes/issues), votes are reactions, and future granted wishes will link to the shipped theme. Browse: [wishlist](${base}/wishlist).

## Project

- [Homepage](${base}/): browse and search the full catalog
- [Catalog](${base}/catalog): all use cases with search and filters
- [Docs](${base}/docs): tutorials, workflows, bundle reference, and release status
- [Hall of Fame](${base}/hall-of-fame): supporters who keep the project free
- [About](${base}/about): mission and model
- [License (MIT)](${base}/license): free for commercial and personal use
- [GitHub](https://github.com/syahiidkamil/wishthemes): source, wishes, and contributions
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
