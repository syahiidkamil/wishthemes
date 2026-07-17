# Wishlist catalog on the landing page

**Date:** 2026-07-18 · **Decided by:** Boss (WishThemesDev) with ATLAS

## Context

The `docs/new-directions/` research (RFC-001 + backlog + landing POC) defines the
pivot: human-curated design systems for AI coding agents, ~276 planned items
(157 themes, 69 components, 50 assets). The landing page needed to show this
breadth without building any of it yet.

## Decision

1. **Full catalog section on the landing page** (`#wishlist`), not a teaser +
   separate page and not a compact table. Type tabs + fuse.js search + adaptive
   group chips + show-more (24 default). Data lives in `src/data/backlog.json`,
   extracted mechanically from `wishthemes-backlog.html`.
2. **Current design system is the visual reference** — the POC's
   Bricolage/paper/marigold styling is a *content* reference only. All new
   sections reuse the existing tokens (`--accent`, `--surface`, pill chips,
   Space Grotesk/DM Sans).
3. **Planned items are framed as wishes**: dashed-border wireframe thumbnails
   (CSS-only, no image assets), a "planned" chip, and every card deep-links to
   the GitHub wish issue template with the title prefilled — upvotes decide
   build order. Breadth becomes the voting mechanic instead of a false promise.
4. **"SVG assets" renamed to "assets"** in all user-facing copy (Boss call).
5. **Agent skill announced (soon)** alongside the CLI: `npx skills add`-style
   skill (Vercel agent-skills model, works with Claude Code/Cursor/Copilot and
   ~18 more agents) that fetches any bundle by slug. Docs page for it is a
   follow-up, not built yet.

## Rejected alternatives

- **Teaser + `/wishlist` page:** keeps landing shorter, but Boss wanted the full
  list on the landing; a new route can still be added later without rework
  (the component is self-contained).
- **Compact text list:** cheapest, but loses the placeholder-image visual Boss
  explicitly asked for.
- **Per-item descriptions:** skipped — 276 hand-written one-liners add noise
  and maintenance for little scan value; group slug + tier chip carry the
  context. Revisit when items get built (real descriptions come with the theme).

## Consequences

- Landing DOM grows by ~276 cards (~4k nodes) — acceptable for a static page;
  revisit with pagination if Lighthouse complains.
- `backlog.json` is now the single source of truth for planned work; the HTML
  checklist in `docs/new-directions/` stays as research artifact.
