import * as siteSearch from "./generated/catalog-search.js";

/**
 * Search over catalog items with the website's retrieval logic.
 *
 * Documents come from the site module's own `toSearchDocs` when the compiled
 * copy exports it, so both surfaces build identical documents by construction.
 * Older copies without it fall back to `mirrorDocs`, a hand-kept mirror of the
 * site's mapping. `docsSource()` says which path is live.
 *
 * The module is a parameter (defaulting to the generated copy) so tests can
 * exercise both paths.
 */

/** "shared" when the compiled site module exports toSearchDocs, else "mirror". */
export function docsSource(mod = siteSearch) {
  return typeof mod.toSearchDocs === "function" ? "shared" : "mirror";
}

/**
 * Ranks items for a query.
 *
 * Skills are not in the site's catalog. Indexing them with everything else
 * would shift idf and so every score, so the site's documents are ranked on
 * their own (identical to the website) and skill hits are merged in by score
 * afterwards. Stable sort keeps site items first on ties.
 *
 * @param {import("./catalog.js").Item[]} items
 * @param {string} query
 * @returns {{ item: import("./catalog.js").Item, score: number }[]}
 */
export function searchItems(items, query, mod = siteSearch) {
  const siteItems = items.filter((i) => i.kind !== "skill");
  const ranked = rank(siteItems, siteDocs(siteItems, mod), query, mod);
  if (siteItems.length === items.length) return ranked;
  const allDocs = [...siteDocs(siteItems, mod), ...mirrorDocs(items.filter((i) => i.kind === "skill"))];
  const skillHits = rank(items, allDocs, query, mod).filter((r) => r.item.kind === "skill");
  return [...ranked, ...skillHits].sort((a, b) => b.score - a.score);
}

function rank(items, docs, query, mod) {
  const byId = new Map(items.map((i) => [i.id, i]));
  return mod
    .createSearch(docs)(query)
    .map((r) => ({ item: byId.get(r.id), score: r.score }))
    .filter((r) => r.item); // a doc id the CLI does not know cannot be shown or added
}

/** Document order on both paths, as the site builds it: themes, assets, components, planned. */
const DOC_ORDER = { theme: 0, asset: 1, component: 2 };

/**
 * Site documents. With the shared builder, every published kind is passed in
 * (registry-shaped records). A site module that predates a kind (for example
 * one that does not read `components` yet) simply returns no docs for it;
 * those items get mirror docs appended, so they stay searchable until the
 * site's builder covers them.
 */
function siteDocs(items, mod) {
  if (docsSource(mod) === "shared") {
    const pick = (kind) => items.filter((i) => i.status === "published" && i.kind === kind).map((i) => i.raw);
    const docs = mod.toSearchDocs({
      themes: pick("theme"),
      components: pick("component"),
      assets: pick("asset"),
      planned: items.filter((i) => i.status === "planned").map((i) => i.raw),
    });
    const covered = new Set(docs.map((d) => d.id));
    const missing = items.filter((i) => !covered.has(i.id));
    return missing.length ? [...docs, ...mirrorDocs(missing)] : docs;
  }
  const order = (i) => (i.status === "planned" ? 9 : DOC_ORDER[i.kind] ?? 8);
  return mirrorDocs([...items].sort((a, b) => order(a) - order(b)));
}

/**
 * The fallback: documents built as the site's toSearchDocs builds them. BM25's
 * idf depends on the whole document set, so the same docs in means the same
 * ranking out. `published: true` lets a site module that boosts published
 * items score these the same way; older modules ignore the flag.
 *
 * @param {import("./catalog.js").Item[]} items
 */
export function mirrorDocs(items) {
  return items.map((i) => {
    if (i.status === "planned") {
      return { id: i.id, name: i.title, group: i.group, extra: i.description };
    }
    const tags = i.tags.join(" ");
    const facet = {
      theme: i.category,
      component: "component",
      // The site's toSearchDocs: a registry before 1.3 has no format, and was all SVG.
      asset: `${i.assetKind} ${i.assetFormat || "svg"}`,
      skill: "agent skill",
    }[i.kind];
    const extra = `${i.description} ${tags} ${facet ?? ""}`;
    return { id: i.id, name: i.title, group: i.group, extra, published: true };
  });
}
