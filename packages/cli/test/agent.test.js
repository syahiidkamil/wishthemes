// The commands an agent session is built from: init (set a project up), find,
// show (the card, or one text file) and what add says to read next.
import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { after, before, test } from "node:test";
import { listFiles, runCli, startServer, tempDir } from "./helpers.js";

let server;
before(async () => {
  server = await startServer();
});
after(() => server.close());

/** A fresh project folder and a runner bound to it and to one registry scenario. */
async function project(t, scenario = "v14") {
  const dir = await tempDir(t);
  const cwd = path.join(dir, "project");
  const home = path.join(dir, "home");
  await mkdir(cwd);
  await mkdir(home);
  const run = (...args) =>
    runCli(args, { cwd, registry: server.url(scenario), cacheDir: path.join(dir, "cache"), env: { HOME: home, USERPROFILE: home } });
  return { cwd, home, run };
}

const SKILL = "content of v14/wishthemes/SKILL.md\n";

test("init with no agent folder installs the skill in both places and says so", async (t) => {
  const { cwd, run } = await project(t);
  const res = await run("init");
  assert.equal(res.code, 0, res.stderr);
  assert.deepEqual(await listFiles(cwd), [".agents/skills/wishthemes/SKILL.md", ".claude/skills/wishthemes/SKILL.md"]);
  assert.equal(await readFile(path.join(cwd, ".claude/skills/wishthemes/SKILL.md"), "utf8"), SKILL);
  assert.match(res.stdout, /^\.claude\/skills\/wishthemes\/SKILL\.md\s+installed$/m);
  assert.match(res.stdout, /^\.agents\/skills\/wishthemes\/SKILL\.md\s+installed$/m);
  assert.match(res.stderr, /in both places/);
});

test("init writes only where the project's agent looks", async (t) => {
  const claude = await project(t);
  await writeFile(path.join(claude.cwd, "CLAUDE.md"), "# notes\n");
  assert.equal((await claude.run("init")).code, 0);
  assert.deepEqual(await listFiles(claude.cwd), [".claude/skills/wishthemes/SKILL.md", "CLAUDE.md"]);

  const codex = await project(t);
  await writeFile(path.join(codex.cwd, "AGENTS.md"), "# notes\n");
  const res = await codex.run("init");
  assert.deepEqual(await listFiles(codex.cwd), [".agents/skills/wishthemes/SKILL.md", "AGENTS.md"]);
  assert.doesNotMatch(res.stderr, /in both places/);

  const both = await project(t);
  await mkdir(path.join(both.cwd, ".claude"));
  await mkdir(path.join(both.cwd, ".cursor"));
  const two = await both.run("init");
  assert.deepEqual(await listFiles(both.cwd), [".agents/skills/wishthemes/SKILL.md", ".claude/skills/wishthemes/SKILL.md"]);
  assert.doesNotMatch(two.stderr, /in both places/, "both were detected, so nothing needs deleting");
});

test("init again is how the skill is updated: unchanged, then updated", async (t) => {
  const { cwd, run } = await project(t);
  await writeFile(path.join(cwd, "CLAUDE.md"), "");
  await run("init");
  const again = await run("init");
  assert.equal(again.code, 0, again.stderr);
  assert.match(again.stdout, /SKILL\.md\s+unchanged$/m);

  const target = path.join(cwd, ".claude/skills/wishthemes/SKILL.md");
  await writeFile(target, "an older copy\n");
  const updated = await run("init");
  assert.match(updated.stdout, /SKILL\.md\s+updated$/m);
  assert.equal(await readFile(target, "utf8"), SKILL);
});

test("init --agent, --dir and --json choose the place explicitly", async (t) => {
  const { cwd, run } = await project(t);
  await writeFile(path.join(cwd, "CLAUDE.md"), "");
  assert.equal((await run("init", "--agent", "universal")).code, 0);
  assert.deepEqual(await listFiles(cwd), [".agents/skills/wishthemes/SKILL.md", "CLAUDE.md"]);

  const custom = await run("init", "--dir", ".windsurf/skills/wishthemes", "--json");
  assert.equal(custom.code, 0, custom.stderr);
  const body = JSON.parse(custom.stdout);
  assert.equal(body.skill, "wishthemes");
  assert.equal(body.targets.length, 1);
  assert.equal(body.targets[0].files[0].state, "installed");
  assert.equal(body.targets[0].files[0].path, path.join(cwd, ".windsurf/skills/wishthemes/SKILL.md"));

  assert.equal((await run("init", "--agent", "emacs")).code, 2);
  assert.equal((await run("init", "--dir", "x", "--global")).code, 2);
  assert.equal((await run("init", "extra")).code, 2);
});

test("init --global writes under the home folder, never the project", async (t) => {
  const { cwd, home, run } = await project(t);
  await mkdir(path.join(home, ".claude"));
  const res = await run("init", "--global");
  assert.equal(res.code, 0, res.stderr);
  assert.deepEqual(await listFiles(home), [".claude/skills/wishthemes/SKILL.md"]);
  assert.deepEqual(await listFiles(cwd), []);
});

test("init refuses a skill file name that leaves the skills folder", async (t) => {
  const { cwd, home, run } = await project(t, "hostile-skill");
  const res = await run("init");
  assert.equal(res.code, 1);
  assert.match(res.stderr, /unsafe file name/);
  assert.deepEqual(await listFiles(cwd), [], "nothing written in the project");
  assert.deepEqual(await listFiles(home), []);
  assert.ok(!(await listFiles(path.dirname(cwd))).some((f) => f.includes("evil")), "nothing beside it either");
  assert.ok(!server.requests.some((url) => url.includes("/hostile-skill/wishthemes/payload")), "refused before fetching");
});

test("init falls back to the registry's first skill when none is named wishthemes", async (t) => {
  const { cwd, run } = await project(t, "v13");
  await writeFile(path.join(cwd, "CLAUDE.md"), "");
  assert.equal((await run("init")).code, 0);
  assert.deepEqual(await listFiles(cwd), [
    ".claude/skills/wishthemes/SKILL.md",
    ".claude/skills/wishthemes/reference.md",
    "CLAUDE.md",
  ]);
});

test("find prints each match with its description; search is the same command", async (t) => {
  const { run } = await project(t);
  const res = await run("find", "warehouse inventory");
  assert.equal(res.code, 0, res.stderr);
  const lines = res.stdout.split("\n");
  assert.match(lines[0], /^published\s+inventory-warehouse-admin\s+theme\b/);
  assert.equal(lines[1], "    A pharmacy warehouse admin with a compact product table and expiry signals.");
  assert.match(res.stderr, /wishthemes show <id>/);
  assert.equal((await run("search", "warehouse inventory")).stdout, res.stdout);
});

test("show prints the item's card from the site", async (t) => {
  const { run } = await project(t);
  const res = await run("show", "inventory-warehouse-admin");
  assert.equal(res.code, 0, res.stderr);
  assert.equal(res.stdout, "content of v14/inventory-warehouse-admin/card.md\n");
  assert.equal((await run("info", "inventory-warehouse-admin")).stdout, res.stdout, "info is the same command");

  // --json stays the registry entry, with sizes and the card's address.
  const body = JSON.parse((await run("show", "inventory-warehouse-admin", "--json")).stdout);
  assert.match(body.card, /\/v14\/inventory-warehouse-admin\/card\.md$/);
  assert.deepEqual(
    body.files.map((f) => [f.name, f.bytes]),
    [["index.html", 182_000], ["components.html", 61_000], ["design.md", 14_200]]
  );
});

test("show falls back to the registry entry when an item has no card", async (t) => {
  const { run } = await project(t);
  const res = await run("show", "pricing-table");
  assert.equal(res.code, 0, res.stderr);
  assert.match(res.stdout, /^kind\s+component$/m);
  assert.match(res.stdout, /^page\s+http:\/\/127\.0\.0\.1:\d+\/v14\/components\/pricing-table$/m);
});

test("show <slug> <file> prints one text file and writes nothing", async (t) => {
  const { cwd, run } = await project(t);
  const res = await run("show", "inventory-warehouse-admin", "design.md");
  assert.equal(res.code, 0, res.stderr);
  assert.equal(res.stdout, "content of v11/inventory-warehouse-admin/design.md\n");
  assert.deepEqual(await listFiles(cwd), []);

  const json = JSON.parse((await run("show", "inventory-warehouse-admin", "DESIGN.md", "--json")).stdout);
  assert.equal(json.file, "design.md");
  assert.equal(json.content, "content of v11/inventory-warehouse-admin/design.md\n");
  assert.equal(json.bytes, Buffer.byteLength(json.content));
});

test("show refuses to print a file that would flood the reader's context", async (t) => {
  const { run } = await project(t);
  const requestsBefore = server.requests.length;
  const sized = await run("show", "inventory-warehouse-admin", "index.html");
  assert.equal(sized.code, 2);
  assert.match(sized.stderr, /index\.html is 182 KB \(about 46k tokens\)/);
  assert.match(sized.stderr, /wishthemes add inventory-warehouse-admin/);
  assert.equal(sized.stdout, "");
  assert.ok(
    !server.requests.slice(requestsBefore).some((url) => url.endsWith("/inventory-warehouse-admin/index.html")),
    "the size in the registry is enough to refuse without fetching"
  );

  // No size in the registry: the file is measured after the fetch.
  const unsized = await run("show", "unsized-theme", "index.html");
  assert.equal(unsized.code, 2);
  assert.match(unsized.stderr, /index\.html is 60 KB/);
  assert.equal(unsized.stdout, "");

  const forced = await run("show", "unsized-theme", "index.html", "--force");
  assert.equal(forced.code, 0, forced.stderr);
  assert.equal(forced.stdout.trim().length, 60_000);
});

test("show <slug> <file> refuses images, unknown files and planned items", async (t) => {
  const { run } = await project(t);
  const image = await run("show", "unsized-theme", "photo-a.webp");
  assert.equal(image.code, 2);
  assert.match(image.stderr, /not a text file/);

  const missing = await run("show", "inventory-warehouse-admin", "nope.md");
  assert.equal(missing.code, 3);
  assert.match(missing.stderr, /Its files: index\.html, components\.html, design\.md/);

  assert.equal((await run("show", "T132", "design.md")).code, 4);
  assert.equal((await run("show", "a", "b", "c")).code, 2);
});

test("add says what to read first and what it costs", async (t) => {
  const { run } = await project(t);
  const res = await run("add", "inventory-warehouse-admin");
  assert.equal(res.code, 0, res.stderr);
  assert.match(res.stderr, /Read design\.md first \(14 KB, about 4k tokens\)/);
  assert.match(res.stderr, /it is 182 KB, about 46k tokens, so read it in parts/);

  // Without sizes (an older registry) the advice stands, without numbers.
  const old = await project(t, "v11");
  const plain = await old.run("add", "inventory-warehouse-admin");
  assert.match(plain.stderr, /Read design\.md first\. Then index\.html is the design itself\./);
});

test("help lists the commands in the order a session uses them", async (t) => {
  const { run } = await project(t);
  const res = await run("--help");
  assert.equal(res.code, 0);
  const names = res.stdout.match(/^ {2}(init|find|show|add|list|wish) /gm).map((s) => s.trim());
  assert.deepEqual(names.slice(0, 6), ["init", "find", "show", "add", "list", "wish"]);
  assert.match((await run("init", "--help")).stdout, /\.agents\/skills\/wishthemes\//);
});
