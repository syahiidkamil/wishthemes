# wish-themes

Free, open-source themes your AI coding agent can read. Search the
[Wish Themes](https://wishthemes.com) catalog and drop a theme, a UI
component, an asset set (SVG or raster) or an agent skill straight into your project.

Every theme is a single `index.html` (no build step, no framework) plus a
`design.md` that explains the design system: tokens, layout, components and
the reasoning behind them. Hand `design.md` to Claude Code, Cursor, Codex or
any other agent and it can rebuild the design in your stack.

```sh
npx wish-themes search "crm dashboard"
npx wish-themes add inventory-warehouse-admin
```

Node 18.3 or newer. No dependencies, no telemetry, no update checks, no prompts.

## Commands

### `search <query>` (alias `find`)

Ranks published and planned themes, components and assets with the same
search the website uses:
synonyms ("login" also finds auth and sign-in), field weighting and typo
tolerance.

```console
$ npx wish-themes search "warehouse inventory"
published  inventory-warehouse-admin  theme  Morrow: Inventory Admin           admin/operations
planned    T098                       theme  Logistics / freight company site  marketing/industry       tier 3
planned    T135                       theme  POS dashboard                     dashboards/business-ops  tier 1
```

Columns: status, id, kind, title, group, tier. `published` items can be added
today; `planned` ones are on the roadmap and can be wished for.

Options: `--limit <n>` (default 10, `0` for all), `--published`, `--planned`, `--json`.

### `add <slug>`

Downloads a published item into your project. A slug is looked up in themes,
then components, then assets, then skills.

| Kind | Files | Goes to |
|---|---|---|
| theme | `index.html`, `components.html`, `design.md`, plus its photos and `PHOTOS.md` when it has them | `./wishthemes/<slug>/` |
| component | `index.html`, `component.md` | `./wishthemes/<slug>/` |
| asset | its SVG or raster files and `usage.md` | `./wishthemes/<slug>/` |
| skill | `SKILL.md` and any extra files | `./.claude/skills/wish-themes/` |

```console
$ npx wish-themes add inventory-warehouse-admin
wishthemes/inventory-warehouse-admin/index.html
wishthemes/inventory-warehouse-admin/components.html
wishthemes/inventory-warehouse-admin/design.md
Added theme inventory-warehouse-admin. Hand design.md to your agent, or open index.html in a browser.

$ npx wish-themes add design-skill
.claude/skills/wish-themes/SKILL.md
```

- `--dir <path>` installs into exactly that folder instead.
- Existing files are never overwritten unless you pass `--force`.
- Themes with photographs also get their `photo-*.webp` files and a
  `PHOTOS.md` with each photo's credit and licence, flat beside `index.html`,
  which loads them by relative path. Keep `PHOTOS.md` with the photos: some
  licences (CC BY) require the credit to travel with them.
- A backlog id works too: when a published item fulfils a backlog item, `add <backlog id>`
  (for example `add T003`) installs that item.
- Adding a planned item exits with code 4 and prints the link to wish for it.

### `list [group]`

Without a group, prints every group with its published and planned counts.
With one, lists its items. A group is a path prefix (`marketing`,
`dashboards/business-ops`, `components/inputs`, `assets/decorative`) or a kind
(`themes`, `components`, `assets`, `skills`).

```sh
npx wish-themes list
npx wish-themes list dashboards
npx wish-themes list components --published
npx wish-themes list assets/spot-vertical
```

### `info <slug>`

One item in detail: status, group, tags, description, files with their URLs,
the page or preview link, the photo count for a theme with photographs (and
where their credits are), and the install command (or the wish link for a
planned item).

```sh
npx wish-themes info inventory-warehouse-admin
npx wish-themes info T132 --json
```

### `wish "<idea>"`

Prints a GitHub issue link with the wish form already filled in, and opens it
when you run it in a terminal. Nothing is posted until you submit the form.
Upvotes on wishes decide what gets built next.

```sh
npx wish-themes wish "Dark pricing page with a feature comparison table"
```

## For AI agents

The CLI is built to be called by agents as much as by people. It is the
cheapest way for an agent with a shell to use the catalog: a search answers in
a few KB where the registry it reads is over 120 KB, and `add` puts a theme's
files on disk without the agent reading them first (a theme's `index.html` is
often over 100 KB).

- `--json` on `search`, `list`, `info`, `add` and `wish` prints one JSON
  document to stdout. Warnings and hints go to stderr.
- Plain output is space-aligned columns with no colour when piped
  (colour only on a terminal, and never with `NO_COLOR` set).
- Exit codes: `0` ok, `1` error (network, filesystem, refused overwrite),
  `2` bad usage, `3` not found, `4` planned but not published yet.
- Never interactive, never opens a browser unless stdout is a terminal.

A typical agent flow:

```sh
npx wish-themes search "inventory admin" --json --published   # pick an id
npx wish-themes add inventory-warehouse-admin                 # fetch the bundle
# then read wishthemes/inventory-warehouse-admin/design.md before writing any UI
```

Install the agent skill once and your agent learns this flow on its own:

```sh
npx wish-themes add design-skill
```

## Options

| Option | What it does |
|---|---|
| `--json` | Machine-readable output |
| `--registry <url>` | Use another site origin, such as a local preview at `http://localhost:4321`. Also `WISH_THEMES_REGISTRY`. |
| `--no-cache` | Fetch fresh data instead of reading the local cache |
| `-h`, `--help` | Help, also per command: `wish-themes add --help` |
| `-v`, `--version` | Print the version |

## Cache and offline use

`search`, `list` and `info` read `/registry.json` and `/backlog.json` and keep
them for 10 minutes in `~/.cache/wish-themes/` (or `$XDG_CACHE_HOME/wish-themes`,
or `%LOCALAPPDATA%\wish-themes\Cache` on Windows). When the site cannot be
reached, the last cached copy is used with a warning, so search keeps working
offline. `add` needs the network to download files.

Environment overrides: `WISH_THEMES_CACHE_DIR` (folder), `WISH_THEMES_CACHE_TTL`
(seconds).

## Safety

`add` writes only inside its target folder. File names from the registry must
be plain names (letters, digits, `.`, `-`, `_`); anything with a path
separator or `..` is refused before any download. Every file is downloaded
before any is written, so a failed run leaves nothing half-installed.

## License

MIT. The themes, assets and skills are MIT too: use them in personal and
commercial work. Source: [github.com/syahiidkamil/wishthemes](https://github.com/syahiidkamil/wishthemes).
