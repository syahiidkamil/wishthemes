import assert from "node:assert/strict";
import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { after, before, test } from "node:test";
import { normalizeRegistry } from "../src/catalog.js";
import { binaryFor, listFiles, runCli, startServer, tempDir } from "./helpers.js";

// Registry 1.2: a theme's files.media (photographs and PHOTOS.md) install beside index.html.

let server;
before(async () => {
  server = await startServer();
});
after(() => server.close());

async function project(t, scenario = "v12") {
  const tmp = await tempDir(t);
  const root = path.join(tmp, "sandbox");
  const cwd = path.join(root, "project");
  await mkdir(cwd, { recursive: true });
  const run = (...args) => runCli(args, { cwd, registry: server.url(scenario), cacheDir: path.join(tmp, "cache") });
  return { root, cwd, run };
}

test("add <theme with photos> writes the contract files, then every photo and PHOTOS.md", async (t) => {
  const { cwd, run } = await project(t);
  const res = await run("add", "studio-portfolio");
  assert.equal(res.code, 0, res.stderr);
  const dir = "wishthemes/studio-portfolio";
  assert.deepEqual(
    res.stdout.trim().split("\n"),
    ["index.html", "components.html", "design.md", "photo-hero.webp", "photo-team.webp", "PHOTOS.md"].map((n) => `${dir}/${n}`)
  );
  assert.equal((await listFiles(cwd)).length, 6);
  assert.match(res.stderr, /Keep PHOTOS\.md with the photos/);
});

test("photos are written byte for byte (never through a string)", async (t) => {
  const { cwd, run } = await project(t);
  assert.equal((await run("add", "studio-portfolio")).code, 0);
  for (const name of ["photo-hero.webp", "photo-team.webp"]) {
    const written = await readFile(path.join(cwd, "wishthemes/studio-portfolio", name));
    assert.ok(written.equals(binaryFor(name)), `${name} differs from what the server sent`);
  }
  const credits = await readFile(path.join(cwd, "wishthemes/studio-portfolio/PHOTOS.md"), "utf8");
  assert.equal(credits, "content of v12/studio-portfolio/PHOTOS.md\n");
});

test("info shows the photo count and where the credits are; --json carries both", async (t) => {
  const { run } = await project(t);
  const text = await run("info", "studio-portfolio");
  assert.equal(text.code, 0, text.stderr);
  assert.match(text.stdout, /^photos\s+2 \(credits in PHOTOS\.md\)$/m);
  assert.match(text.stdout, /^\s+photo-team\.webp\s+http:\/\/127\.0\.0\.1:\d+\/files\/v12\/studio-portfolio\/photo-team\.webp$/m);

  const body = JSON.parse((await run("info", "studio-portfolio", "--json")).stdout);
  assert.equal(body.photos, 2);
  assert.equal(body.photoCredits, "PHOTOS.md");
  assert.equal(body.files.length, 6);
});

test("a theme with an empty files.media behaves exactly as one from a 1.1 registry", async (t) => {
  const v11 = await project(t, "v11");
  const v12 = await project(t, "v12");
  // Only the scenario segment of the file URLs differs between the two fixtures.
  const same = (s) => s.replaceAll("/v12/", "/v11/");
  for (const args of [["info", "inventory-warehouse-admin"], ["info", "inventory-warehouse-admin", "--json"], ["add", "inventory-warehouse-admin"]]) {
    const [a, b] = [await v11.run(...args), await v12.run(...args)];
    assert.equal(b.code, a.code, args.join(" "));
    assert.equal(same(b.stdout), a.stdout, args.join(" "));
    assert.equal(same(b.stderr), a.stderr, args.join(" "));
  }
  assert.deepEqual(await listFiles(v12.cwd), await listFiles(v11.cwd));
  const info = await v12.run("info", "inventory-warehouse-admin", "--json");
  assert.equal("photos" in JSON.parse(info.stdout), false);
  assert.doesNotMatch((await v12.run("info", "inventory-warehouse-admin")).stdout, /^photos/m);
});

test("a photo that fails to download leaves nothing written", async (t) => {
  const { root, run } = await project(t);
  const res = await run("add", "broken-media");
  assert.equal(res.code, 1);
  assert.match(res.stderr, /photo-missing\.webp/);
  assert.deepEqual(await listFiles(root), []);
});

test("a media name that climbs out of the theme folder is refused before any download", async (t) => {
  const { root, run } = await project(t);
  const before = server.requests.length;
  const res = await run("add", "media-escape");
  assert.equal(res.code, 1);
  assert.match(res.stderr, /refusing unsafe file name/);
  assert.deepEqual(await listFiles(root), []);
  const fetched = server.requests.slice(before).filter((u) => u.startsWith("/files/"));
  assert.deepEqual(fetched, []);
});

test("normalizeRegistry: media after the contract files; no media key means no photo fields", () => {
  const ctx = { registryUrl: "https://example.test/registry.json", base: "https://example.test/", warn: () => {} };
  const theme = (files) => ({ slug: "s", title: "S", category: "landing", files });
  const contract = { html: "/t/index.html", components: "/t/components.html", design: "/t/design.md" };

  const [old] = normalizeRegistry({ version: "1.1.0", themes: [theme(contract)] }, ctx);
  assert.deepEqual(old.files.map((f) => f.name), ["index.html", "components.html", "design.md"]);
  assert.equal("photos" in old, false);
  assert.equal("photoCredits" in old, false);

  const media = [
    { name: "PHOTOS.md", url: "/t/PHOTOS.md" },
    { name: "photo-a.webp", url: "/t/photo-a.webp" },
    { name: "logo.svg", url: "/t/logo.svg" },
  ];
  const [withMedia] = normalizeRegistry({ version: "1.2.0", themes: [theme({ ...contract, media })] }, ctx);
  assert.deepEqual(withMedia.files.map((f) => f.name), ["index.html", "components.html", "design.md", "PHOTOS.md", "photo-a.webp", "logo.svg"]);
  assert.equal(withMedia.files[4].url, "https://example.test/t/photo-a.webp");
  // Only photo-*.webp counts as a photo; other media still installs.
  assert.equal(withMedia.photos, 1);
  assert.equal(withMedia.photoCredits, "PHOTOS.md");

  const [onlyOther] = normalizeRegistry({ version: "1.2.0", themes: [theme({ ...contract, media: [media[2]] })] }, ctx);
  assert.equal(onlyOther.files.length, 4);
  assert.equal("photos" in onlyOther, false);

  // The CLI keeps the registry's order but does not depend on it.
  const [reordered] = normalizeRegistry(
    { version: "1.2.0", themes: [theme({ ...contract, media: [media[1], media[2], media[0]] })] },
    ctx
  );
  assert.deepEqual(reordered.files.slice(3).map((f) => f.name), ["photo-a.webp", "logo.svg", "PHOTOS.md"]);
  assert.equal(reordered.photos, 1);
  assert.equal(reordered.photoCredits, "PHOTOS.md");
});
