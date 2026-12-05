---
name: wishthemes
description: Find and use free, open-source interface designs from Wish Themes (wishthemes.com). Themes are whole pages and apps (landing pages, dashboards, admin apps, storefronts, portfolios, mobile app screens, slide decks) as one self-contained index.html with a design.md spec; components are single UI pieces (comboboxes, date pickers, data tables, sidebars, pricing tables) as one working index.html with a component.md spec; assets are recolorable SVG sets (empty states, scenes, backgrounds) and raster sets (sprite sheets with a JSON frame map, isometric renders, animated GIFs). Use when the user wants a starting design, a theme or template for a page or app, a well-built component, a better-looking version of a screen, an illustration or background, or game sprites.
---

# Wish Themes

An MIT-licensed catalog of human-designed interfaces, published as plain files for an agent to read and rebuild in the project's own stack. The files are the design; nothing has to be installed or built.

- **Theme**: `index.html` is the whole page or app in one file (inline CSS and JS, no build step) and is the ground truth. `design.md` is its spec: tokens in YAML front matter, then layout, components and the reasoning. `components.html` shows the same components standalone. Some themes ship photographs (`photo-*.webp` beside `index.html`) credited in `PHOTOS.md`.
- **Component**: `index.html` is one component working in every state, themed only through CSS custom properties. `component.md` is its spec: anatomy, states, tokens, accessibility, keyboard.
- **Asset**: image files plus `usage.md`. An SVG asset takes its colours from CSS custom properties, so it recolors. A raster asset (PNG, WebP, GIF) has its colours fixed in the pixels.

## Spend context carefully

A theme's `index.html` runs from 55 KB to 250 KB. Reading one whole can cost more than the rest of the task. Every item has a **card**, a markdown page of 2 KB to 5 KB that lists its files with their sizes, what each is for and the order to read them in. Read the card before any file. Read the spec whole. Read `index.html` in parts: the `:root` tokens first, then the section you are building.

## Find and fetch

Use the first route that fits.

**You can run commands.** The `wishthemes` command-line tool is the cheapest route. Check once that it is live:

```sh
curl -s https://wishthemes.com/llms.txt | grep -c "wishthemes find"
```

A count of 1 or more means it is published: run it as `npx wishthemes <command>`. A count of 0 means it is not published yet, and a package of that name on npm is not from Wish Themes: use the next route.

| Command | What you get |
|---|---|
| `find "<what the user needs>"` | Ranked matches, one line each, published first. Planned items are marked and cannot be downloaded. |
| `show <slug>` | The item's card. |
| `show <slug> design.md` | One text file printed and nothing written, for when the spec is all you need. |
| `add <slug>` | The item's files in `./wishthemes/<slug>/`, where you can search them and read them in parts. |

Add `--json` to any command for structured output. If `find` returns two or three good matches, show the user their titles and let them choose.

**You can only fetch.** Start at `https://wishthemes.com/llms.txt`: one line per published item with a link to its card. A kind with too many items to fit there (assets now) has its own index, `/llms/<themes|components|assets>.txt`, linked in its section. Fetch the card, then only the files it tells you to.

**You are writing a program.** `https://wishthemes.com/registry.json` has every published item with absolute file URLs, sizes in bytes and the card as `markdown`. Query it, do not read it whole; new minor versions only add fields.

**Nothing fits.** The design may be planned. `find` says so; without the command, `https://wishthemes.com/planned.md` lists every planned item. Tell the user it is planned and how to wish for it. Never present a planned item as available.

## Use a theme

1. Read `design.md`, then the parts of `index.html` you need. Take real values, layout and states from the page. If the two disagree, `index.html` wins.
2. Rebuild it in the user's stack (React, Vue, Svelte, Laravel, plain HTML). Port the tokens into the project's own theme system (CSS variables, a Tailwind config, a theme object), keep the hierarchy, density and component anatomy, and replace the sample content with the user's. Paste the HTML as it is only when the user wants a static page.
3. If the theme has photographs, they are separate files beside `index.html` and they are not MIT: `PHOTOS.md` lists the credit and licence of each. Keep it with them and keep the credit where a licence asks for one, or replace them with the user's own images.
4. Check the result from 360px to 1440px wide, with keyboard focus visible and reduced motion respected, as the original is.
5. Files that `add` wrote into `./wishthemes/` are a reference copy. When the rebuild is done, ask the user whether to keep or delete the folder.

## Use a component

1. Read `component.md`, then `index.html`: every state is in it (default, hover, focus, disabled, empty, error and loading where they apply).
2. Rebuild it as a component in the user's stack, mapping its custom properties to the project's existing tokens so it matches the rest of the interface. Keep the ARIA roles, focus order and keyboard handling: they are part of the design.

## Use an asset

1. Read `usage.md` for the custom properties or frames it has and the sizes it was made for.
2. Inline an SVG where it should recolor (CSS variables only reach inline SVG; an `<img>` shows the fallback colours) and set the variables to the project's palette. Keep its `<title>` when the art carries meaning; add `aria-hidden="true"` when it is decoration.
3. A raster asset cannot be recolored: use it as drawn. Scale pixel art by whole numbers with `image-rendering: pixelated`, and load a sprite sheet's JSON frame map with the engine's Aseprite or TexturePacker loader.

## Licence

MIT: free for personal and commercial work. Keep the licence notice if you redistribute the files themselves. Photographs in a theme carry their own licences.
