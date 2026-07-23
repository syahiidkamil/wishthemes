# Wishlist model corrected, catalog repositioned, luxury-lean hero

**Date:** 2026-07-18 · **Decided by:** Boss (WishThemesDev), correcting ATLAS's
earlier interpretation

## The correction (important for future sessions)

The previous decision log framed the 276-item backlog as "the wishlist."
**That was wrong.** Boss's actual model:

- **Catalog** (`#gallery`, landing page) — the 278-item inventory *positioned
  as ready*. Placeholder wireframe thumbnails are acceptable while items are
  in development, but there is no "planned" badge, no wish-CTA, no Live tab.
  Cards are non-interactive articles until each item ships and gets a page.
- **Wishlist** (`/wishlist`) — the *people's* requests: a sortable, filterable
  **table** (like the original backlog.html doc), one row per wish with
  title, description, category, votes, status (`open | planned | granted`),
  and date. Granted wishes link to the shipped theme (Accent and Ink are
  seeded as granted wishes — the narrative is "wish it, and it gets built").
  Data: `src/data/wishes.json` (seed until GitHub-issue sync; votes will map
  to 👍 reactions).

## Hero: cruip.com-inspired, our palette

Reference was cruip.com's hero: floating pill navbar, soft gradient wash,
trust pills, bold left-aligned display headline, tilted screenshot collage.
Implemented with Wish Themes tokens only (iris accent adapts light/dark via
`color-mix` on `--accent` — no hardcoded cruip colors):

- Navbar → floating rounded pill (`public/styles.css`), and fixed a
  pre-existing bug where the mobile hamburger toggled `.nav-menu.active`
  with no CSS to show it.
- Hero → two-column grid: copy left, collage right (both live theme
  thumbnails, rotated, + a mini design.md file card), `eager`/`high` fetch
  priority on the LCP image, collage hidden under 900px.

## Gotchas hit (verify-empirically wins again)

- A **zombie astro dev server** on :4321 (orphaned child of a killed npm task)
  served markup with a stale module graph — scoped styles appeared broken.
  Diagnosis: new server auto-bumped to :4322 while curl on :4321 still
  answered. Kill both, restart clean, before trusting a broken screenshot.
- Legacy global classes collided twice: `.hero-title` (center-aligned) and
  `.wish-title` (3rem clamp) both exist in `public/styles.css` from the old
  design. Renamed/overrode locally. Long-term cleanup of dead global CSS is
  a good follow-up.
- Grid columns default to `min-width: auto` — the `nowrap` hero command box
  forced 390px-viewport overflow until `.hero-grid > * { min-width: 0 }`.
