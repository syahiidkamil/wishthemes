# Contributing to Wish Themes

Thanks for helping. The most useful contributions are a wish (what you need built), a bug report on a published item, or a new theme, component or asset set from the backlog.

## Make a wish or report a bug

- **Wish:** [open a theme wish](https://github.com/syahiidkamil/wishthemes/issues/new?template=theme-wish.yml). Votes are 👍 reactions, and the most wanted wishes get built first. They are listed on the [wishlist](https://wishthemes.com/wishlist).
- **Bug:** [open an issue](https://github.com/syahiidkamil/wishthemes/issues/new). Name the item's URL, the window width and the browser, and say what you expected to see.

## Contribute a theme

1. Pick a planned item from the [catalog](https://wishthemes.com/catalog) or [`backlog.json`](https://wishthemes.com/backlog.json) and note its id (`T003`).
2. Create `src/content/themes/<slug>/` with `index.html`, `components.html` and `design.md`. Follow [`inventory-warehouse-admin`](src/content/themes/inventory-warehouse-admin/) for the shape of `design.md`.
3. Take the thumbnail: `node scripts/shot.mjs file://$PWD/src/content/themes/<slug>/ src/content/themes/<slug> 'thumbnail|index.html|1440|900'`.
4. Write `index.md` last. Copy an existing one, set `backlogId`, and fill `inside` (the "What's inside" block: 3 to 12 parts). The site only sees a theme once `index.md` exists.
5. Run `npm run build && npm run check`, then open a pull request.

A component goes in `src/content/components/<slug>/` (`index.html`, `component.md`, `index.md`) and an asset set in `src/content/assets/<slug>/` (the files, `usage.md`, `index.md`). The [README](README.md#the-bundle) describes each bundle.

## House rules

These are what reviews check first.

- **Original work only.** Do not recreate a specific template, product, game or brand, even renamed. Study real products for what works, then design your own.
- **Invented brands and people,** with `.example` addresses (`hello@mapleshift.example`), never a real or unregistered `.com`.
- **Realistic content.** No lorem ipsum. Numbers that add up: totals, tax and balances should be correct.
- **Images you may redistribute** (CC0, public domain, CC BY, or AI-generated and marked as generated, showing no real person or product), shipped as `photo-*.webp` under 400 KB and credited in `PHOTOS.md`. Portraits are adult stock models, and each face appears only once in the catalog.
- **No external scripts.** Fonts from Google Fonts are fine; list them in `THIRD-PARTY-NOTICES.md` when new.
- **Accessible and responsive:** WCAG AA contrast, keyboard reachable, reduced motion respected, no horizontal overflow from 360px to 1440px.
- **No em dashes in copy** a person reads. `npm run check` fails the build on one.

## Run it locally

```sh
npm install
npm run dev     # http://localhost:4321
npm run build   # static site in dist/
npm run check   # contract checks against dist/ (run after build)
```

By contributing you agree that your work is released under the [MIT licence](LICENSE).
