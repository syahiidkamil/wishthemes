/**
 * Which document builder search uses: the site's toSearchDocs when the
 * compiled module exports it, the CLI's mirror otherwise. In-process with a
 * fake module, because the real generated copy has one or the other.
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { normalizeBacklog, normalizeRegistry } from "../src/catalog.js";
import { createSearch } from "../src/generated/catalog-search.js";
import { docsSource, searchItems } from "../src/search.js";

const registry = {
  version: "1.1.0",
  themes: [{ slug: "inventory-warehouse-admin", title: "Inventory Admin", category: "admin", tags: ["warehouse"], description: "Stock tables.", files: {} }],
  assets: [{ slug: "empty-state-404", title: "Empty state: 404", kind: "empty-state", tags: [], description: "Lost page.", files: [] }],
  skills: [{ slug: "design-skill", title: "Design skill", description: "Teaches agents.", files: [] }],
};
const backlog = { items: [{ id: "T132", name: "CRM dashboard", group: "dashboards/business-ops", tier: 1, type: "theme", description: "Deals." }] };

function catalog() {
  const published = normalizeRegistry(registry, { registryUrl: "http://x/registry.json", base: "http://x/", warn: () => {} });
  return [...published, ...normalizeBacklog(backlog, published)];
}

test("uses the site module's toSearchDocs when it is exported", () => {
  const calls = [];
  const mod = {
    createSearch,
    toSearchDocs(input) {
      calls.push(input);
      // A word only this builder adds, so a hit proves its docs were indexed.
      return [
        ...input.themes.map((t) => ({ id: t.slug, name: t.title, group: "admin/operations", extra: "zebra" })),
        ...input.assets.map((a) => ({ id: a.slug, name: a.title, group: "assets/empty-states", extra: "" })),
        ...input.planned.map((p) => ({ id: p.id, name: p.name, group: p.group, extra: p.description })),
      ];
    },
  };
  assert.equal(docsSource(mod), "shared");
  const hits = searchItems(catalog(), "zebra", mod);
  assert.deepEqual(hits.map((h) => h.item.id), ["inventory-warehouse-admin"]);

  const input = calls[0];
  assert.deepEqual(input.themes.map((t) => t.slug), ["inventory-warehouse-admin"]);
  assert.deepEqual(input.assets.map((a) => a.slug), ["empty-state-404"]);
  assert.deepEqual(input.planned.map((p) => p.id), ["T132"]);
  assert.equal(input.themes[0].category, "admin", "receives registry-shaped records, not CLI items");
});

test("falls back to the mirror when toSearchDocs is absent", () => {
  const mod = { createSearch };
  assert.equal(docsSource(mod), "mirror");
  assert.deepEqual(searchItems(catalog(), "zebra", mod), []);
  assert.equal(searchItems(catalog(), "warehouse", mod)[0].item.id, "inventory-warehouse-admin");
});

const component = {
  slug: "pricing-table", title: "Pricing table", group: "components/content",
  tags: ["pricing"], description: "Plan columns.", files: [],
};

test("components reach a shared builder that reads them", () => {
  registry.components = [component];
  try {
    let received;
    const mod = {
      createSearch,
      toSearchDocs(input) {
        received = input;
        return (input.components ?? []).map((c) => ({ id: c.slug, name: c.title, group: c.group, extra: "quokka" }));
      },
    };
    assert.deepEqual(received?.components, undefined);
    assert.deepEqual(searchItems(catalog(), "quokka", mod).map((h) => h.item.id), ["pricing-table"]);
    assert.deepEqual(received.components.map((c) => c.slug), ["pricing-table"]);
  } finally {
    delete registry.components;
  }
});

test("components stay searchable with a shared builder that predates them", () => {
  registry.components = [component];
  try {
    // Today's site builder: themes, assets and planned only.
    const mod = {
      createSearch,
      toSearchDocs: ({ themes = [], assets = [], planned = [] }) => [
        ...themes.map((t) => ({ id: t.slug, name: t.title, group: t.group ?? "", extra: t.description })),
        ...assets.map((a) => ({ id: a.slug, name: a.title, group: a.group ?? "", extra: a.description })),
        ...planned.map((p) => ({ id: p.id, name: p.name, group: p.group, extra: p.description })),
      ],
    };
    assert.equal(searchItems(catalog(), "pricing table", mod)[0]?.item.id, "pricing-table");
  } finally {
    delete registry.components;
  }
});

test("skills are found on both paths", () => {
  for (const mod of [{ createSearch }, { createSearch, toSearchDocs: () => [] }]) {
    assert.equal(searchItems(catalog(), "design skill", mod)[0]?.item.id, "design-skill", docsSource(mod));
  }
});
