# wish-themes CLI — design

**Status:** designed, not yet built · **Date:** 2026-07-18

## Package

- **npm name:** `wish-themes` (verified unclaimed on registry.npmjs.org,
  2026-07-18; `wishthemes` and the old `get-wish-themes` are also free).
- **Also reserve** `wishthemes` and publish it as a thin forwarding alias, so
  both `npx wish-themes` and `npx wishthemes` work. `get-wish-themes` is
  retired — verb-first names read badly with subcommands.
- **bin:** `wish-themes`
- **Runtime:** Node ≥ 18 (built-in `fetch`), zero runtime dependencies.
  The CLI is a catalog client, not a framework — keep it boring.

## Command surface

```
npx wish-themes search "<query>"     # find use cases (alias: find)
npx wish-themes add <slug>           # download a bundle into ./wishthemes/<slug>/
npx wish-themes list [group]         # browse the tree (marketing, shops, …)
npx wish-themes info <slug>          # one item: files, tags, tier/status
npx wish-themes wish "<idea>"        # opens the prefilled GitHub wish form
```

Examples:

```
$ npx wish-themes search "crm dashboard"
  LIVE     ink-dashboard        Analytics dashboard — sidebar, KPI cards…
  PLANNED  T119  CRM dashboard     dashboards/business-ops  T1
  PLANNED  T124  Helpdesk app      dashboards/business-ops  T2

$ npx wish-themes add accent-landing
  ✦ wishthemes/accent-landing/index.html
  ✦ wishthemes/accent-landing/design.md
  done — hand design.md to your agent, or open index.html
```

## Data flow

- `search` / `list` / `info` fetch **`/registry.json`** (live themes) and
  **`/backlog.json`** (planned — to be exposed as a static endpoint, same data
  as `src/data/backlog.json`). Both cached in `~/.cache/wish-themes/` with a
  short TTL so repeat searches are offline-friendly.
- `search` reuses **the same retrieval module the website uses**
  (`src/scripts/catalog-search.ts`): concept-cluster query expansion + BM25
  field weighting + trigram typo tolerance. One search implementation, two
  surfaces — the site catalog and the CLI must return the same ranking. The
  module is plain TypeScript with no DOM dependency for exactly this reason.
- `add` downloads the bundle files listed in the registry entry (`index.html`,
  `design.md`, later the Tailwind variant, `RECOMMENDATIONS.md`, `AGENTS.md`).
- Planned-item results print the wish URL instead of files.

## Repo/publishing plan

Monorepo-lite: `packages/cli/` inside this repo, sharing
`src/scripts/catalog-search.ts` via a small build step (the site stays a plain
Astro app — no workspace tooling until a second package actually needs it).

## Non-goals (for now)

- No interactive TUI picker — agents and scripts are first-class callers;
  plain flags and stdout stay parseable (`--json` flag for machine output).
- No auth, no telemetry, no update checks.
