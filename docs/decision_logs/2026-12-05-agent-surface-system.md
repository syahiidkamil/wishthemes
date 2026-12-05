# The agent surface as one system: a compact llms.txt, item pages, the registry, the CLI and a thin skill

Date: 2026-12-05
Status: proposed (the target design waits for the owner). Two corrections to public text shipped the same day and are marked "shipped" below.

Design: [`docs/design/agent-surface.md`](../design/agent-surface.md).

## Context

The owner asked what the llms.txt and CLI system should be. The pieces were built one at a time: the registry first, then llms.txt, the CLI and the skill. Each works, but nobody had decided which client is meant to use which piece, so they overlap and the cheapest one is not the default.

Measured on the build of 2026-12-05 (51 published items):

- `/llms.txt` is 34 KB (about 8.8k tokens) and grows about 650 bytes per item. Themes alone are 19.5 KB of it.
- `/registry.json` is 126 KB (about 32k tokens). The skill told every agent to fetch it first.
- The CLI answers `search --json --limit 3` in 3.7 KB and `info --json` in 1.7 KB, and `add` writes files to disk without reading them. It is not on npm.
- A theme's `index.html` is 55 to 248 KB, median 101 KB. Nothing tells an agent that before it fetches one.
- `npm view wish-themes` returns 404: the package name is unclaimed.
- llmstxt.org v2.1, read the same day: the file should stay "small enough to fit in context. The detail lives behind the links"; pages should offer a markdown version at the same URL with `.md` appended, discoverable through `rel="alternate" type="text/markdown"`; it defines no `llms-full.txt`.

## Options

| | Option | For | Against |
|---|---|---|---|
| A | Keep it as it is | No work. One fetch of llms.txt gives an agent every file link. | llms.txt passes 200 KB at 300 items. The skill's first step costs 32k tokens. No contract. |
| B | Layers: llms.txt as a compact index, a markdown page per item, the registry for programs, the CLI for shells, a thin skill | Each client gets a path sized for it. Follows the llms.txt spec as written. All generated from one source, so nothing to keep in step by hand. | A fetch-only agent makes two small fetches instead of one large one. One existing public file (llms.txt) changes shape. |
| C | An MCP server or a hosted search endpoint | Ranked search for agents without a shell. | The site is static; this needs a server, uptime and abuse handling for a free project. A fetch-only agent cannot use MCP unless its user configures it. |
| D | `llms-full.txt` with everything inline | A known convention on documentation sites. | Not in the spec. It is the registry again, as prose, and grows the same way. |
| E | Split the registry per item or paginate it | Smaller fetches for programs. | The CLI ranks locally and needs the whole catalog. The file is 15 KB gzipped; programs do not pay for context. |

## Decision (proposed)

**B.** The table of surfaces, budgets and the routing rule are in the design doc. In short:

1. `/llms.txt` becomes an index: one line per item (title, link to its markdown page, first sentence), about 14 KB for today's catalog (12 KB of item lines), with a 30 KB limit enforced by `npm run check`.
2. Each item gets a markdown page at its own URL plus `.md`, about 1.5 KB, listing its files with their sizes.
3. `/registry.json` stays the complete data for programs. Its rule is written down: additive inside 1.x, tolerant readers, a named list of load-bearing fields.
4. The CLI is the default for any agent with a shell, once it is on npm.
5. The skill keeps the "how to use it well" guidance and one entry URL, and leaves the routing to `/llms.txt`, because a copied skill never updates.

**Shipped on 2026-12-05, because they correct public text and change no data:**

- The skill's "Find one" step starts at `/llms.txt` (34 KB) instead of the registry (126 KB), and tells an agent with a shell to query the registry with a command instead of reading it whole.
- While `CLI_PUBLISHED` is false, `/llms.txt` and `SKILL.md` no longer print a runnable `npx wish-themes` command. An agent reads those files and acts on them; with the npm name unclaimed, the command would run whatever a stranger published there.
- The ready-made agent prompt on the home page and in the README points at `/llms.txt` instead of the registry.

## Consequences

- **Blast radius of the proposed change:** only `/llms.txt` changes shape. Its item lines keep the same `- [title](url): description` form, so anything that parses it as a link list still works; the per-item file links move one fetch away. The registry, the backlog and every file URL are untouched.
- **Reversibility:** every surface is generated, so going back is reverting one endpoint file.
- **Maintenance:** two more endpoint files and one more check. No hand-written content is added.
- **Order:** item pages first (additive), then the compact index, so there is never a moment when the index links to pages that do not exist.

## Tried to refute it

- *"Two fetches are worse than one."* For a fetch-only agent the proposed path is about 14 KB plus 1.5 KB before the item's own files, against 34 KB today. It is cheaper even before the catalog grows, and the item page adds file sizes the agent does not have today.
- *"Nobody reads llms.txt."* Unknown: the site has no analytics I could check. That is the reason to keep every surface generated and cheap instead of building a server (option C) for readers that may not exist.
- *"The skill should carry the CLI commands so agents use them."* A skill copied today would carry them into a time when they may point at someone else's package, or miss them once they are live. Routing through `/llms.txt` is right in both cases.
- *"A 30 KB limit will fail the build one day."* That is its purpose: the split into per-type index pages is then made deliberately. The limit is reached near 110 items at today's line length.

## Open, for the owner

1. Approve the target design, or change it.
2. Publish `wish-themes` to npm. This is the only step that removes a real hazard, and it does not depend on the rest. The home page and each theme page show `npx wish-themes …` to people today with a "soon" label.
