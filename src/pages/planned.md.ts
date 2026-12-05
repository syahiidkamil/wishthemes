import type { APIRoute } from "astro";
import { loadCatalog, type PlannedItem } from "../lib/catalog";
import { markdownResponse } from "../lib/itemCard";
import { GITHUB_URL, WISH_URL } from "../config/site";

// /planned.md: every planned item on one line, for an agent that found
// nothing published that fits. /backlog.json holds the same items with their
// descriptions and is several times larger; this is the copy made to be read.
export const GET: APIRoute = async ({ site }) => {
  const base = site ? site.toString().replace(/\/$/, "") : "";
  const { planned } = await loadCatalog();

  const byGroup = new Map<string, PlannedItem[]>();
  for (const item of planned) byGroup.set(item.group, [...(byGroup.get(item.group) ?? []), item]);
  const sections = [...byGroup.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(
      ([group, items]) =>
        `## ${group}\n\n${items.map((i) => `- ${i.id} ${i.name} (${i.type}, tier ${i.tier})`).join("\n")}`
    )
    .join("\n\n");

  return markdownResponse(`# Wish Themes: planned items

> ${planned.length} designs that are planned and not built yet. Nothing here can be downloaded. Published items are in ${base}/llms.txt.

If the user needs one of these, say that it is planned, and offer the closest published item if there is one. They can ask for it to be built sooner by opening a wish and naming the id (for example T012): ${WISH_URL}. Open wishes and their votes are at ${GITHUB_URL}/issues. Tier 1 ships first, tier 4 last. Each item's description is in ${base}/backlog.json.

${sections}
`);
};
