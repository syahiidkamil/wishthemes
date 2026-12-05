# wishthemes

Free, open-source interface designs your AI coding agent can read and rebuild
in your stack, from [Wish Themes](https://wishthemes.com): whole pages and
apps, UI components, and SVG and raster assets.

Every theme is a single `index.html` (no build step, no framework) plus a
`design.md` that explains the design system: tokens, layout, components and
the reasoning behind them.

```sh
npx wishthemes init
```

That installs a small skill into your project. From then on you can ask your
agent for a design in plain words ("find a Wish Themes CRM dashboard and
rebuild it in our stack") and it knows how to find one, read it without
filling its context, and build it.

Node 18.3 or newer. No dependencies, no telemetry, no update checks, and no
command ever asks a question, so an agent can run all of them.

## A session

```sh
npx wishthemes init                                # once per project
npx wishthemes find "crm dashboard"                # ranked matches
npx wishthemes show crm-dashboard                  # its files, sizes, reading order
npx wishthemes show crm-dashboard design.md        # print the spec, write nothing
npx wishthemes add crm-dashboard                   # files into ./wishthemes/crm-dashboard/
```

## Commands

### `init`

Installs the Wish Themes skill, one `SKILL.md`, where your agent looks for
skills.

| Your project has | The skill goes to | Read by |
|---|---|---|
| a `.claude` folder or `CLAUDE.md` | `.claude/skills/wishthemes/` | Claude Code |
| `AGENTS.md`, or a `.agents`, `.codex`, `.cursor`, `.gemini` or `.opencode` folder | `.agents/skills/wishthemes/` | Codex, Cursor, Gemini CLI, GitHub Copilot, OpenCode and other agents that read that folder |
| neither | both | delete the one your agent does not read |

```console
$ npx wishthemes init
.agents/skills/wishthemes/SKILL.md  installed
```

Run it again to update the skill: the file is replaced when it has changed,
and the line says `installed`, `updated` or `unchanged`.

Options: `--agent claude|universal|all` chooses instead of detecting,
`--global` installs for every project (`~/.claude/skills/wishthemes/` and
`~/.agents/skills/wishthemes/`), `--dir <path>` installs into exactly that
folder, `--json`.

### `find <what you need>`

Ranks published and planned themes, components and assets with the same search
the website uses: synonyms ("login" also finds auth and sign-in), field
weighting and typo tolerance. Each match has its description under it.

```console
$ npx wishthemes find "crm dashboard" --limit 2
published  crm-dashboard  theme  Ferrule CRM: CRM Dashboard  dashboards/business-ops
    A sales CRM for a small account team, on white with one cobalt accent. ...
planned    T135           theme  POS dashboard               dashboards/business-ops  tier 1
    A register-friendly sales screen with orders, shifts, and daily totals.
```

Columns: status, id, kind, title, group, tier. `published` items can be added
today; `planned` ones are on the roadmap and can be wished for.

Options: `--limit <n>` (default 10, `0` for all), `--published`, `--planned`,
`--json`. `search` is the same command.

### `show <slug> [file]`

Without a file, prints the item's card: a short markdown page that lists every
file with its size, what it is for and the order to read them in.

```console
$ npx wishthemes show crm-dashboard
# Ferrule CRM: CRM Dashboard
...
| File | Size | What it is |
|---|---|---|
| design.md | 24 KB, about 6k tokens | The spec ... Read it first, whole. |
| index.html | 187 KB, about 47k tokens | The design itself ... Too large to read whole ... |
```

With a file, prints that one text file and writes nothing, for when the spec
is all you need:

```sh
npx wishthemes show crm-dashboard design.md
```

A file over 48 KB is refused unless you pass `--force`, because printing it
costs more context than reading it in parts from disk. Every spec fits; a
theme's `index.html` does not, so use `add` for that. Images are never
printed. `info` is the same command.

### `add <slug>`

Downloads a published item into your project.

| Kind | Files | Goes to |
|---|---|---|
| theme | `index.html`, `components.html`, `design.md`, plus its photos and `PHOTOS.md` when it has them | `./wishthemes/<slug>/` |
| component | `index.html`, `component.md` | `./wishthemes/<slug>/` |
| asset | its SVG or raster files and `usage.md` | `./wishthemes/<slug>/` |

```console
$ npx wishthemes add crm-dashboard
wishthemes/crm-dashboard/index.html
wishthemes/crm-dashboard/components.html
wishthemes/crm-dashboard/design.md
...
Added theme crm-dashboard. Read design.md first (24 KB, about 6k tokens). Then index.html is the design itself; it is 187 KB, about 47k tokens, so read it in parts, the :root tokens first.
```

- `--dir <path>` installs into exactly that folder instead.
- Existing files are never overwritten unless you pass `--force`.
- Themes with photographs also get their `photo-*.webp` files and a
  `PHOTOS.md` with each photo's credit and licence, flat beside `index.html`,
  which loads them by relative path. Keep `PHOTOS.md` with the photos: they
  are not MIT, and some licences (CC BY) require the credit to travel with
  them.
- A backlog id works too: when a published item fulfils a backlog item,
  `add <backlog id>` (for example `add T132`) installs that item.
- Adding a planned item exits with code 4 and prints the link to wish for it.

### `list [group]`

Without a group, prints every group with its published and planned counts.
With one, lists its items. A group is a path prefix (`marketing`,
`dashboards/business-ops`, `components/inputs`, `assets/decorative`) or a kind
(`themes`, `components`, `assets`, `skills`).

```sh
npx wishthemes list
npx wishthemes list dashboards --published
```

### `wish "<idea>"`

Prints a GitHub issue link with the wish form already filled in, and opens it
when you run it in a terminal. Nothing is posted until you submit the form.
Upvotes on wishes decide what gets built next.

```sh
npx wishthemes wish "Dark pricing page with a feature comparison table"
```

## For AI agents

The CLI is made to be called by an agent. It is the cheapest way for an agent
with a shell to use the catalog, because it says what a file costs before the
file is read: a search answers in a few KB, a card in 2 KB to 5 KB, and `add`
puts a theme's files on disk without the agent reading them first (a theme's
`index.html` is often over 100 KB).

- `--json` on every command prints one JSON document to stdout. Warnings and
  hints go to stderr.
- Plain output is space-aligned columns with no colour when piped (colour only
  on a terminal, and never with `NO_COLOR` set).
- Exit codes: `0` ok, `1` error (network, filesystem, refused overwrite),
  `2` bad usage, `3` not found, `4` planned but not published yet.
- Never interactive, never opens a browser unless stdout is a terminal.

## Options

| Option | What it does |
|---|---|
| `--json` | Machine-readable output |
| `--registry <url>` | Use another site origin, such as a local preview at `http://localhost:4321`. Also `WISHTHEMES_REGISTRY`. |
| `--no-cache` | Fetch fresh data instead of reading the local cache |
| `-h`, `--help` | Help, also per command: `wishthemes add --help` |
| `-v`, `--version` | Print the version |

## Cache and offline use

`find`, `list` and `show` read `/registry.json` and `/backlog.json` and keep
them for 10 minutes in `~/.cache/wishthemes/` (or `$XDG_CACHE_HOME/wishthemes`,
or `%LOCALAPPDATA%\wishthemes\Cache` on Windows). When the site cannot be
reached, the last cached copy is used with a warning, so search keeps working
offline. `add`, `init` and `show` with a file need the network.

Environment overrides: `WISHTHEMES_CACHE_DIR` (folder), `WISHTHEMES_CACHE_TTL`
(seconds).

## Safety

`add` and `init` write only inside their target folder. File names from the
registry must be plain names (letters, digits, `.`, `-`, `_`); anything with a
path separator or `..` is refused before any download. `add` downloads every
file before it writes any, so a failed run leaves nothing half-installed.

## License

MIT. The themes, components and assets are MIT too: use them in personal and
commercial work. Photographs inside a theme keep their own licences, listed in
its `PHOTOS.md`. Source: [github.com/syahiidkamil/wishthemes](https://github.com/syahiidkamil/wishthemes).
