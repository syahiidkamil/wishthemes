# Feature grid

A grid of features, ruled with hairlines: in each cell a line icon, a title and a sentence, and optionally a
link. Two to four columns that give way to fewer as the container narrows, one wide cell for the feature
that leads, a list variant, a numbered variant for steps, and a compact density. It is deliberately not
three equal cards with an icon in a tinted square: the cells have no fill, no radius and no shadow, and
the icon stands on the page by itself.

**Use it** for four to twelve features or steps that deserve a sentence each, on a product, pricing or
landing page.

**Do not use it** when:

- The items are the product's differences from another product. A comparison table says that better.
- The items need images, prices or buttons of their own. That is a card grid, and it needs its own design.
- You have three features. Three short paragraphs in a row read faster than a grid of three.
- The text under each title is longer than three sentences. Write a page.

## Behaviour

Pattern: no APG pattern for a feature grid. It is a list (`ul`, or `ol` for steps) of cells, each with a
heading. A linked cell follows the common "stretched link" technique: one link inside the cell whose
`::after` covers the cell, so the whole cell is clickable and there is still exactly one tab stop.

What must work:

- `data-cols` (2, 3 or 4, default 3) is a ceiling. Each cell is at least 14rem wide, so a narrower
  container shows fewer columns, down to one, with no breakpoints tied to the window.
- A wide cell (`wt-fg__item--wide`) spans two columns, and drops to one column in a narrow container.
- The last row is completed with blank, `aria-hidden` cells so the hairlines close on the right and below.
  They are recomputed when the container resizes and when `data-cols` or `data-variant` changes.
- A linked cell has one link, named with its feature, a visible keyboard ring around the whole cell, and a
  hover tint only when it is a link.
- `data-variant="list"`: one column, icon beside the words. `ol` with `wt-fg__num`: numbered steps.
  `data-density="compact"`: tighter padding.
- Long titles, long unbroken strings and short descriptions share a row without overflow.
- Under 448px of container width: one column, 44px links.

## Anatomy

```
.wt-fg[data-wt-fg][data-cols][data-variant][data-density]     root, container for the 448px query
└─ ul.wt-fg__list   (ol for steps)
   ├─ li.wt-fg__item[.wt-fg__item--wide]
   │  ├─ svg.wt-fg__icon[aria-hidden]      or  span.wt-fg__num[aria-hidden]
   │  ├─ h3.wt-fg__title
   │  ├─ p.wt-fg__text
   │  └─ p.wt-fg__more > a.wt-fg__link     optional; the link stretches over the cell
   └─ li.wt-fg__fill[aria-hidden]          added by the script to complete the last row
```

## States

| State | What shows | How to reach it |
|---|---|---|
| Default | Three columns of ruled cells | `data-cols="3"` |
| Two, four | Ceiling of two or four columns | `data-cols` |
| Wide cell | First cell across two columns | `wt-fg__item--wide` |
| Linked | Underlined link with an arrow; cell tints on hover | A `wt-fg__more` link |
| Incomplete last row | Blank cells keep the rules closed | Fewer cells than the last row needs |
| List | One column, icon left | `data-variant="list"` |
| Numbered | Numerals in place of icons | `ol` with `wt-fg__num` |
| Compact | 16px padding, 13px text | `data-density="compact"` |
| Long content | Titles and strings wrap and break | Long values |
| Narrow | One column, 44px links | Container under 448px |

## Tokens it reads

`--wt-text` (icons, titles, numerals), `--wt-muted` (descriptions), `--wt-border` (every rule),
`--wt-surface` (hover tint on a linked cell), `--wt-accent` (links), `--wt-focus`, `--wt-font`,
`--wt-font-mono` (numerals), `--wt-space`, `--wt-duration`. No radius token: the cells are square.

## Keyboard

| Key | Where | Result |
|---|---|---|
| Tab / Shift+Tab | Anywhere | Moves between links only; cells without a link are not stops |
| Enter | A link | Follows it |

## Accessibility notes

- **List and headings.** Each cell is a list item with a heading; the heading level (`h3` here) is yours:
  use the level below the one that introduces the grid. Steps use an `ol`, so the order is announced.
- **Icons** are `aria-hidden` SVG and carry no meaning of their own; the title says it. Numerals in
  numbered steps are `aria-hidden` too, since the `ol` numbers them.
- **Links.** One link per cell, named by its text plus a visually hidden suffix ("Read how it works for the
  shared inbox"), so a list of links does not read as the same phrase several times. The focus ring is drawn
  on the cell (`::after`, 2px, inside the border) so it is as large as the target.
- **Blank cells** are `aria-hidden` and have no content.
- **Contrast.** Titles and icons are `--wt-text`; descriptions `--wt-muted` pass 4.5:1 on `--wt-bg` and
  on the `--wt-surface` hover tint; links are `--wt-accent` and pass on both. The hairlines are
  decoration, not the only boundary, because every cell is also its own heading and padding.
- **Targets.** Links are text-height at full width and 44px below 448px; the stretched area makes the
  whole cell the target.
- **Reduced motion.** `--wt-duration` is 0, so the hover tint is instant.
- **Forced colours.** Icons take `CanvasText`.

## How to lift it into a page

1. Copy the CSS between `/* component: start */` and `/* component: end */`.
2. Copy the markup between `<!-- component: start -->` and `<!-- component: end -->`. Keep one `li` per
   feature; swap icons for your own SVG (24px, `stroke="currentColor"` set by the class) or remove the
   `svg` for text-only cells. A cell without `wt-fg__more` has no link.
3. Copy the script between its `component: start` and `component: end`. It only adds blank cells; the grid
   works without it, with an open last row. Remove the specimen-only scripts and clone slots.
4. Map the tokens to yours; `--wt-font: inherit` takes the host typeface.
5. Set `data-cols`, and optionally `data-variant="list"` or `data-density="compact"`.

The script attaches `root.wtFeatureGrid.fill()` to each grid and nothing to `window`.

## Known limits

- Column count is a ceiling, not a fixed count: at some widths a "four column" grid shows three, by design.
  If you need exactly four, set a minimum width on the container.
- Mixed wide cells are not rearranged. Only the first cell is wide in the specimen; a wide cell elsewhere
  can leave a hole in the row above it, and the blank-cell logic only completes the last row.
- Only the last row is completed, and only with empty cells; the component does not balance rows or move
  cells between rows.
- Rows are as tall as their tallest cell, so one very long description makes its neighbours taller.
- The icons in the specimen are Tabler outline icons, MIT licensed. Use one family per grid.
- Verified in Chromium; the stretched link, container queries and `:has()` (for the hover tint) need a
  current browser (`:has()` from Firefox 121, Safari 15.4, Chrome 105).
