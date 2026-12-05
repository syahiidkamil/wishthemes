# wish-themes CLI: design

**Status:** built and tested in `packages/cli/` (version 0.1.0, 57 tests), **not published to npm** · **First written:** 2026-07-18 · **Brought up to date:** 2026-12-05

Usage is in [`packages/cli/README.md`](../../packages/cli/README.md), which ships as the npm page. This file records why the CLI is shaped the way it is. Its place among the other agent surfaces is in [`agent-surface.md`](agent-surface.md).

## What it is for

The CLI is a catalog client. It is the context-cheap path for a coding agent that has a shell: a search answers in a few KB, where the registry it reads is over 120 KB, and `add` writes a theme's files to disk without the agent reading them (a theme's `index.html` is 100 KB at the median). People can use it too, but agents and scripts are first-class callers, which is why it is never interactive.

## Package

- **npm name:** `wish-themes`. Unclaimed on 2026-12-05 (`npm view wish-themes` returns 404). Publishing is the owner's step; after it, set `CLI_PUBLISHED = true` in `src/config/site.ts` and every "soon" label and "not on npm yet" sentence on the site, in `/llms.txt` and in the docs changes with it.
- **No alias package.** A second name (`wishthemes`) was planned as a forwarding alias. npm may refuse it as too similar, so no copy advertises it.
- **bin:** `wish-themes` · **Runtime:** Node 18.3 or newer (built-in `fetch`), zero runtime dependencies.
- `prepublishOnly` runs the search parity check and the tests, so a stale search build cannot be published.

Until the name is published, agent-facing text (`/llms.txt`, `SKILL.md`) does not print a runnable `npx wish-themes` command: an agent acts on what it reads, and the command would run whatever a stranger published under the name.

## Commands

| Command | What it does |
|---|---|
| `search <query>` (alias `find`) | Ranks published and planned items. `--limit`, `--published`, `--planned`. |
| `info <slug>` | One item: status, group, tags, files with URLs, photo count and credits, the install command or the wish link. |
| `add <slug>` | Downloads a published item into `./wishthemes/<slug>/` (a skill into `./.claude/skills/wish-themes/`). `--dir`, `--force`. A backlog id works when a published item fulfils it. |
| `list [group]` | The catalog tree with published and planned counts, or one group's items. |
| `wish "<idea>"` | Prints a prefilled GitHub wish link; opens it only on a terminal. |

Every command takes `--json` (one JSON document on stdout, warnings on stderr), `--registry <url>` (also `WISH_THEMES_REGISTRY`) and `--no-cache`.

Exit codes are part of the contract for agents: `0` ok, `1` error, `2` bad usage, `3` not found, `4` planned but not published.

## Data flow

- `search`, `list` and `info` read `/registry.json` (published) and `/backlog.json` (planned), cached for 10 minutes in `~/.cache/wish-themes/` (XDG and Windows equivalents). If the site cannot be reached, the last cached copy is used with a warning.
- The registry is read tolerantly (`src/catalog.js`): unknown fields are ignored, missing ones default, older versions (1.0 with themes only) still work, and a newer major version prints a warning that points at `wish-themes@latest`. The fields it depends on are listed in `agent-surface.md`, section 7.
- `search` uses the same ranking module as the website, `src/scripts/catalog-search.ts` (query expansion by concept, field-weighted BM25, trigram typo tolerance). `scripts/build-search.mjs` compiles it into `src/generated/catalog-search.js`, and a parity test fails if the two drift. One search, two surfaces.
- `add` downloads every file before it writes any, so a failed run leaves nothing half-installed. File names from the registry must be plain names (letters, digits, `.`, `-`, `_`); anything with a path separator or `..` is refused before any download. Existing files are not overwritten without `--force`.

## Repository

`packages/cli/` inside the site repository, sharing the search module through the small build step above. The site stays a plain Astro app; there is no workspace tooling until a second package needs it.

## Not building

- An interactive picker. Plain flags and parseable stdout.
- Auth, telemetry, update checks.
- New commands for the proposed item pages. The CLI reads the registry, which stays complete.
