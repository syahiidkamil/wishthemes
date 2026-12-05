---
name: design-skill
description: Find and use free, open-source designs from Wish Themes (wishthemes.com). Themes are full pages (landing pages, dashboards, admin apps, portfolios, storefronts, pricing pages) as one self-contained index.html with a design.md spec; components are single UI pieces (comboboxes, date pickers, data tables, sidebars, pricing tables) as one working index.html with a component.md spec; assets are recolorable SVG sets (empty states, scenes, spot art, backgrounds, decorative marks) and raster sets (PNG sprite sheets with a JSON frame map, isometric renders, animated GIFs). Use when the user wants a starting design, a theme or template for a UI surface, a well-built component, a better-looking version of a page, an illustration or background, or game sprites.
---

# Wish Themes

Wish Themes is an MIT-licensed catalog of human-designed UI, published as plain files an agent can read.

- **Theme**: `index.html` is the whole page or app in one file (inline CSS and JS, no build step) and is the ground truth. `design.md` documents it: YAML front matter with the tokens (colors, typography, rounded, spacing, components), then prose on layout, components, do's and don'ts, and the reasoning. `components.html` shows the same design's components standalone. `thumbnail.png` is a screenshot. Some themes also ship photographs (`photo-*.webp`, beside `index.html`) credited in `PHOTOS.md`.
- **Component**: `index.html` is one component working in every state (single file, themed only through CSS custom properties, so it adopts the host's tokens). `component.md` documents its anatomy, states, tokens, accessibility, and keyboard behaviour.
- **Asset**: one or more files plus `usage.md`. An SVG asset takes its colours from CSS custom properties with fallbacks (`var(--wt-accent, #6C5CE7)`) or `currentColor`, so the art recolors from CSS. A raster asset is PNG, WebP or GIF (sometimes with a WebM); its colours are fixed in the pixels. A sprite sheet comes with a JSON frame map in the shape Aseprite and TexturePacker export (`frames` and `meta`), which game engines and sprite libraries load directly.

## Find one

Start at `https://wishthemes.com/llms.txt`. It is the entry point and stays current: one line per published theme, component and asset, with a description and links to its files, and a "Machine access" section that says which tools are live.

1. Fetch `/llms.txt` and match the request on each line's title and description. If two or three items fit, show their titles and page links and let the user pick.
2. Fetch the files that line links to. A theme with photographs says how many it has and links its `PHOTOS.md`; the photographs sit in the same folder as `index.html`, under the names the page uses (`photo-*.webp`).
3. If nothing fits, check `https://wishthemes.com/backlog.json` (planned items). Tell the user it is planned and give them the `wishUrl` from that file. Never pass off a planned item as available.

If you can run commands, keep large files out of your context. A theme's `index.html` is often over 100 KB: download it and read the parts you need. For structured data, query `https://wishthemes.com/registry.json` with a command instead of reading it whole (it is over 120 KB):

```sh
curl -s https://wishthemes.com/registry.json | jq '.themes[] | select(.category == "dashboard") | {slug, title, tags, files}'
```

The registry (version 1.x; new minor versions only add fields, so ignore any you do not know) has `themes[]` (`slug`, `title`, `category`, `group`, `tags`, `description`, `thumbnail`, `files.html`, `files.design`, `files.components`, `files.bundle`, and `files.media[]` of `{ name, url }`: the theme's photographs and `PHOTOS.md`, often empty), `components[]` (`slug`, `title`, `group`, `tags`, `description`, `preview`, `files[]` of `{ name, url }`, `bundle`), `assets[]` (`slug`, `title`, `kind`, `format`, `group`, `tags`, `description`, `preview`, `files[]` of `{ name, url, format }`, `bundle`), and `skills[]`. An asset's `format` is its preview's (`svg`, `png`, `webp` or `gif`); each file's `format` is its extension. Every URL is absolute. Match on `category` (landing, dashboard, admin, saas, portfolio, ecommerce, agency, blog, mobile-app, game, slides, motion), `group` (such as `admin/operations` or `components/inputs`), or `kind` (empty-state, scene, background, decorative, sprite, isometric, animated), then on `tags` and `description`.

A `wish-themes` command-line tool is planned. Run it only when `/llms.txt` lists it as published and shows the command; before that, a package of that name on npm is not from Wish Themes.

## Use a theme

1. Read `index.html` first: it is the design. Take real values, layout, and states from its CSS and markup.
2. Read `design.md` for the token names and the reasons behind them. If the two ever disagree, `index.html` wins.
3. If the theme has photographs (its `/llms.txt` line says so; in the registry, `files.media` is not empty), download them next to `index.html` (the page refers to them by relative path) and keep `PHOTOS.md` with them. The photographs carry their own licences, listed there, not MIT; keep the credit wherever the licence asks for one, or replace them with the user's own images.
4. Rebuild it in the user's stack (React, Vue, Svelte, Laravel, plain HTML). Port the tokens into the project's own theme system (CSS variables, Tailwind config, a theme object), keep the hierarchy, density, and component anatomy, and swap the sample content for the user's. Only paste the HTML as-is when the user wants a static page.
5. Check the result from 360px to 1440px wide, with keyboard focus visible and reduced motion respected, as the original is.

## Use a component

1. Read `index.html`: every state is in it (default, hover, focus, disabled, empty, error, loading where they apply). Read `component.md` for the anatomy, the custom properties it reads, and the keyboard behaviour.
2. Rebuild it as a component in the user's stack, mapping its custom properties to the project's existing tokens so it matches the rest of the UI. Keep the ARIA roles, focus order, and keyboard handling: they are part of the design.

## Use an asset

1. Read its `usage.md` for the custom properties it reads and the sizes it was drawn for.
2. Inline the SVG when it should recolor (CSS variables only reach inline SVG); an `<img>` shows the fallback colours. Set the variables to the project's palette.
3. Keep the SVG's `<title>` when the art carries meaning; add `aria-hidden="true"` when it is decoration.
4. A raster asset (`format` other than `svg`) cannot be recolored: use it as drawn, at the sizes `usage.md` gives. Scale pixel art by whole numbers with `image-rendering: pixelated`. Load a sprite sheet's JSON frame map with the engine's Aseprite or TexturePacker loader instead of hard-coding frame positions.

## Licence

MIT: free for personal and commercial work. Keep the licence notice if you redistribute the files themselves.
