# ADR 0001 — Homepage layout & color theme for the open-source pivot

- **Status:** Accepted
- **Date:** 2026-06-18
- **Decider:** ATLAS (free-will procedure), with WishThemesDev
- **Context tags:** pivot, homepage, branding, gallery, dark-vs-light

## Context

Wish Themes is pivoting from "sell themes for $2" to **free + open-source + donation**. The
meta-goal of the homepage is GitHub stars + portfolio credibility to land Upwork/Wellfound/remote
work. Two coupled forks needed deciding before any rebuild:

1. **Layout** — keep the current full-bleed marketing hero (headline + `$2` + CTAs over an
   animated starfield) or replace it with the template gallery directly?
2. **Color theme** — light or stay dark?

Reference sites the partner supplied (treated as evidence):

| Site | Layout | Theme | Relationship |
|---|---|---|---|
| getdesign.md | compact hero strip + immediate searchable gallery | dark | **direct analog** (a DESIGN.md collection) |
| Envato | minimal title+search, gallery-first | light | generic marketplace |
| Webflow | minimal title, gallery-first | light | generic marketplace |
| ThemeWagon | nav tabs, gallery-first | light | generic marketplace |

Patterns: **4/4 gallery-first**; theme splits by identity — generic marketplaces are light, the one
site that *is what we are becoming* (getdesign.md) is dark.

## Decision

1. **Demote the hero to a compact strip (~40vh) and bring the gallery up to the fold** — the
   getdesign.md structure. Not a full-bleed marketing hero (buries the product), not pure-grid
   (loses the story). The compact hero carries what a grid can't: the open-source story, the
   `npx get-wish-themes` install command, and the star/donate CTA.
2. **Stay dark by default, but restrained/neutral** (zinc/near-black + one accent; kill the accent,
   starfield, and emoji-nav). **Ship a light toggle** (respect `prefers-color-scheme`) and keep the
   **gallery surface neutral in both modes**, with thumbnails in **browser-chrome framed cards** so
   canvas color stops mattering.

## Branches considered (rejected ones named with their sacrifice)

**Layout**
- Urge — keep marketing hero, new copy: buries templates below the fold. Rejected.
- Contrarian — kill hero, pure grid (Webflow): loses the open-source/design.md story and the
  star CTA that *is* the portfolio play. Rejected.
- **Synthesis (chosen)** — compact hero + gallery at the fold.
- Secret — hero is a live featured theme / bento: folded in as the hero visual.

**Theme**
- Urge — keep dark as-is (loud): light thumbnails harsh on black; accent hurts Lighthouse. Rejected.
- Contrarian — go light (3/4 refs): discards dark brand, reads like a generic Bootstrap admin
  gallery, loses premium dev-tool identity. Rejected.
- **Synthesis (chosen)** — dark default + light toggle + neutral gallery + framed cards.

## Grounding

- getdesign.md (direct analog) and dev-tool/registry peers (shadcn, Linear, Vercel) = dark default
  + toggle. Generic template marketplaces = light. Wish Themes is a **design.md registry + skill/CLI
  + AI-native** product (dev-tool identity) that is *browsed* like a marketplace.
- Most real landing/dashboard themes are light-on-light → framed browser-chrome cards needed so the
  canvas color does not fight the thumbnails.

## Refutation

Strongest attack: "3/4 references are light and proven; getdesign.md is dark but tiny — a gallery is
a marketplace, follow the marketplace." Survived because colors are **tokenized** and the **toggle
ships day one**, making the default a **two-way door** — flipping dark→light later is a one-line
token change, not a rebuild. So we pick the evidence-favored default for our identity/audience and
decide on data after launch.

## Consequences & reversal triggers

- Build with CSS variables / theme tokens from the start; the toggle is non-negotiable so the
  default stays reversible.
- **Flip the default to light if:** most actual themes are light-on-light and look weak in framed
  cards, OR real inbound skews non-developer (Upwork clients) over GitHub/dev audience.
- Revisit this ADR once the gallery has ~10 real themes and we can see thumbnails in situ.
