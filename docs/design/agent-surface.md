# The agent surface: llms.txt, registry, CLI and skill as one system

**Status:** sections 1 to 3 describe what is live. Sections 4 to 9 are a proposed target, not built and not yet approved by the owner. · **Date:** 2026-12-05

Decision record: [`docs/decision_logs/2026-12-05-agent-surface-system.md`](../decision_logs/2026-12-05-agent-surface-system.md). CLI internals: [`cli.md`](cli.md).

## 1. Who reads it

The site has one human surface (the visual catalog) and one agent surface. The agent surface has four kinds of client, and they do not want the same thing.

| Client | What it can do | What it needs |
|---|---|---|
| Fetch-only agent (a chat assistant with a web fetch tool) | Read one URL at a time into its context | A small text entry point, then small pages. Every byte it fetches is context it pays for. |
| Coding agent with a shell (Claude Code, Cursor, Codex) | Run commands, write files to disk | A command that answers a question in a few KB and puts files on disk without reading them into context. |
| Program (the CLI itself, a script, another catalog tool) | Parse JSON | Complete structured data with a stable contract. Size hardly matters. |
| Agent that installed the skill | Follows a copied `SKILL.md` that never updates | Instructions that stay true for a long time, pointing at URLs that carry the current details. |

## 2. What is live today

Everything is generated at build time from the content collections through `loadCatalog()` (`src/lib/catalog.ts`). Nothing on this list is written by hand except `SKILL.md`.

| Surface | Source | Size (51 items) | Job |
|---|---|---|---|
| `/llms.txt` | `src/pages/llms.txt.ts` | 34 KB, about 8.8k tokens | Markdown map of the site: one line per published item with its description and file links, then machine access, the tier 1 backlog and project links |
| `/registry.json` v1.3 | `src/pages/registry.json.ts` | 126 KB, about 32k tokens (15 KB gzipped) | Every published theme, component, asset and skill, with absolute file URLs |
| `/backlog.json` | `src/pages/backlog.json.ts` | 57 KB | Every planned item, with its wish link |
| `/skills/design-skill/SKILL.md` | `skills/design-skill/SKILL.md` | 6 KB | Teaches an agent to find an item and use it well |
| `wish-themes` CLI | `packages/cli/` | `search --json --limit 3` 3.7 KB, `info --json` 1.7 KB, `list --json` 3.1 KB | `search`, `info`, `add`, `list`, `wish`; reads the registry and backlog, caches them for 10 minutes. Built and tested, **not published to npm** |
| Per-item files | `/theme-files/<slug>/…` and siblings | theme `index.html` 55 to 248 KB (median 101 KB), `design.md` 11 to 30 KB | The design itself |

Sizes were measured on the build of 2026-12-05 with `gitignored/surface-sizes.mjs` and the CLI against a local preview.

## 3. What is wrong with it

1. **`/llms.txt` is not an index, it is the catalog.** llmstxt.org (v2.1) asks for a file that "stays small enough to fit in context. The detail lives behind the links." Ours carries full descriptions and four file links per item, so it grows by about 650 bytes for every item. The backlog holds 244 more items; at 300 published the file would pass 200 KB.
2. **There is no small page for one item.** A fetch-only agent that has picked a theme has nowhere to read just that theme's files, tags and photo notes. The only complete source is the whole registry.
3. **The skill sent agents to the registry first.** 126 KB of JSON to choose one of 51 items. (Corrected on 2026-12-05: the skill now starts at `/llms.txt` and tells agents with a shell to query the registry instead of reading it.)
4. **The cheapest path is not available.** The CLI answers a search in under 4 KB and `add` puts files on disk without reading them, but it is not on npm.
5. **The npm name is unclaimed.** `npm view wish-themes` returned 404 on 2026-12-05. Until the owner publishes, any text that tells an agent to run `npx wish-themes` is an instruction to run whatever a stranger publishes under that name. (Corrected on 2026-12-05 for the agent-facing text: `/llms.txt` and `SKILL.md` no longer show a runnable command while `CLI_PUBLISHED` is false. The human pages still show the command with a "soon" label; the real fix is to publish.)
6. **Nothing tells an agent how big a file is.** A theme's `index.html` is 100 KB at the median. An agent that fetches it into context has spent about 25k tokens before it writes a line.
7. **The contract was implicit.** The CLI already reads the registry tolerantly (unknown fields ignored, missing ones defaulted, a warning on a newer major version), but the rule was only in code.

## 4. Target system (proposed)

One source, five generated surfaces, each with one job and a size budget.

```mermaid
flowchart TD
  C[Content collections<br/>themes, components, assets, backlog] --> L[loadCatalog at build]
  L --> H[Human pages<br/>/catalog, /themes/slug]
  L --> I["/llms.txt<br/>compact index, one line per item"]
  L --> M["/themes/slug.md and siblings<br/>one item, about 1.5 KB"]
  L --> R["/registry.json<br/>complete data, versioned"]
  L --> B["/backlog.json<br/>planned items"]
  L --> F[Item files and ZIP bundles]
  S[skills/design-skill/SKILL.md] --> K["/skills/design-skill/SKILL.md"]

  I --> M --> F
  R --> CLI[wish-themes CLI]
  B --> CLI
  CLI --> F

  FA([Fetch-only agent]) --> I
  SA([Agent with a shell]) --> CLI
  P([Program]) --> R
  K -. routes to .-> I
  H -. "link rel=alternate" .-> M
```

| Surface | Job | Budget | Changes from today |
|---|---|---|---|
| `/llms.txt` | Entry point and index. Says what the catalog is, lists every published item on one short line, and says which tools are live. | 30 KB hard limit, enforced by `npm run check` | Item lines shrink to title, link and first sentence (about 240 bytes each: 12 KB of lines for today's 51 items, about 14 KB for the whole file). File links move to the item page. The tier 1 backlog list becomes one line with counts and the `backlog.json` link. |
| `/themes/<slug>.md`, `/components/<slug>.md`, `/assets/<slug>.md` | Everything about one item, in markdown. | About 1.5 KB each | New. See section 6. |
| `/registry.json` | Complete structured data for programs. | None; measured gzipped | Additive only: `bytes` on every file, `markdown` (the item page URL) on every item. |
| `/backlog.json` | Planned items, for the CLI and for "is this coming?" questions. | None | Unchanged. |
| CLI | The context-cheap path for any agent with a shell. | Default output of every command under 4 KB | Published to npm. No new commands. |
| `SKILL.md` | How to use an item well, plus a stable pointer to the entry point. | Under 8 KB | Thin routing only; see section 8. |

### Routing rule

The same three lines appear in `/llms.txt` and in the skill, so an agent finds them whichever way it arrives.

1. **You can run commands and the CLI is published:** `npx wish-themes search "<need>" --json`, then `npx wish-themes add <slug>`, then read the files from disk.
2. **You can only fetch:** read `/llms.txt`, pick an item, read its `.md` page, then fetch the files it lists.
3. **You are a program:** read `/registry.json`.

A planned item is never presented as available. The CLI exits with code 4 for one and prints its wish link; `/llms.txt` gives only the count of planned items.

## 5. `/llms.txt` layout (proposed)

Following llmstxt.org v2.1: an H1 with the project name, a blockquote summary, free text, then H2 sections of `- [name](url): notes` lines.

```markdown
# Wish Themes

> Free, MIT-licensed UI designs published as plain files an agent can read: themes (one index.html plus a design.md spec), components, and SVG or raster assets.

How to use this file: pick an item below and open its link, a short markdown page that lists the item's files with their sizes. With a shell, the CLI is cheaper: ...

## Themes

- [Keelson: ERP Admin Dashboard](https://wishthemes.com/themes/erp-admin-dashboard.md): A back office for a tool distributor, with a charcoal module rail.
...

## Components
## Assets
## Tools
## Project
```

**Growth rule.** When the file would pass 30 KB (near 110 items at today's line length), a section with more than 40 items moves to its own index page (`/themes.md`, `/components.md`, `/assets.md`), and `/llms.txt` keeps one line per category with a count and a link. The check makes this a deliberate step: the build fails, and the split is made on purpose instead of the file quietly growing.

**Not adopting `llms-full.txt`.** The spec does not define it (checked 2026-12-05), and a single file with everything is what the registry already is.

## 6. Item pages (proposed)

The spec asks for a markdown version of a page at the same URL with `.md` appended. With Astro's default `build.format: "directory"` the human page is `dist/themes/<slug>/index.html` and the markdown page is `dist/themes/<slug>.md`, so the two do not collide. The host serves `.md` as `text/markdown` (verified on the live `SKILL.md`). Each human detail page advertises its twin with `<link rel="alternate" type="text/markdown" href="…">`, the discovery mechanism the spec names.

```markdown
# Keelson: ERP Admin Dashboard

> A back office for a tool distributor, with a charcoal module rail, a grouped page panel and an entity switcher over cash, receivables, ...

- Type: theme · Category: dashboard · Group: admin/operations
- Tags: erp, admin, finance, inventory
- Page: https://wishthemes.com/themes/erp-admin-dashboard
- Licence: MIT (photographs excepted, see PHOTOS.md)

## Files

- [index.html](…) (118 KB): the whole page in one file, the ground truth
- [design.md](…) (22 KB): tokens, layout, components and the reasoning
- [components.html](…) (74 KB): the components standalone
- [bundle.zip](…): all of the above
- 6 photographs beside index.html, credited in [PHOTOS.md](…)

## Use it

Read design.md first for the system, then the parts of index.html you need. With a shell: `npx wish-themes add erp-admin-dashboard`.
```

The file sizes are the point: they let an agent decide to download a 118 KB page to disk and read parts of it, instead of fetching it whole.

## 7. Registry contract

Written down here because the CLI in a user's `npx` cache and any third-party script depend on it.

- **Version.** `version` is `major.minor.patch`. A minor bump only adds fields or array entries. Removing or renaming a field, or changing what one means, is a major bump.
- **Readers must be tolerant.** Ignore unknown fields. Treat a missing optional field as empty. The CLI does this and warns when the major version is newer than it knows (`packages/cli/src/catalog.js`).
- **Load-bearing fields**, the ones the CLI reads and so the ones that cannot change inside 1.x:
  - top level: `version`, `themes[]`, `components[]`, `assets[]`, `skills[]`
  - theme: `slug`, `title`, `category`, `group`, `tags`, `description`, `date`, `backlogId`, `files.html`, `files.components`, `files.design`, `files.media[]` of `{ name, url }`
  - component: `slug`, `title`, `group`, `tags`, `description`, `preview`, `date`, `backlogId`, `files[]` of `{ name, url }`
  - asset: `slug`, `title`, `kind`, `format`, `group`, `tags`, `description`, `preview`, `date`, `backlogId`, `files[]` of `{ name, url, format }`
  - skill: `slug`, `title`, `description`, `files[]`
- **URLs.** Every URL is absolute. A published slug does not change; if one must, the old URL redirects. File names inside a bundle are plain names (letters, digits, `.`, `-`, `_`): the CLI refuses anything else before it downloads.
- **History.** 1.0 themes only. 1.1 components, assets, skills. 1.2 `files.media`. 1.3 asset `format` and per-file `format`.
- **A major bump**, if it ever comes, ships at a new path and leaves `/registry.json` serving the last 1.x for at least 90 days, because an installed CLI cannot be updated from the server side.

`npm run check` already fails when the built registry does not match the 1.3 shape.

## 8. The skill

A copied `SKILL.md` never updates, so it holds only what stays true:

- what a theme, a component and an asset are, and how to use each well (the larger part of the file, and the part with lasting value);
- one entry URL, `/llms.txt`, which carries the current routing and says whether the CLI is live;
- no hard-coded list of registry fields beyond the few needed to query it, and no command that might not exist yet.

When the CLI is published, the routing line in `/llms.txt` changes and every installed skill follows it without being reinstalled.

## 9. Order of work

| Step | Who | Why this order |
|---|---|---|
| 1. Publish `wish-themes` to npm and set `CLI_PUBLISHED = true` | Owner | Closes the unclaimed-name risk and opens the cheapest path. Nothing else depends on it, and it is the only step that removes a real hazard. |
| 2. Item `.md` pages, `rel="alternate"` links, registry `bytes` and `markdown` fields (registry 1.4) | Atlas | Additive. Nothing that exists changes. |
| 3. Compact `/llms.txt` with the 30 KB check | Atlas | Only after step 2, because the item lines need the `.md` pages to link to. This is the one step that changes an existing public file. |
| 4. Point the skill's fetch-only path at the item pages | Atlas | After step 3 has been live for a release. |

## 10. Not building

- **An MCP server or a hosted search API.** The site is static and has no server to run one on. The CLI already gives shell agents ranked search, and a fetch-only agent could not use MCP without the user configuring it. Worth revisiting if agents with MCP but no shell become the common client.
- **`llms-full.txt`.** See section 5.
- **A registry split per item or paginated.** The CLI ranks locally and needs the whole catalog; 126 KB is 15 KB over the wire. Revisit near 1 MB.
- **Telemetry, auth, update checks in the CLI.** Unchanged from the CLI's own design.
