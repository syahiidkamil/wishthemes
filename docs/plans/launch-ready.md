# Launch-ready plan (2026-12-03)

Goal from Kamil: make Wish Themes complete enough to share publicly (LinkedIn): several real
themes, assets, a working CLI, and everything that needs Kamil (npm publish, etc.) prepared and
written down.

Branch: `feat/launch-ready`. Worktree: `.claude/worktrees/launch-ready`. The orchestrator commits;
workers do not commit, push, or touch files outside their lane.

## Baseline (before this work)

- 1 published theme (`inventory-warehouse-admin`), 275 planned placeholders
- CLI designed (`docs/design/cli.md`), not built; "soon" badges on the site
- README is the Astro starter; theme detail page has no visual preview; 33px horizontal overflow
  on the home page at 390px wide; Hall of Fame is sample data labelled "dummy"

## Scope

### Themes: 8 new (9 published in total)

| Slug | Backlog id | Category | Use case |
|---|---|---|---|
| `ai-product-landing` | T003 | landing | AI product landing page |
| `devtool-api-landing` | T002 | landing | Dev-tool / API landing page |
| `analytics-dashboard` | T130 | dashboard | Analytics / BI dashboard (no chart library: inline SVG) |
| `crm-dashboard` | T132 | dashboard | CRM dashboard |
| `developer-portfolio` | T081 | portfolio | Developer portfolio |
| `fashion-storefront` | T107 | ecommerce | Fashion storefront |
| `design-agency-site` | T023 | agency | Design agency site |
| `pricing-page` | T103 | saas | Pricing page |

> **Retired 2026-12-03.** The themes in this table were removed: the owner rejected the first
> collection as illustrated and cartoonish. Their folders are gone, their backlog ids are planned
> again, and new themes are built from real template references
> (`docs/decision_logs/2026-12-03-reference-grounded-redesign.md`). The table stays as a record.

### Assets: 10 SVG sets (tier 1)

| Slug | Backlog id | Kind |
|---|---|---|
| `empty-state-no-results` | A001 | empty-state |
| `empty-state-empty-cart` | A002 | empty-state |
| `empty-state-404` | A003 | empty-state |
| `empty-state-first-run` | A004 | empty-state |
| `hero-scene-data-analytics` | A011 | scene |
| `hero-scene-ai-assistant` | A012 | scene |
| `organic-blob-set` | A018 | background |
| `wave-dividers` | A019 | background |
| `gradient-orb-set` | A020 | background |
| `grid-glow-background` | A021 | background |

### Engineering

- `packages/cli/`: the `wish-themes` npm package (plus the `wishthemes` alias), ready to publish
- Site: assets collection and pages, registry v1.1, theme detail preview, dedupe published items
  against the backlog, mobile overflow, README, share metadata (Open Graph)
- Agent skill (`skills/`) brought in line with the real bundle and CLI

### Out of scope (known gaps, reported at the end)

- Standalone components catalog (each theme still ships its own `components.html`)
- Tailwind variants, mobile themes, slides
- Syncing wishes and supporters from GitHub (still seed data)

## Contracts

### Theme bundle: `src/content/themes/<slug>/`

| File | What it is |
|---|---|
| `index.html` | The full page or app as one self-contained file: inline CSS and JS, no build step, no framework. Web fonts from Google Fonts or Fontshare by `<link>`; icons as inline SVG. Realistic content, no lorem ipsum. Responsive from 360px to 1440px, no horizontal overflow, visible keyboard focus, WCAG AA text contrast, `prefers-reduced-motion` respected. The ground truth. |
| `components.html` | The same design's reusable components shown standalone (buttons, inputs, cards, table rows, nav, states), using the same tokens as `index.html`. |
| `design.md` | The design system: YAML front matter (`version`, `name`, `description`, `colors`, `typography`, `rounded`, `spacing`, `components`) then prose: overview, colors, typography, layout, elevation, shapes, components, do's and don'ts. Follow `inventory-warehouse-admin/design.md` for the exact shape. Explains the reasoning, not only the values. |
| `index.md` | Metadata. Written **last**: the site only sees a theme once `index.md` exists, so a half-built folder never breaks the build. |
| `thumbnail.png` | 1440x900 screenshot of `index.html` (top of page), taken with `scripts/shot.mjs`. |

`index.md` front matter (see `src/content.config.ts`): `title`, `category`, `tags`, `frameworks`
(`HTML`), `description`, `thumbnail`, `files` (`html`, `components`, `design`, `bundle` under
`/theme-files/<slug>/`), `links` (`preview`, `source`), `featured`, `date`, and the new optional
`backlogId` (the planned item this theme fulfils, e.g. `T003`).

Copy rule for every user-facing string: no em dashes.

### Asset bundle: `src/content/assets/<slug>/`

| File | What it is |
|---|---|
| `*.svg` | One or more SVG files. Hand-written, optimised, `viewBox` set, no raster images, no external references, no embedded fonts (text converted or avoided). Recolorable: colours come from CSS custom properties with fallbacks (`var(--wt-accent, #6C5CE7)`) or `currentColor`. `<title>` for accessibility. |
| `usage.md` | How to embed and recolor it: the custom properties it reads, sizes, a copy-paste snippet. |
| `index.md` | Metadata, written last. Front matter: `title`, `kind` (`empty-state`, `scene`, `background`), `tags`, `description`, `files` (list of SVG file names), `preview` (the file used on cards), `backlogId`, `featured`, `date`. |

Served at `/asset-files/<slug>/<file>` and `/asset-files/<slug>/bundle.zip`. Page: `/assets/<slug>`.

### Registry v1.2 (`/registry.json`, additive over 1.0.0 and 1.1.0)

```jsonc
{
  "version": "1.2.0",
  "generatedAt": "...",
  "count": 9,                       // themes, unchanged meaning
  "themes": [{
    "slug": "...", "title": "...", "category": "...", "tags": [], "frameworks": [],
    "description": "...", "thumbnail": "https://...",
    "files": {
      "html": "...", "components": "...", "design": "...", "bundle": "...",
      "media": [{ "name": "PHOTOS.md", "url": "https://..." }, { "name": "photo-lobby.webp", "url": "https://..." }]
    },                              // media: new in 1.2, always a list (empty when none); every
                                    // served top-level file but the core four, in name order
    "links": {}, "featured": false, "date": "2026-12-03",
    "backlogId": "T003",            // new, optional
    "group": "admin/operations"     // new: catalog group (fulfilled backlog item's, else by category)
  }],
  "assets": [{                      // new
    "slug": "...", "title": "...", "kind": "empty-state", "tags": [], "description": "...",
    "preview": "https://.../asset-files/<slug>/<file>.svg",
    "files": [{ "name": "x.svg", "url": "https://..." }, { "name": "usage.md", "url": "https://..." }],
    "bundle": "https://.../asset-files/<slug>/bundle.zip",
    "backlogId": "A001", "group": "assets/empty-states", "date": "2026-12-03"
  }],                               // kind: empty-state | scene | background | decorative
  "components": [{                  // new (scope extension)
    "slug": "...", "title": "...", "group": "components/inputs", "tags": [], "description": "...",
    "preview": "https://.../component-files/<slug>/index.html",
    "files": [{ "name": "index.html", "url": "https://..." }, { "name": "component.md", "url": "https://..." }],
    "bundle": "https://.../component-files/<slug>/bundle.zip",
    "backlogId": "C001",            // required: a component's group comes only from its backlog item
    "date": "2026-12-03"
  }],
  "skills": [{                      // new
    "slug": "design-skill", "title": "...", "description": "...",
    "files": [{ "name": "SKILL.md", "url": "https://.../skills/design-skill/SKILL.md" }]
  }]
}
```

`/backlog.json` stays the planned list; items that are published are removed from it at build
time (matched by `backlogId`). Because of that, `group` on themes, assets and components is the only place a
published item's catalog group survives: the same resolved value the site catalog uses.
`toSearchDocs` in `src/scripts/catalog-search.ts` builds search docs from these records for both
the site and the CLI.

## Who does what

| Work | Model |
|---|---|
| Reference and licensing research (sites, icons, fonts) | Sonnet |
| Art direction brief for the collection; each theme's `index.html` and `design.md`; assets; taste review | Fable |
| `components.html`, metadata, thumbnails, responsive fixes; CLI; site engineering | Opus |
| Running written QA cases | Haiku |

Review rounds, fixed up front: one taste review of the themes and assets, one of the site, then
fixes. What a round finds and I do not fix is reported as a known gap.

## Scope extension (2026-12-03, after Kamil asked why so few and whether every category is covered)

The first scope touched 7 of the 15 theme groups, 3 of the 5 asset groups and no standalone
components. Extended so every group in the catalog has at least one published item.

### Wave 2 themes: 8 more (17 published in total)

| Slug | Backlog id | Category | Group it opens |
|---|---|---|---|
| `waitlist-page` | T017 | landing | marketing/startup-app |
| `crypto-token-landing` | T034 | landing | marketing/finance-property |
| `restaurant-site` | T048 | landing | marketing/local-health |
| `conference-site` | T073 | landing | marketing/nonprofit-events |
| `job-board-site` | T095 | landing | marketing/industry |
| `cart-checkout-flow` | T110 | ecommerce | shops/by-page |
| `single-product-store` | T117 | ecommerce | shops/by-structure |
| `fleet-logistics-dashboard` | T143 | dashboard | dashboards/vertical |

> **Retired 2026-12-03.** The themes in this table were removed: the owner rejected the first
> collection as illustrated and cartoonish. Their folders are gone, their backlog ids are planned
> again, and new themes are built from real template references
> (`docs/decision_logs/2026-12-03-reference-grounded-redesign.md`). The table stays as a record.

### Wave 2 assets: 6 more (16 in total)

| Slug | Backlog id | Kind | Group it opens |
|---|---|---|---|
| `spot-inventory-boxes` | A029 | scene | assets/spot-vertical |
| `spot-logistics-route` | A030 | scene | assets/spot-vertical |
| `spot-finance-growth` | A031 | scene | assets/spot-vertical |
| `success-check-burst` | A043 | decorative | assets/decorative |
| `hand-drawn-arrows` | A046 | decorative | assets/decorative |
| `underline-scribbles` | A047 | decorative | assets/decorative |

Needs a new asset kind `decorative` in the schema and `KIND_GROUP`, and a per-asset `group`
override so spot art lands in `assets/spot-vertical` (taken from the backlog item it fulfils).

### Standalone components: 8 (first published items in the Components tab)

| Slug | Backlog id | Group |
|---|---|---|
| `multi-select-combobox` | C001 | components/inputs |
| `date-range-picker` | C006 | components/inputs |
| `sortable-data-table` | C024 | components/data |
| `kpi-stat-cards` | C025 | components/data |
| `collapsible-sidebar-nav` | C039 | components/nav |
| `empty-state-block` | C046 | components/overlay |
| `pricing-table` | C059 | components/content |
| `hero-section-variants` | C060 | components/content |

Component bundle: `src/content/components/<slug>/` with `index.html` (the component, working,
in every state, single file, themed only through CSS custom properties so it adopts a host
theme), `component.md` (anatomy, states, tokens, accessibility notes, keyboard behaviour) and
`index.md` (metadata, written last). Served at `/component-files/<slug>/`, page `/components/<slug>`,
registry key `components`.

### Tabs with nothing behind them

Mobile, Slides, Tips & Options and Others have no published and no planned items. They are hidden
until they have content, and the hero copy stops promising formats that do not exist yet.
