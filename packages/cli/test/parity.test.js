/**
 * Search parity with the website. These tests skip when the package runs
 * outside the repo (from the npm tarball), where the site source is absent.
 */
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import * as nodeModule from "node:module";
import { test } from "node:test";
import { CATEGORY_GROUP, KIND_GROUP } from "../src/catalog.js";

const SITE_SEARCH = new URL("../../../src/scripts/catalog-search.ts", import.meta.url);
const SITE_CATALOG = new URL("../../../src/lib/catalog.ts", import.meta.url);
const GENERATED = new URL("../src/generated/catalog-search.js", import.meta.url);

test("generated catalog-search.js matches the site's catalog-search.ts", {
  skip: !existsSync(SITE_SEARCH)
    ? "site source not present"
    : typeof nodeModule.stripTypeScriptTypes !== "function" && "needs Node >= 22.13 to strip types",
}, async () => {
  const { renderGenerated } = await import("../scripts/build-search.mjs");
  assert.equal(
    readFileSync(GENERATED, "utf8"),
    await renderGenerated(),
    "stale copy: run `npm run build:search` in packages/cli"
  );
});

/**
 * Reads `const NAME: ... = { ... };` from whichever site file defines it, as
 * a plain object. The maps may live in src/lib/catalog.ts or move into the
 * shared search module.
 */
function siteMap(sources, name) {
  for (const source of sources) {
    const literal = source.match(new RegExp(`const ${name}[^=]*=\\s*(\\{[\\s\\S]*?\\});`))?.[1];
    // A literal of string keys and string values; evaluate it as exactly that.
    if (literal) return new Function(`return (${literal});`)();
  }
  assert.fail(`${name} not found in the site source; update this test and src/catalog.js`);
}

test("fallback group maps match the site's", {
  skip: !existsSync(SITE_CATALOG) && !existsSync(SITE_SEARCH) && "site source not present",
}, () => {
  const sources = [SITE_SEARCH, SITE_CATALOG].filter(existsSync).map((u) => readFileSync(u, "utf8"));
  assert.deepEqual(CATEGORY_GROUP, siteMap(sources, "CATEGORY_GROUP"), "update CATEGORY_GROUP in src/catalog.js");
  assert.deepEqual(KIND_GROUP, siteMap(sources, "KIND_GROUP"), "update KIND_GROUP in src/catalog.js");
});
