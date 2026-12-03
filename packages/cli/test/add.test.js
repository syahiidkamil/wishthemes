import assert from "node:assert/strict";
import { mkdir, readFile, realpath, symlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { after, before, test } from "node:test";
import { listFiles, runCli, startServer, tempDir } from "./helpers.js";

let server;
before(async () => {
  server = await startServer();
});
after(() => server.close());

/**
 * A project folder inside a sandbox, plus a cache outside the sandbox, so
 * "nothing written" can be checked on the whole sandbox and tests never share state.
 */
async function project(t, scenario = "v11") {
  const tmp = await tempDir(t);
  const root = path.join(tmp, "sandbox");
  const cwd = path.join(root, "project");
  await mkdir(cwd, { recursive: true });
  const run = (...args) => runCli(args, { cwd, registry: server.url(scenario), cacheDir: path.join(tmp, "cache") });
  return { root, cwd, run };
}

test("add <theme> writes exactly index.html, components.html and design.md", async (t) => {
  const { cwd, run } = await project(t);
  const res = await run("add", "inventory-warehouse-admin");
  assert.equal(res.code, 0, res.stderr);
  assert.deepEqual(await listFiles(cwd), [
    "wishthemes/inventory-warehouse-admin/components.html",
    "wishthemes/inventory-warehouse-admin/design.md",
    "wishthemes/inventory-warehouse-admin/index.html",
  ]);
  const html = await readFile(path.join(cwd, "wishthemes/inventory-warehouse-admin/index.html"), "utf8");
  assert.equal(html, "content of v11/inventory-warehouse-admin/index.html\n");
  assert.match(res.stdout, /^wishthemes\/inventory-warehouse-admin\/index\.html$/m);
});

test("add <asset> writes every file the registry lists, and nothing else", async (t) => {
  const { cwd, run } = await project(t);
  const res = await run("add", "empty-state-404");
  assert.equal(res.code, 0, res.stderr);
  assert.deepEqual(await listFiles(cwd), [
    "wishthemes/empty-state-404/404-dark.svg",
    "wishthemes/empty-state-404/404.svg",
    "wishthemes/empty-state-404/usage.md",
  ]);
});

test("add <component> writes exactly index.html and component.md", async (t) => {
  const { cwd, run } = await project(t);
  const res = await run("add", "pricing-table");
  assert.equal(res.code, 0, res.stderr);
  assert.deepEqual(await listFiles(cwd), [
    "wishthemes/pricing-table/component.md",
    "wishthemes/pricing-table/index.html",
  ]);
  assert.equal(
    await readFile(path.join(cwd, "wishthemes/pricing-table/component.md"), "utf8"),
    "content of v11/pricing-table/component.md\n"
  );
  assert.match(res.stderr, /Added component pricing-table/);
});

test("add <skill> installs into .claude/skills/wish-themes by default", async (t) => {
  const { cwd, run } = await project(t);
  const res = await run("add", "design-skill");
  assert.equal(res.code, 0, res.stderr);
  assert.deepEqual(await listFiles(cwd), [
    ".claude/skills/wish-themes/SKILL.md",
    ".claude/skills/wish-themes/reference.md",
  ]);
});

test("add --dir installs into exactly that folder", async (t) => {
  const { cwd, run } = await project(t);
  const res = await run("add", "design-skill", "--dir", "agent/skills/wt");
  assert.equal(res.code, 0, res.stderr);
  assert.deepEqual(await listFiles(cwd), ["agent/skills/wt/SKILL.md", "agent/skills/wt/reference.md"]);
});

test("add by a published item's backlog id installs that item", async (t) => {
  const { cwd, run } = await project(t);
  const res = await run("add", "t003");
  assert.equal(res.code, 0, res.stderr);
  assert.ok((await listFiles(cwd)).includes("wishthemes/ai-product-landing/design.md"));
});

test("add refuses to overwrite without --force, and overwrites with it", async (t) => {
  const { cwd, run } = await project(t);
  assert.equal((await run("add", "inventory-warehouse-admin")).code, 0);
  const index = path.join(cwd, "wishthemes/inventory-warehouse-admin/index.html");
  await writeFile(index, "my local edits");

  const refused = await run("add", "inventory-warehouse-admin");
  assert.equal(refused.code, 1);
  assert.match(refused.stderr, /already exist/);
  assert.match(refused.stderr, /--force/);
  assert.equal(await readFile(index, "utf8"), "my local edits");

  const forced = await run("add", "inventory-warehouse-admin", "--force");
  assert.equal(forced.code, 0, forced.stderr);
  assert.equal(await readFile(index, "utf8"), "content of v11/inventory-warehouse-admin/index.html\n");
});

test("add rejects path traversal in registry file names and writes nothing", async (t) => {
  const hostile = [
    "dotdot-asset", // ../evil.txt
    "deep-asset", // ../../../evil.txt
    "nested-asset", // sub/evil.txt
    "backslash-asset", // ..\evil.txt
    "parent-asset", // ..
    "abs-asset", // an absolute path inside the sandbox root
  ];
  for (const slug of hostile) {
    const { root, run } = await project(t, "hostile");
    server.absoluteTarget = path.join(root, "abs-evil.txt"); // inside the sandbox, so a miss is visible
    const res = await run("add", slug);
    assert.equal(res.code, 1, `${slug} should fail: ${res.stdout}`);
    assert.match(res.stderr, /refusing unsafe file name/, slug);
    assert.deepEqual(await listFiles(root), [], `${slug} wrote files`);
  }
});

test("add rejects a registry slug that would escape ./wishthemes/", async (t) => {
  const { root, run } = await project(t, "hostile");
  const res = await run("add", "../escape");
  assert.equal(res.code, 1);
  assert.match(res.stderr, /refusing unsafe slug/);
  assert.deepEqual(await listFiles(root), []);
});

test("add of a planned item exits 4 and prints the wish URL", async (t) => {
  const { cwd, run } = await project(t);
  for (const input of ["T132", "crm-dashboard"]) {
    const res = await run("add", input);
    assert.equal(res.code, 4, input);
    assert.match(res.stderr, /planned, not published yet/);
    assert.match(res.stderr, /github\.com\/syahiidkamil\/wishthemes\/issues\/new\?template=theme-wish\.yml/);
  }
  assert.deepEqual(await listFiles(cwd), []);
});

test("add of an unknown slug exits 3 with a hint", async (t) => {
  const { run } = await project(t);
  const res = await run("add", "no-such-theme-anywhere");
  assert.equal(res.code, 3);
  assert.match(res.stderr, /no theme, component, asset or skill called "no-such-theme-anywhere"/);
  assert.match(res.stderr, /hint:/);
});

test("add --json reports the written paths", async (t) => {
  const { cwd, run } = await project(t);
  const res = await run("add", "empty-state-404", "--json");
  assert.equal(res.code, 0, res.stderr);
  const body = JSON.parse(res.stdout);
  assert.equal(body.id, "empty-state-404");
  assert.deepEqual(
    body.written.map((w) => path.relative(cwd, w.path)).sort(),
    ["404-dark.svg", "404.svg", "usage.md"].map((n) => `wishthemes/empty-state-404/${n}`)
  );
});

/** A project reached through a symlink: link/project -> real/project. */
async function symlinkedProject(t) {
  const tmp = await tempDir(t);
  await mkdir(path.join(tmp, "real", "project"), { recursive: true });
  await symlink(path.join(tmp, "real"), path.join(tmp, "link"), "dir");
  const cwd = path.join(tmp, "link", "project");
  const realCwd = await realpath(cwd);
  assert.notEqual(cwd, realCwd, "fixture must put a symlink in the path");
  const run = (args, env) => runCli(args, { cwd, registry: server.url("v11"), cacheDir: path.join(tmp, "cache"), env });
  return { tmp, cwd, realCwd, run };
}

test("add reports paths in the shell's form when the project sits behind a symlink", async (t) => {
  const { cwd, realCwd, run } = await symlinkedProject(t);
  const json = await run(["add", "empty-state-404", "--json"]);
  assert.equal(json.code, 0, json.stderr);
  const body = JSON.parse(json.stdout);
  assert.equal(body.dir, path.join(cwd, "wishthemes", "empty-state-404"));
  for (const w of body.written) {
    assert.equal(path.relative(cwd, w.path), path.join("wishthemes/empty-state-404", w.name));
  }
  assert.deepEqual(await listFiles(realCwd), ["404-dark.svg", "404.svg", "usage.md"].map((n) => `wishthemes/empty-state-404/${n}`));

  const text = await run(["add", "inventory-warehouse-admin"]);
  assert.equal(text.code, 0, text.stderr);
  assert.match(text.stdout, /^wishthemes\/inventory-warehouse-admin\/index\.html$/m);
});

test("a stale PWD never changes where add writes", async (t) => {
  const { tmp, realCwd, run } = await symlinkedProject(t);
  const elsewhere = path.join(tmp, "elsewhere");
  await mkdir(elsewhere);
  const res = await run(["add", "empty-state-404", "--json"], { PWD: elsewhere });
  assert.equal(res.code, 0, res.stderr);
  assert.equal(JSON.parse(res.stdout).dir, path.join(realCwd, "wishthemes", "empty-state-404"));
  assert.deepEqual(await listFiles(elsewhere), []);
  assert.equal((await listFiles(realCwd)).length, 3);
});

test("registry 1.0.0: themes install, assets and skills are simply absent", async (t) => {
  const { cwd, run } = await project(t, "v10");
  const theme = await run("add", "inventory-warehouse-admin");
  assert.equal(theme.code, 0, theme.stderr);
  assert.equal((await listFiles(cwd)).length, 3);
  assert.equal((await run("add", "design-skill")).code, 3);
  // No components key in 1.0.0, so the name matches the still-planned C059 instead.
  const component = await run("add", "pricing-table");
  assert.equal(component.code, 4, component.stderr);
  assert.match(component.stderr, /C059 "Pricing table" is planned/);
});
