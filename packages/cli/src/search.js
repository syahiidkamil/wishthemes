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

/** Site documents in the site's order: themes, assets, planned. */
function siteDocs(items, mod) {
  const pick = (pred) => items.filter(pred).map((i) => i.raw);
  if (docsSource(mod) === "shared") {
    return mod.toSearchDocs({
      themes: pick((i) => i.status === "published" && i.kind === "theme"),
      assets: pick((i) => i.status === "published" && i.kind === "asset"),
      planned: pick((i) => i.status === "planned"),
    });
  }
  const order = (i) => (i.status === "planned" ? 2 : i.kind === "asset" ? 1 : 0);
  return mirrorDocs([...items].sort((a, b) => order(a) - order(b)));
}

/**
 * The fallback: documents built as src/components/Catalog.astro builds its
 * `searchData`. BM25's idf depends on the whole document set, so the same
 * docs in means the same ranking out.
 *
 * @param {import("./catalog.js").Item[]} items
 */
export function mirrorDocs(items) {
  return items.map((i) => {
    if (i.status === "planned") {
      return { id: i.id, name: i.title, group: i.group, extra: i.description };
    }
    const tags = i.tags.join(" ");
    const extra =
      i.kind === "theme"
        ? `${i.description} ${tags} ${i.category}`
        : i.kind === "asset"
          ? `${i.description} ${tags} ${i.assetKind} svg`
          : `${i.description} ${tags} agent skill`;
    return { id: i.id, name: i.title, group: i.group, extra };
  });
}
