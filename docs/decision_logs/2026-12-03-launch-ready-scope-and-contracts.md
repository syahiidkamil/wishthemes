# Launch-ready: scope, registry v1.1, asset colours, CLI names, who built what

**Date:** 2026-12-03 · **Decided by:** ATLAS, under Kamil's goal "complete enough to share on LinkedIn"

Plan: `docs/plans/launch-ready.md`. Art direction: `docs/design/launch-collection-brief.md`.

## 1. Scope: one published item in every catalog group

First scope was 8 themes and 10 asset sets. Kamil asked "why so few, does it cover all categories", and it
did not: 7 of 15 theme groups, 3 of 5 asset groups, no standalone components. Extended to 17 themes, 16 asset
sets and 8 components so no group in the catalog is empty at launch. The tabs with nothing planned or
published (Mobile, Slides, Tips & Options, Others) are hidden rather than shown empty.

**Rejected:** staying at 8 and calling the rest "planned" (the catalog would be 97% wireframes on the day it
is shared); several items per group (three to four times the design work for no extra coverage; depth can
follow demand from wishes).

**Cost:** breadth over depth. Every group has exactly one item, so "more like this" has no answer yet.

## 2. Registry v1.1 is additive

`/registry.json` gains `assets`, `components`, `skills`, and `backlogId` and `group` on each item. Nothing in
1.0.0 changed meaning (`count` is still themes), so an old reader keeps working. `/backlog.json` drops items
that are published, matched by `backlogId`; `group` on the published record is where its catalog group
survives.

**Rejected:** a v2 with one flat `items` array (cleaner, but breaks every existing reader for no gain at this
size); separate `assets.json` and `components.json` (three fetches for the CLI's one search).

## 3. Components are their own published type

Each theme still ships its own `components.html`. Standalone components are a separate collection
(`src/content/components/<slug>/`: `index.html`, `component.md`, `index.md`), themed only through `--wt-*`
custom properties with light values on `:root` and dark on `:root[data-theme="dark"]`. A component's
`backlogId` is required, because its group comes only from the backlog item it fulfils.

## 4. Asset colours: one mid-tone set, no per-asset dark map

An asset is seen inline on a light and a dark stage and through `<img>` on cards, where no page style reaches
it. Two designs were on the table at the same moment: a per-asset `dark:` map of fallback overrides in
`index.md` (site-side), or one set of mid-tone fallbacks that reads on both grounds (art-side). The art
direction chose mid-tones measured at about 4:1 on both stages, so the site needs no dark map and an `<img>`
looks right everywhere.

**Rejected:** the `dark:` map (built, then reverted): more schema, and it cannot help the `<img>` case at all.

**Cost:** a mid-tone line is less crisp than a near-black one on a light page. `usage.md` tells adopters to
set `--wt-ink` to their text colour.

**Lesson kept:** the two decisions crossed in flight and the site worker built, reverted and restored the map
before it was settled. When a worker's report and an instruction cross, wait for its queue to drain before
deciding.

## 5. CLI: `wish-themes` is the name, `wishthemes` is an optional alias

`packages/cli` publishes as `wish-themes` (zero dependencies, Node 18.3+). Every user-facing string says
`npx wish-themes`; a dist check fails the build if `npx wishthemes` appears. `packages/wishthemes-alias` is a
second, optional package: npm may refuse it as too similar to an existing name, and nothing depends on it.
Publishing is Kamil's step (`packages/PUBLISHING.md`); `CLI_PUBLISHED` in `src/config/site.ts` turns the
"soon" badges off afterwards.

## 6. Who built what, and why it changed mid-way

Kamil's split: Fable for art direction, first drafts and taste review; Opus and Sonnet for the rest; agy
(Antigravity CLI, Gemini) as an extra designer and reviewer. Fable's weekly limit was reached part-way through
wave 1: the art director and five designers stopped. From then on:

- The orchestrator (Fable, still running) wrote the wave 2 art direction itself (brief sections 7 to 9).
- Opus finished the stopped wave 1 drafts (`design.md`, `components.html`, metadata, QA) and designed four
  wave 2 themes, the wave 2 assets and all eight components.
- agy with Gemini designed four wave 2 themes (`waitlist-page`, `restaurant-site`, `conference-site`,
  `single-product-store`). agy runs with `--mode accept-edits`: it writes files and cannot run commands, so a
  small script renders its page after each round and the next round starts from the screenshots.

**Rejected:** waiting for the limit to reset (days, for work that Opus and Gemini can do under a written
direction); `--dangerously-skip-permissions` for agy (it would let a third-party model run commands in the
repository).

**Cost:** the collection is not all from one hand. The shared brief and one review pass over everything are
what hold it together; where a piece falls short of the wave 1 drafts it is listed as a known gap.

## 7. Positioning for the public post

Say: free and MIT, the whole catalog; every theme is one HTML file plus a design document an agent can
rebuild from; a registry and a CLI for agents. Do not say "the first agent-readable catalog": shadcn's
registry and others already serve components to agents. Brand names inside themes are invented; a light web
search covered seven of the wave 1 names and none of wave 2, and that is not a trademark clearance.
