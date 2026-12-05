# Agent surface redesign: one name, cards, and a CLI built around context cost

**Date:** 2026-12-05 · **Status:** built and deployed; the npm publish is the owner's step · **Design:** [`docs/design/agent-surface.md`](../design/agent-surface.md), [`docs/design/cli.md`](../design/cli.md)

Follows [`2026-12-05-agent-surface-system.md`](2026-12-05-agent-surface-system.md), which audited the surface and proposed a target. The owner then asked for the agent interaction to be redesigned with a free hand on command names, and for the package to be called `wishthemes`.

## The rule everything follows

An agent's context is the scarce resource. A theme's `index.html` is 56 KB to 254 KB, so one careless fetch costs more than the rest of a task. Every step of the surface therefore says what the next file costs before it is read.

## Decisions

| Decision | Chosen | Rejected, and why |
|---|---|---|
| Package and command name | `wishthemes`, one package; the alias package is deleted; the site's root package is `wishthemes-site` and private | `wish-themes` with a `wishthemes` alias: the owner chose the single word, and npm blocks names that differ only by punctuation. Leaving the root package named `wishthemes`: `npm publish` from the wrong folder would have shipped the website. |
| The onboarding command | `init` | `add-skill`, `onboard`, `setup`: `init` is what people and agents already guess for "set this project up". Keeping only `add <skill-slug>`: it needs the slug to be known and wrote to one agent's folder. |
| Where `init` writes | `.claude/skills/wishthemes/` and/or `.agents/skills/wishthemes/`, chosen by markers in the project; both when nothing is detected | One fixed folder: Claude Code does not read `.agents/skills`, and the others do not read `.claude/skills`. A table of every agent's own folder: about thirty agents, and it would be stale within months; `--dir` covers the rest. Asking the user: an agent cannot answer a prompt. |
| Search and detail command names | `find` and `show`; `search` and `info` stay as aliases | Dropping the old names: nothing was published, but they cost nothing to keep. |
| What `show` prints | The site's card, fetched from the registry's `markdown` URL, with a registry-built summary as the fallback | A second renderer in the CLI: two texts to keep in step, and a fetch-only agent would read something different from a shell agent. |
| Reading one file from the shell | `show <slug> <file>` prints a text file and writes nothing; it refuses images, and text over 48 KB without `--force` | Printing anything asked for: `show <slug> index.html` would put up to 64k tokens into the context in one command. No file argument at all: a rebuild often needs only the spec, and `add` would write six files to read one. |
| The per-item page | A markdown card at `/themes/<slug>.md` (and siblings) with files in reading order, sizes and token estimates | Only the registry: 147 KB to learn about one item. File links in `/llms.txt` (the old shape): 34 KB and growing by 650 bytes per item. |
| `/llms.txt` | Index of cards under a 30 KB limit; whole descriptions while it fits in 28 KB, first sentences after, a failing check after that | A fixed first-sentence line from day one: the description is what an agent chooses by, and at 51 items the whole thing is 20 KB. `llms-full.txt`: the registry already is that. |
| Planned items for a fetch-only agent | `/planned.md`, one line per item (13 KB) | Sending it to `backlog.json` (57 KB of JSON). |
| Sizes in the registry | 1.4 adds `bytes` to every file and `markdown` to every item; `npm run check` compares each size with the built file | Sizes only on the card: the CLI needs them to refuse a large file before fetching it. |
| The skill before and after publish day | One text. It gates the CLI behind `curl -s https://wishthemes.com/llms.txt \| grep -c "wishthemes find"`, a phrase `/llms.txt` contains only when `CLI_PUBLISHED` is true | Two skill variants, or rewriting the skill on publish day: a copied `SKILL.md` never updates. Printing `npx wishthemes` unconditionally: until the owner publishes, that name on npm would be a stranger's package. |
| Skill name and URL | `wishthemes` (its folder, the package, the command); `/skills/design-skill/SKILL.md` keeps serving the same file | A redirect: the host is static. Keeping `design-skill`: the Agent Skills convention is that the folder name is the skill's name, and `wishthemes` is what a user will type to invoke it. |
| MCP server | Not built | Its tool definitions cost context in every session it is configured in; a skill costs one line until used. The site has no server to run one on. |

## Consequences

- **Blast radius.** `/llms.txt` changed shape (links cards, not files). Any agent holding an old copy still has working file links, since no file URL moved. The registry change is additive. The old skill URL still serves.
- **Reversibility.** Everything is generated; reverting the commit restores the old surface. The one thing that cannot be taken back is a published npm name, which is why publishing stays with the owner.
- **Maintenance.** The card renderer is one file. Sizes and the index limit are checked on every build, so they cannot drift quietly. The marker lists in `init` will need a new entry when a new agent becomes common.

## Tried to refute

- *"An agent will ignore the live check and run `npx wishthemes` anyway."* Possible for a careless agent, but the alternative (no command in the skill) leaves every installed skill unable to use the CLI after publishing. The window closes when the owner publishes; until then `/llms.txt`, the cards and the registry print no command at all, and a check enforces it.
- *"Writing to both folders when nothing is detected leaves litter."* It does, by one 6 KB file, and the output says which one to delete. The alternative is a skill installed where the agent never looks, which fails silently.
- *"48 KB is arbitrary."* It is a line between two measured groups: the largest spec is 30 KB, the smallest theme page 56 KB.

## Verified

CLI tests (72) against a local fixture server; `npm run check` (22 checks) on the build; the packed tarball installed into a scratch project and a whole session (`init`, `find`, `show`, `show <file>`, `add`) run against the local build. Not verified: `npx skills add syahiidkamil/wishthemes` (the third-party installer), so no page mentions it.
