# wishthemes CLI: design

**Status:** built, tested and packed in `packages/cli/` (version 0.1.0), **not published to npm** · **First written:** 2026-07-18 · **Redesigned:** 2026-12-05

Usage is in [`packages/cli/README.md`](../../packages/cli/README.md), which ships as the npm page. This file records why the CLI is shaped the way it is. Its place among the other agent surfaces is in [`agent-surface.md`](agent-surface.md).

## What it is for

The CLI is the context-cheap route for a coding agent that has a shell. It follows the rule of the whole agent surface: say what a file costs before it is read. A search answers in a few KB where the registry is 147 KB, `show` prints a card of 2 KB to 5 KB with every file's size, and `add` writes a theme's files to disk without the agent reading them. People can use it too, but agents are the first caller, which is why no command ever asks a question.

## Package

- **npm name:** `wishthemes`, the same as the command, the skill and its folder. Unclaimed on 2026-12-05. Publishing is the owner's step; after it, set `CLI_PUBLISHED = true` in `src/config/site.ts`.
- **One package.** An earlier plan had `wish-themes` with `wishthemes` as an alias. npm blocks names that differ only by punctuation, and one name is easier to say to an agent.
- **bin:** `wishthemes` · **Runtime:** Node 18.3 or newer (built-in `fetch`), zero runtime dependencies.
- `prepublishOnly` runs the search parity check and the tests, so a stale search build cannot be published.
- The repository root package is `wishthemes-site`, private, so `npm publish` from the wrong folder cannot ship the site.

## Commands

In the order a session uses them, which is the order `--help` lists them.

| Command | What it does | Why it is shaped this way |
|---|---|---|
| `init` | Installs the skill where the project's agent looks: `.claude/skills/wishthemes/` and/or `.agents/skills/wishthemes/`, chosen by what the project contains; both when nothing is detected. `--agent claude\|universal\|all`, `--global`, `--dir`. A second run updates. | `init` is the name people and agents already guess for "set this project up". It detects instead of asking because an agent cannot answer a prompt. |
| `find <need>` (alias `search`) | Ranks published and planned items. Each match is one row with its description under it. `--limit` (default 10), `--published`, `--planned`. | The description is what lets a reader choose without a second command per candidate. |
| `show <slug>` (alias `info`) | The item's card, fetched from the registry's `markdown` URL. Falls back to a summary built from the registry entry. | One renderer, on the site, so a fetch-only agent and a shell agent read the same text. |
| `show <slug> <file>` | Prints one text file and writes nothing. Refuses images, and text over 48 KB unless `--force`. | Every spec fits under the limit; no theme `index.html` does. Printing one would spend the reader's context on a single command, so the refusal names `add` instead. When the registry gives the size, it refuses before fetching. |
| `add <slug>` | Downloads a published item into `./wishthemes/<slug>/`. `--dir`, `--force`. Its closing note names the spec to read first and the sizes. | Files on disk can be searched and read in parts. |
| `list [group]` (alias `ls`) | The catalog tree with published and planned counts, or one group's items. | |
| `wish "<idea>"` | Prints a prefilled GitHub wish link; opens it only on a terminal. | |

Every command takes `--json` (one JSON document on stdout, warnings on stderr), `--registry <url>` (also `WISHTHEMES_REGISTRY`) and `--no-cache`.

Exit codes are part of the contract for agents: `0` ok, `1` error, `2` bad usage, `3` not found, `4` planned but not published.

The old names `search` and `info` still work. Nothing printed them publicly before the rename, but they cost nothing to keep.

## Data flow

- `find`, `list` and `show` read `/registry.json` (published) and `/backlog.json` (planned), cached for 10 minutes in `~/.cache/wishthemes/` (XDG and Windows equivalents). If the site cannot be reached, the last cached copy is used with a warning.
- The registry is read tolerantly (`src/catalog.js`): unknown fields are ignored, missing ones default, older versions still work (without `markdown`, `show` prints its own summary; without `bytes`, the size guard measures after fetching), and a newer major version prints a warning that points at `wishthemes@latest`. The fields it depends on are listed in `agent-surface.md`, section 7.
- `find` uses the same ranking module as the website, `src/scripts/catalog-search.ts` (query expansion by concept, field-weighted BM25, trigram typo tolerance). `scripts/build-search.mjs` compiles it into `src/generated/catalog-search.js`, and a parity test fails if the two drift. One search, two surfaces.
- `add` and `init` check every file name before the first download: plain names only (letters, digits, `.`, `-`, `_`), so registry data cannot write outside the target folder. `add` downloads every file before it writes any and does not overwrite without `--force`. `init` replaces a file only when its bytes differ.

## Tests

`npm --prefix packages/cli test` runs the suite against a local fixture server (no network). `test/agent.test.js` covers the session commands: where `init` writes for each kind of project, its update states, `--global` under a temporary home folder, the hostile file name, `find` output, the card, the summary fallback, the print guard with and without a size in the registry, and what `add` says to read next.

## Not building

- An interactive picker or any prompt. Plain flags and parseable stdout.
- Auth, telemetry, update checks.
- A card renderer of its own, or an MCP server (see `agent-surface.md`, section 9).
- A per-agent table of global skill folders. `--global` covers `~/.claude/skills/` and `~/.agents/skills/`; `--dir` covers the rest.
