# The agent surface: index, cards, registry, CLI and skill as one system

**Status:** built and live on the site, except the CLI, which is built, tested and packed but **not published to npm** (the owner's step). · **Date:** 2026-12-05

Decision records: [`2026-12-05-agent-surface-redesign.md`](../decision_logs/2026-12-05-agent-surface-redesign.md) (this design) and [`2026-12-05-agent-surface-system.md`](../decision_logs/2026-12-05-agent-surface-system.md) (the audit that led to it). CLI internals: [`cli.md`](cli.md).

## 1. The one rule

**The agent's context is the scarce resource, so every step tells the reader what the next file costs before it is read.**

A theme's `index.html` runs from 56 KB to 254 KB (median 103 KB). An agent that fetches one whole has spent about 25k tokens at the median before it writes a line. Everything below follows from keeping that from happening by accident: a small index, a small card per item with file sizes, a command that refuses to print a large file, and a skill that says to read the page in parts.

## 2. Who reads it

| Client | What it can do | What it gets |
|---|---|---|
| Fetch-only agent (a chat assistant with a fetch tool) | Read one URL at a time into its context | `/llms.txt` (the index), then one card, then only the files the card names |
| Coding agent with a shell (Claude Code, Codex, Cursor) | Run commands, write files | The CLI: `find`, `show`, `add`. Files go to disk, where they can be searched and read in parts |
| Program (the CLI itself, a script) | Parse JSON | `/registry.json`, complete and versioned |
| Agent with the skill installed | Follows a `SKILL.md` copied once | Instructions that stay true: how to use an item well, and a live check for the route that depends on npm |

People are not a client of this surface. They get the visual catalog; the landing page keeps these files in one de-emphasized block.

## 3. The surfaces

Everything is generated at build time from the content collections through `loadCatalog()` (`src/lib/catalog.ts`). Only `SKILL.md` is written by hand.

```mermaid
flowchart TD
  C[Content collections<br/>themes, components, assets, backlog] --> L[loadCatalog at build]
  L --> H[Pages for people<br/>/catalog, /themes/slug]
  L --> I["/llms.txt<br/>index, one line per item"]
  L --> M["/themes/slug.md and siblings<br/>the card: files, sizes, reading order"]
  L --> R["/registry.json 1.4<br/>complete data with bytes and markdown"]
  L --> P["/planned.md and /backlog.json<br/>planned items"]
  L --> F[Item files and ZIP bundles]
  S[skills/wishthemes/SKILL.md] --> K["/skills/wishthemes/SKILL.md"]

  I --> M --> F
  R --> CLI[wishthemes CLI]
  P --> CLI
  CLI -- "show prints" --> M
  CLI -- "add writes" --> F
  CLI -- "init installs" --> K

  FA([Fetch-only agent]) --> I
  SA([Agent with a shell]) --> CLI
  PR([Program]) --> R
  H -. "link rel=alternate" .-> M
```

| Surface | Source | Size (51 items) | Job |
|---|---|---|---|
| `/llms.txt` | `src/pages/llms.txt.ts` | 20 KB, limit 30 KB | The index. What the catalog is, how to use the file, which tools are live, then one line per published item linking its card |
| `/themes/<slug>.md`, `/components/<slug>.md`, `/assets/<slug>.md` | `src/lib/itemCard.ts` | 1.9 to 7.5 KB each (theme cards 3.1 to 5.5 KB; their What is inside sections run 400 to 545 bytes, median 475) | The card. One item: its files in reading order with size and token estimate, photographs and their licence, how to get the files, how to use them |
| `/registry.json` 1.4 | `src/pages/registry.json.ts` | 147 KB | Every published item with absolute URLs, `bytes` per file and `markdown` (the card) |
| `/planned.md` | `src/pages/planned.md.ts` | 13 KB | Every planned item, one line, for an agent that cannot run the CLI |
| `/backlog.json` | `src/pages/backlog.json.ts` | 57 KB | The planned items as JSON, read by the CLI |
| `/skills/wishthemes/SKILL.md` | `skills/wishthemes/SKILL.md` | 6 KB | How to find an item, read it cheaply and rebuild it well |
| `wishthemes` CLI | `packages/cli/` | each default output under 5 KB | `init`, `find`, `show`, `add`, `list`, `wish` |

## 4. The three routes

The same routing is in `/llms.txt` and in the skill, so an agent finds it whichever way it arrives.

1. **It can run commands and the CLI is published:** `find "<need>"`, `show <slug>` (the card), then `show <slug> design.md` when the spec is enough or `add <slug>` to put the files on disk.
2. **It can only fetch:** `/llms.txt`, one card, then the files the card names, spec first.
3. **It is a program:** `/registry.json`, queried, not read whole.

A planned item is never presented as available. `find` marks it, `add` and `show <slug> <file>` exit with code 4 and print the wish link, and a fetch-only agent is sent to `/planned.md`.

## 5. `/llms.txt`

llmstxt.org shape: an H1, a blockquote summary, free text, then H2 sections of `- [name](url): notes` lines.

- **It links cards, never design files.** The old file carried four file links per item and was 34 KB at 51 items.
- **Size is a budget.** `LLMS_TXT_MAX_BYTES` is 30 KB. While the file fits in 28 KB each line carries the item's whole description, because the description is what the agent chooses by. Past that, every line falls back to its first sentence automatically. Past that, a kind moves to its own index, `/llms/<kind>.txt` (assets first, then components, then themes), and `/llms.txt` links it in that kind's section. The three kind indexes are always built, so their URLs hold. Each file has the same 30 KB limit, and `npm run check` fails when one is over; a kind index that outgrows it is the next deliberate fix. This happened at 100 items (2026-12-05): assets moved out. Decision: `docs/decision_logs/2026-12-05-llms-split.md`.
- **It says whether the CLI is live.** The Tools section shows the commands only when `CLI_PUBLISHED` is true. Otherwise it says the package is not published and that a package of that name on npm is not from Wish Themes.
- **No `llms-full.txt`.** A single file with everything is what the registry already is.

## 6. The card

One renderer (`src/lib/itemCard.ts`) writes the card for a theme, a component and an asset. The human page links it with `<link rel="alternate" type="text/markdown">`. With Astro's directory format the human page is `dist/themes/<slug>/index.html` and the card is `dist/themes/<slug>.md`, so the two do not collide; the host serves `.md` as `text/markdown`.

What a card holds, in this order:

1. Title, description, kind, slug, tags, the page for people, the licence.
2. **What is inside**, from the theme's `inside` block (required in the schema): the who-it-suits line (the first paragraph of the body), then the unit with its count and the part names only (`- Views (5): Deals, Contacts, ...`), the colour scheme and what is not included. The per-part descriptions stay on the human page; the agent reads the parts in `index.html`. `INSIDE_CARD_MAX_BYTES` (900) caps the section and `npm run check` asserts it.
3. **Files, in reading order**, as a table: name with its URL, size and token estimate (4 bytes per token, text files only), and what the file is for. The spec is first. A theme's `index.html` row says it is too large to read whole and how to read it in parts.
4. Photographs, when the theme has them: count, total size, and that they are not MIT, with the link to `PHOTOS.md`. Past 12 photographs the card gives the address pattern instead of one line each, so a shop with 50 packshots stays under the size limit.
5. How to get the files (links, `bundle.zip`, and the CLI commands once it is published).
6. How to use the item, in three steps. For a theme, step 1 names the `design.md` headings "Do and don't" and "Adaptation boundaries" when the file has them (read from the file, so a theme without them gets no pointer) and says to treat them as constraints.

`inside` is page and card only: it is not in `/registry.json` fields, `/llms.txt` or the CLI output beyond the card text itself.

The CLI's `show <slug>` prints this same text, fetched from the registry's `markdown` URL. One renderer means a fetch-only agent and a shell agent read the same thing.

## 7. Registry contract

Written down because the CLI in a user's `npx` cache and any third-party script depend on it.

- **Version.** `version` is `major.minor.patch`. A minor bump only adds fields or array entries. Removing or renaming a field, or changing what one means, is a major bump.
- **Readers must be tolerant.** Ignore unknown fields. Treat a missing optional field as empty. The CLI does this (a 1.3 registry without `bytes` or `markdown` still works: `show` prints a summary built from the entry, and the size guard measures after fetching) and warns when the major version is newer than it knows.
- **Load-bearing fields**, the ones the CLI reads and so the ones that cannot change inside 1.x:
  - top level: `version`, `themes[]`, `components[]`, `assets[]`, `skills[]`
  - theme: `slug`, `title`, `category`, `group`, `tags`, `description`, `date`, `backlogId`, `markdown`, `files.html`, `files.components`, `files.design`, `files.bytes` (`html`, `components`, `design`, `thumbnail`), `files.media[]` of `{ name, url, bytes }`
  - component: `slug`, `title`, `group`, `tags`, `description`, `preview`, `date`, `backlogId`, `markdown`, `files[]` of `{ name, url, bytes }`
  - asset: `slug`, `title`, `kind`, `format`, `group`, `tags`, `description`, `preview`, `date`, `backlogId`, `markdown`, `files[]` of `{ name, url, format, bytes }`
  - skill: `slug`, `title`, `description`, `files[]` of `{ name, url, bytes }`
- **URLs.** Every URL is absolute. A published slug does not change; if one must, the old URL keeps serving (as `/skills/design-skill/SKILL.md` does). File names inside a bundle are plain names (letters, digits, `.`, `-`, `_`): the CLI refuses anything else before it downloads.
- **History.** 1.0 themes only. 1.1 components, assets, skills. 1.2 `files.media`. 1.3 asset `format` and per-file `format`. 1.4 `markdown` on every item and `bytes` on every file.
- **A major bump**, if it ever comes, ships at a new path and leaves `/registry.json` serving the last 1.x for at least 90 days, because an installed CLI cannot be updated from the server side.

`npm run check` fails when the built registry does not match the 1.4 shape, when a stated size differs from the built file, or when a `markdown` URL has no built card.

## 8. The skill

Named `wishthemes`, the same as its folder and the package. A copied `SKILL.md` never updates, so it holds what stays true:

- what a theme, a component and an asset are, and how to use each well (the larger part, and the part with lasting value);
- the context rule: read the card first, the spec whole, the page in parts;
- the routes from section 4.

**The one thing that changes is whether the CLI is on npm**, and the skill cannot know that. So it does not say. It tells the agent to check once:

```sh
curl -s https://wishthemes.com/llms.txt | grep -c "wishthemes find"
```

`/llms.txt` contains that phrase exactly when `CLI_PUBLISHED` is true. A count of 0 sends the agent to the fetch route and warns that a package of that name is not from Wish Themes. This keeps one skill text before and after publishing, and it means no agent runs `npx wishthemes` while the name is unclaimed. `npm run check` asserts both halves: the skill's first runnable command comes after the check, and the phrase is in `/llms.txt` only when the flag is true.

### Where the skill is installed

`wishthemes init` writes it where the project's agent looks:

| Folder | Agents | Detected by |
|---|---|---|
| `.claude/skills/wishthemes/` | Claude Code | a `.claude` folder or `CLAUDE.md` |
| `.agents/skills/wishthemes/` | Codex, Cursor, Gemini CLI, GitHub Copilot, OpenCode, Cline, Amp and others that read the shared folder | `AGENTS.md`, `.agents`, `.codex`, `.cursor`, `.gemini`, `.opencode`, `.github/copilot-instructions.md` |

When neither is detected it writes both and says to delete the one not needed. `--agent claude|universal|all` chooses explicitly, `--global` installs under the home folder, `--dir` names any folder. It never prompts, so an agent can run it. Running it again updates the file and reports `installed`, `updated` or `unchanged`.

## 9. Not building

- **An MCP server.** Its tool definitions cost context in every session of every project it is configured in, whether or not a design is wanted. A skill costs one line of description until it is used. The site is also static, with no server to run one on. Worth revisiting if agents with MCP but no shell become the common client.
- **`llms-full.txt`.** See section 5.
- **A second card renderer in the CLI.** `show` prints the site's card.
- **A registry split per item or paginated.** The CLI ranks locally and needs the whole catalog; 147 KB is under 20 KB over the wire. Revisit near 1 MB.
- **Telemetry, auth, update checks, prompts in the CLI.**

## 10. What changes on publish day

Publishing is the owner's step ([`packages/PUBLISHING.md`](../../packages/PUBLISHING.md)). After `npm publish`, set `CLI_PUBLISHED = true` in `src/config/site.ts` and deploy. That one flag changes the Tools line of `/llms.txt` (which is what every installed skill checks), adds the commands to every card, and removes the "soon" labels on the pages for people. Nothing else needs editing.
