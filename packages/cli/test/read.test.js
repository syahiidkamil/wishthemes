import assert from "node:assert/strict";
import path from "node:path";
import { after, before, test } from "node:test";
import { runCli, startServer, tempDir } from "./helpers.js";

let server;
before(async () => {
  server = await startServer();
});
after(() => server.close());

async function runner(t, scenario = "v11") {
  const dir = await tempDir(t);
  return (...args) => runCli(args, { cwd: dir, registry: server.url(scenario), cacheDir: path.join(dir, "cache") });
}

const ids = (stdout) => stdout.trim().split("\n").map((l) => l.split(/\s+/)[1]);

test("search ranks the matching published theme first", async (t) => {
  const run = await runner(t);
  const res = await run("search", "warehouse inventory");
  assert.equal(res.code, 0, res.stderr);
  const [first] = res.stdout.trim().split("\n");
  assert.match(first, /^published\s+inventory-warehouse-admin\s+theme\s/);
});

test("search marks planned items and tolerates typos", async (t) => {
  const run = await runner(t);
  for (const query of ["crm", "crm dashbord"]) {
    const res = await run("search", query);
    assert.equal(res.code, 0, res.stderr);
    assert.match(res.stdout.split("\n")[0], /^planned\s+T132\s+theme\s+CRM dashboard\s/, query);
  }
});

test("find is an alias of search", async (t) => {
  const run = await runner(t);
  const res = await run("find", "crm");
  assert.equal(ids(res.stdout)[0], "T132");
});

test("published items replace their backlog entries", async (t) => {
  const run = await runner(t);
  const res = await run("search", "ai product landing", "--limit", "0");
  const found = ids(res.stdout);
  assert.ok(found.includes("ai-product-landing"), res.stdout);
  assert.ok(!found.includes("T003"), "T003 is published, so it must not show as planned");
});

test("search --json parses and carries status and score", async (t) => {
  const run = await runner(t);
  const res = await run("search", "dashboard", "--json");
  assert.equal(res.code, 0, res.stderr);
  const body = JSON.parse(res.stdout);
  assert.equal(body.query, "dashboard");
  assert.ok(body.results.length > 0);
  for (const r of body.results) {
    assert.ok(["published", "planned"].includes(r.status));
    assert.equal(typeof r.score, "number");
    assert.equal(r.raw, undefined);
  }
  const crm = body.results.find((r) => r.id === "T132");
  assert.match(crm.wishUrl, /template=theme-wish\.yml/);
});

test("search --published and --planned filter, together they are a usage error", async (t) => {
  const run = await runner(t);
  const pub = JSON.parse((await run("search", "dashboard admin", "--published", "--json")).stdout);
  assert.ok(pub.results.every((r) => r.status === "published"));
  const planned = JSON.parse((await run("search", "dashboard admin", "--planned", "--json")).stdout);
  assert.ok(planned.results.every((r) => r.status === "planned"));
  assert.equal((await run("search", "x", "--published", "--planned")).code, 2);
});

test("list without a group prints group counts; --json parses", async (t) => {
  const run = await runner(t);
  const text = await run("list");
  assert.match(text.stdout, /^dashboards\/business-ops\s+0 published\s+2 planned$/m);
  const body = JSON.parse((await run("list", "--json")).stdout);
  assert.ok(body.groups.some((g) => g.group === "skills" && g.published === 1));
});

test("list <group> and list <kind>", async (t) => {
  const run = await runner(t);
  assert.deepEqual(ids((await run("list", "dashboards")).stdout), ["T132", "T135"]);
  assert.deepEqual(ids((await run("list", "assets")).stdout), ["empty-state-404", "spot-health", "squiggle-dividers"]);
  const emptied = await run("list", "dashboards", "--published");
  assert.equal(emptied.code, 0, "a real group with no published items is not a usage error");
  assert.match(emptied.stderr, /Nothing in "dashboards" yet/);
  const bad = await run("list", "nope");
  assert.equal(bad.code, 2);
  assert.match(bad.stderr, /Groups: /);
});

test("search finds a published component and drops the backlog item it fulfils", async (t) => {
  const run = await runner(t);
  const res = await run("search", "pricing table", "--limit", "0");
  assert.equal(res.code, 0, res.stderr);
  assert.match(res.stdout.split("\n")[0], /^published\s+pricing-table\s+component\s+Pricing table\s+components\/content$/);
  assert.ok(!ids(res.stdout).includes("C059"), "C059 is published as pricing-table");
});

test("info shows a component with its files and preview", async (t) => {
  const run = await runner(t);
  const text = await run("info", "pricing-table");
  assert.equal(text.code, 0, text.stderr);
  assert.match(text.stdout, /^kind\s+component$/m);
  assert.match(text.stdout, /^group\s+components\/content$/m);
  assert.match(text.stdout, /^preview\s+http:\/\/127\.0\.0\.1:\d+\/component-files\/pricing-table\/index\.html$/m);
  assert.match(text.stdout, /^install\s+npx wish-themes add pricing-table$/m);
  const body = JSON.parse((await run("info", "C059", "--json")).stdout);
  assert.equal(body.id, "pricing-table", "a fulfilled backlog id resolves to the component");
  assert.deepEqual(body.files.map((f) => f.name), ["index.html", "component.md"]);
});

test("list groups come from each record's own group", async (t) => {
  const run = await runner(t);
  assert.deepEqual(ids((await run("list", "components")).stdout), ["pricing-table", "C010"]);
  assert.deepEqual(ids((await run("list", "components/content")).stdout), ["pricing-table"]);
  assert.deepEqual(ids((await run("list", "assets/decorative")).stdout), ["squiggle-dividers"]);
  assert.deepEqual(ids((await run("list", "assets/spot-vertical")).stdout), ["spot-health"]);
  const tree = await run("list");
  assert.match(tree.stdout, /^components\/content\s+1 published\s+0 planned$/m);
  assert.match(tree.stdout, /^components\/inputs\s+0 published\s+1 planned$/m);
});

test("info shows published and planned items; --json parses", async (t) => {
  const run = await runner(t);
  const theme = await run("info", "inventory-warehouse-admin");
  assert.equal(theme.code, 0, theme.stderr);
  assert.match(theme.stdout, /^status\s+published$/m);
  assert.match(theme.stdout, /^install\s+npx wish-themes add inventory-warehouse-admin$/m);

  const planned = JSON.parse((await run("info", "T132", "--json")).stdout);
  assert.equal(planned.status, "planned");
  assert.equal(planned.tier, 1);

  const asset = JSON.parse((await run("info", "empty-state-404", "--json")).stdout);
  assert.deepEqual(asset.files.map((f) => f.name), ["404.svg", "404-dark.svg", "usage.md"]);

  assert.equal((await run("info", "zzzz-unknown")).code, 3);
});

test("registry 1.0.0 works for search, list and info", async (t) => {
  const run = await runner(t, "v10");
  assert.equal(ids((await run("search", "warehouse")).stdout)[0], "inventory-warehouse-admin");
  assert.equal((await run("info", "inventory-warehouse-admin")).code, 0);
  assert.equal((await run("list", "skills")).code, 0);
});

test("a site without backlog.json still searches published items, with a warning", async (t) => {
  const run = await runner(t, "no-backlog");
  const res = await run("search", "warehouse");
  assert.equal(res.code, 0);
  assert.equal(ids(res.stdout)[0], "inventory-warehouse-admin");
  assert.match(res.stderr, /planned items unavailable/);
});

test("wish --json returns a prefilled issue-form URL and opens nothing", async (t) => {
  const run = await runner(t);
  const res = await run("wish", "Dark pricing page", "--json");
  assert.equal(res.code, 0, res.stderr);
  const url = new URL(JSON.parse(res.stdout).url);
  assert.equal(url.origin + url.pathname, "https://github.com/syahiidkamil/wishthemes/issues/new");
  assert.equal(url.searchParams.get("template"), "theme-wish.yml");
  assert.equal(url.searchParams.get("surface"), "Dark pricing page");
  assert.equal(url.searchParams.get("title"), "[Wish]: Dark pricing page");
});

test("help, version, and usage errors", async (t) => {
  const run = await runner(t);
  const help = await run("--help");
  assert.equal(help.code, 0);
  assert.match(help.stdout, /Usage: wish-themes <command>/);
  assert.doesNotMatch(help.stdout, /—/, "no em dashes in help");
  assert.match((await run("add", "--help")).stdout, /--force/);
  assert.match((await run("--version")).stdout, /^\d+\.\d+\.\d+\n$/);
  assert.equal((await run("frobnicate")).code, 2);
  assert.equal((await run("search", "x", "--bogus")).code, 2);
  assert.equal((await run("search")).code, 2);
});

test("piped output carries no colour codes", async (t) => {
  const run = await runner(t);
  const res = await run("search", "dashboard");
  assert.doesNotMatch(res.stdout + res.stderr, /\x1b\[/);
});
