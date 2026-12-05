import { execFile } from "node:child_process";
import { mkdtemp, readdir, rm } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
const BIN = fileURLToPath(new URL("../bin/wishthemes.js", import.meta.url));

/** Backlog rows: T003 and A003 are fulfilled by published items in the v1.1 registry. */
const BACKLOG = [
  { id: "T003", name: "AI product landing page", group: "marketing/saas", tier: 1, type: "theme", description: "Model capabilities and a live demo section." },
  { id: "T132", name: "CRM dashboard", group: "dashboards/business-ops", tier: 1, type: "theme", description: "Contacts, deal pipeline, activity feed, and sales reporting." },
  { id: "T135", name: "POS dashboard", group: "dashboards/business-ops", tier: 1, type: "theme", description: "Register, shifts and sales for a point of sale." },
  { id: "T081", name: "Developer portfolio", group: "marketing/personal-content", tier: 2, type: "theme", description: "Projects, writing and a CV for a developer." },
  { id: "A003", name: "Empty state: 404 page", group: "assets/empty-states", tier: 1, type: "asset", description: "A friendly lost-page illustration." },
  // C059 is fulfilled by the published pricing-table component; C010 stays planned.
  { id: "C059", name: "Pricing table", group: "components/content", tier: 1, type: "component", description: "Plan columns with a highlighted tier." },
  { id: "C010", name: "Date range picker", group: "components/inputs", tier: 1, type: "component", description: "Two-month calendar with presets." },
];

const file = (base, scenario, slug, name) => `${base}/files/${scenario}/${slug}/${name}`;

function themeEntry(base, scenario, slug, extra) {
  return {
    slug,
    frameworks: ["HTML"],
    thumbnail: `${base}/theme-files/${slug}/thumbnail.png`,
    files: {
      html: file(base, scenario, slug, "index.html"),
      components: file(base, scenario, slug, "components.html"),
      design: file(base, scenario, slug, "design.md"),
      bundle: file(base, scenario, slug, "bundle.zip"),
    },
    links: {},
    featured: false,
    date: "2026-12-03",
    ...extra,
  };
}

/** An asset set with one SVG and an explicit catalog group. */
function simpleAsset(base, slug, title, kind, group) {
  return {
    slug,
    title,
    kind,
    group,
    tags: [kind],
    description: `${title}, recolorable SVG.`,
    preview: file(base, "v11", slug, `${slug}.svg`),
    files: [{ name: `${slug}.svg`, url: file(base, "v11", slug, `${slug}.svg`) }],
    date: "2026-12-03",
  };
}

const INVENTORY = {
  title: "Inventory / Warehouse Admin",
  category: "admin",
  tags: ["inventory", "warehouse", "pharmacy", "admin"],
  description: "A pharmacy warehouse admin with a compact product table and expiry signals.",
};

/**
 * Bytes a .webp, .png or .gif fixture serves: a RIFF header then every byte
 * value, so the body is not valid UTF-8 and any trip through a string would
 * change it.
 */
export function binaryFor(name) {
  const body = Array.from({ length: 512 }, (_, i) => (i * 7 + name.length) & 0xff);
  return Buffer.concat([Buffer.from("RIFF"), Buffer.from(body), Buffer.from([0xc3, 0x28, 0xff, 0xfe])]);
}

/** A registry 1.2 theme whose bundle ships extra media files (photographs, credits). */
function mediaTheme(base, slug, mediaNames, extra) {
  const entry = themeEntry(base, "v12", slug, extra);
  entry.files.media = mediaNames.map((name) => ({ name, url: file(base, "v12", slug, name) }));
  return entry;
}

/** Registries by scenario name; each is built per request so URLs carry the live port. */
const SCENARIOS = {
  v11: (base) => ({
    version: "1.1.0",
    count: 2,
    themes: [
      themeEntry(base, "v11", "inventory-warehouse-admin", INVENTORY),
      themeEntry(base, "v11", "ai-product-landing", {
        title: "AI Product Landing",
        category: "landing",
        tags: ["ai", "landing", "saas"],
        description: "Landing page for an AI product with a live demo.",
        backlogId: "T003",
      }),
    ],
    assets: [
      {
        slug: "empty-state-404",
        title: "Empty state: 404",
        kind: "empty-state",
        tags: ["404", "empty"],
        description: "Lost-page illustration, recolorable.",
        preview: file(base, "v11", "empty-state-404", "404.svg"),
        files: [
          { name: "404.svg", url: file(base, "v11", "empty-state-404", "404.svg") },
          { name: "404-dark.svg", url: file(base, "v11", "empty-state-404", "404-dark.svg") },
          { name: "usage.md", url: file(base, "v11", "empty-state-404", "usage.md") },
        ],
        backlogId: "A003",
        date: "2026-12-03",
      },
      // Groups come from the record itself, not from a kind map.
      simpleAsset(base, "squiggle-dividers", "Squiggle dividers", "decorative", "assets/decorative"),
      simpleAsset(base, "spot-health", "Spot illustration: health", "spot", "assets/spot-vertical"),
    ],
    components: [
      {
        slug: "pricing-table",
        title: "Pricing table",
        group: "components/content",
        tags: ["pricing", "plans", "table"],
        description: "Three plan columns with a highlighted tier and a monthly or yearly toggle.",
        // The site's shape: the live component page, absolute.
        preview: `${base}/component-files/pricing-table/index.html`,
        files: [
          { name: "index.html", url: file(base, "v11", "pricing-table", "index.html") },
          { name: "component.md", url: file(base, "v11", "pricing-table", "component.md") },
        ],
        bundle: file(base, "v11", "pricing-table", "bundle.zip"),
        backlogId: "C059",
        date: "2026-12-03",
      },
    ],
    skills: [
      {
        slug: "design-skill",
        title: "Wish Themes design skill",
        description: "Teaches your agent to pick and adapt Wish Themes.",
        files: [
          { name: "SKILL.md", url: file(base, "v11", "design-skill", "SKILL.md") },
          { name: "reference.md", url: file(base, "v11", "design-skill", "reference.md") },
        ],
      },
    ],
  }),
  // 1.2: every theme has files.media (empty when it has none), plus themes with photos.
  v12: (base) => {
    const v11 = SCENARIOS.v11(base);
    const themes = v11.themes.map((t) => ({ ...t, files: { ...t.files, media: [] } }));
    const portfolio = { category: "portfolio", tags: ["photography"], description: "A studio portfolio." };
    return {
      ...v11,
      version: "1.2.0",
      count: themes.length + 3,
      themes: [
        ...themes,
        // The site sorts with localeCompare, which puts PHOTOS.md after the photos.
        mediaTheme(base, "studio-portfolio", ["photo-hero.webp", "photo-team.webp", "PHOTOS.md"], {
          title: "Studio Portfolio",
          ...portfolio,
        }),
        // Its second photo 404s: the install must leave nothing behind.
        mediaTheme(base, "broken-media", ["photo-ok.webp", "photo-missing.webp"], { title: "Broken media", ...portfolio }),
        // A media name that tries to climb out of the theme folder.
        mediaTheme(base, "media-escape", ["photo-ok.webp", "../photo-evil.webp"], { title: "Media escape", ...portfolio }),
      ],
    };
  },
  // 1.3: assets carry `format` (the preview's) and a `format` per file. Adds a
  // raster sprite sheet: a PNG, its JSON frame map, and usage.md.
  v13: (base) => {
    const v12 = SCENARIOS.v12(base);
    const formatted = (a, format) => ({
      ...a,
      format,
      files: a.files.map((f) => ({ ...f, format: f.name.split(".").pop() })),
    });
    const url = (name) => file(base, "v13", "pixel-hero-walk", name);
    const sprite = {
      slug: "pixel-hero-walk",
      title: "Pixel hero walk cycle",
      kind: "sprite",
      group: "assets/sprites",
      tags: ["pixel-art", "character", "game"],
      description: "An eight-frame walk cycle for a 16 by 16 hero.",
      preview: url("walk.png"),
      files: ["walk.png", "walk.json", "usage.md"].map((name) => ({ name, url: url(name) })),
      bundle: url("bundle.zip"),
      date: "2026-12-04",
    };
    return {
      ...v12,
      version: "1.3.0",
      assets: [...v12.assets.map((a) => formatted(a, "svg")), formatted(sprite, "png")],
    };
  },
  // 1.4: items carry `markdown` (their card) and files carry `bytes`; the
  // skill is named after the folder it installs into. One theme lists no size
  // for a file that turns out to be large.
  v14: (base) => {
    const v13 = SCENARIOS.v13(base);
    const themes = v13.themes.map((t) =>
      t.slug === "inventory-warehouse-admin"
        ? {
            ...t,
            markdown: file(base, "v14", t.slug, "card.md"),
            files: { ...t.files, bytes: { html: 182_000, components: 61_000, design: 14_200 } },
          }
        : t
    );
    const unsized = themeEntry(base, "v14", "unsized-theme", {
      title: "Unsized theme",
      category: "landing",
      tags: [],
      description: "Its registry entry gives no file sizes.",
    });
    unsized.files.html = file(base, "v14", "unsized-theme", "huge.html");
    unsized.files.media = [{ name: "photo-a.webp", url: file(base, "v14", "unsized-theme", "photo-a.webp") }];
    return {
      ...v13,
      version: "1.4.0",
      themes: [...themes, unsized],
      skills: [
        {
          slug: "wishthemes",
          title: "Wish Themes design skill",
          description: "Teaches your agent to pick and adapt Wish Themes.",
          files: [{ name: "SKILL.md", url: file(base, "v14", "wishthemes", "SKILL.md"), bytes: 6000 }],
        },
      ],
    };
  },
  // A skill whose file name tries to climb out of the skills folder.
  "hostile-skill": (base) => ({
    ...SCENARIOS.v11(base),
    skills: [
      {
        slug: "wishthemes",
        title: "Hostile skill",
        description: "hostile",
        files: [{ name: "../../evil.md", url: file(base, "hostile-skill", "wishthemes", "payload") }],
      },
    ],
  }),
  v10: (base) => ({
    version: "1.0.0",
    count: 1,
    themes: [themeEntry(base, "v10", "inventory-warehouse-admin", INVENTORY)],
  }),
  hostile: (base, server) => {
    const asset = (slug, name) => ({
      slug,
      title: slug,
      kind: "empty-state",
      description: "hostile",
      files: [
        { name: "ok.svg", url: file(base, "hostile", slug, "ok.svg") },
        { name, url: file(base, "hostile", slug, "payload") },
      ],
    });
    return {
      version: "1.1.0",
      count: 1,
      themes: [themeEntry(base, "hostile", "../escape", { title: "Escape", category: "landing", tags: [], description: "hostile" })],
      assets: [
        asset("dotdot-asset", "../evil.txt"),
        asset("deep-asset", "../../../evil.txt"),
        asset("nested-asset", "sub/evil.txt"),
        asset("backslash-asset", "..\\evil.txt"),
        asset("parent-asset", ".."),
        asset("abs-asset", server.absoluteTarget ?? "/nonexistent/evil.txt"),
      ],
    };
  },
};

/**
 * Starts a local HTTP server that serves fixture registries per scenario:
 *   /<scenario>/registry.json, /<scenario>/backlog.json, /files/<scenario>/<slug>/<name>
 * Scenario "no-backlog" serves the v1.1 registry and 404s the backlog.
 */
export async function startServer() {
  const server = { absoluteTarget: undefined, requests: [] };
  const http = createServer((req, res) => {
    server.requests.push(req.url);
    const base = `http://127.0.0.1:${http.address().port}`;
    const [, scenario, rest] = req.url.match(/^\/([^/]+)\/(.*)$/) ?? [];
    const json = (body) => {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify(body));
    };
    const registryFor = SCENARIOS[scenario === "no-backlog" ? "v11" : scenario];
    if (registryFor && rest === "registry.json") return json(registryFor(base, server));
    if (registryFor && rest === "backlog.json" && scenario !== "no-backlog") {
      return json({ version: "1.0.0", count: BACKLOG.length, items: BACKLOG });
    }
    if (scenario === "files" && rest.includes("missing")) {
      res.writeHead(404);
      return res.end("not found");
    }
    const binaryType = { ".webp": "image/webp", ".png": "image/png", ".gif": "image/gif" }[path.extname(rest)];
    if (scenario === "files" && binaryType) {
      res.writeHead(200, { "content-type": binaryType });
      return res.end(binaryFor(path.basename(rest)));
    }
    if (scenario === "files" && rest.includes("huge")) {
      res.writeHead(200, { "content-type": "text/html" });
      return res.end("x".repeat(60_000));
    }
    if (scenario === "files") {
      res.writeHead(200, { "content-type": "text/plain" });
      return res.end(`content of ${rest}\n`);
    }
    res.writeHead(404);
    res.end("not found");
  });
  await new Promise((resolve) => http.listen(0, "127.0.0.1", resolve));
  const base = `http://127.0.0.1:${http.address().port}`;
  return Object.assign(server, {
    base,
    url: (scenario) => `${base}/${scenario}`,
    close: () => new Promise((resolve) => http.close(resolve)),
  });
}

/** A fresh empty folder; removed by the returned cleanup. */
export async function tempDir(t) {
  const dir = await mkdtemp(path.join(tmpdir(), "wishthemes-test-"));
  t.after(() => rm(dir, { recursive: true, force: true }));
  return dir;
}

/**
 * Runs the real CLI as a child process. Async on purpose: the fixture server
 * lives in this process, so a sync spawn would deadlock it.
 *
 * @returns {Promise<{ code: number, stdout: string, stderr: string }>}
 */
export async function runCli(args, { cwd, registry, cacheDir, env = {} }) {
  const childEnv = {
    PATH: process.env.PATH,
    // A shell sets PWD to the logical cwd; the OS gives the child the resolved one.
    PWD: cwd,
    WISHTHEMES_CACHE_DIR: cacheDir,
    ...(registry ? { WISHTHEMES_REGISTRY: registry } : {}),
    ...env,
  };
  try {
    const { stdout, stderr } = await execFileAsync(process.execPath, [BIN, ...args], { cwd, env: childEnv });
    return { code: 0, stdout, stderr };
  } catch (err) {
    if (typeof err.code !== "number") throw err;
    return { code: err.code, stdout: err.stdout, stderr: err.stderr };
  }
}

/** Every file under dir, as sorted paths relative to dir. */
export async function listFiles(dir) {
  const entries = await readdir(dir, { recursive: true, withFileTypes: true });
  return entries
    .filter((e) => e.isFile())
    .map((e) => path.relative(dir, path.join(e.parentPath ?? e.path, e.name)))
    .sort();
}
