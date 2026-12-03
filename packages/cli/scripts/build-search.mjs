#!/usr/bin/env node
/**
 * Copies the website's search module into the CLI package as plain JS.
 *
 * Why a copy and not an import: the npm package must work without the Astro
 * site or a TypeScript toolchain, so the generated file is committed and
 * shipped. One ranking implementation, two surfaces: the site's catalog and
 * `wish-themes search` stay in step because this file is regenerated from the
 * site source, never edited by hand.
 *
 * How: Node's built-in type stripper (node:module stripTypeScriptTypes,
 * Node >= 22.13). The source is erasable-only TypeScript (interfaces,
 * annotations, non-null assertions), so stripping is exact and needs no
 * devDependency. Only maintainers run this; users never do.
 *
 * Usage:
 *   node scripts/build-search.mjs           write src/generated/catalog-search.js
 *   node scripts/build-search.mjs --check   exit 1 if the generated file is stale
 */
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import * as nodeModule from "node:module";

const SOURCE = new URL("../../../src/scripts/catalog-search.ts", import.meta.url);
const TARGET = new URL("../src/generated/catalog-search.js", import.meta.url);

const HEADER = `// GENERATED FILE, do not edit.
// Source: src/scripts/catalog-search.ts (the website's search module).
// Regenerate: npm run build:search (in packages/cli).
`;

/** Strips types from the site module and prepends the generated-file header. */
export async function renderGenerated() {
  if (typeof nodeModule.stripTypeScriptTypes !== "function") {
    throw new Error(
      `node:module stripTypeScriptTypes is missing in Node ${process.versions.node}; use Node >= 22.13 to build.`
    );
  }
  const source = await readFile(SOURCE, "utf8");
  return HEADER + nodeModule.stripTypeScriptTypes(source, { mode: "strip" });
}

async function main() {
  const check = process.argv.includes("--check");
  const next = await renderGenerated();
  const current = await readFile(TARGET, "utf8").catch((err) => {
    if (err.code === "ENOENT") return "";
    throw err;
  });

  if (check) {
    if (current !== next) {
      console.error(
        "src/generated/catalog-search.js is out of date with src/scripts/catalog-search.ts.\n" +
          "  fix: run `npm run build:search` in packages/cli and commit the result."
      );
      process.exit(1);
    }
    console.log("catalog-search.js is up to date.");
    return;
  }

  if (current === next) {
    console.log("catalog-search.js already up to date.");
    return;
  }
  await writeFile(TARGET, next);
  console.log(`wrote ${fileURLToPath(TARGET)}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}
