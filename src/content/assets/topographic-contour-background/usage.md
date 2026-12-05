A survey sheet for the back of a section: 16 contour lines traced from one smooth height field of four hills, every fourth an index contour at full ink and the rest at 45%. The lines close, nest and bunch where the ground is steep. A river in `--wt-accent-2` follows the steepest descent from the flank of the main hill, so it crosses every contour at a right angle as water does, and the summit carries the vermilion spot height inside a ring. It fills a 1440 by 900 box and crops like the grid background. Made for calm, outdoorsy and travel themes.

## Files

| File | viewBox | Size | Use it at |
|---|---|---|---|
| `topographic-contour-background.svg` | `0 0 1440 900` | 5.2 KB | full-bleed behind a section |

## Colours

Every colour in the art is a CSS custom property with a fallback, so the file looks right with nothing set. These are the ones this set reads:

| Property | Fallback | Role |
|---|---|---|
| `--wt-ink` | `#66779A` | All line work. Lighter lines (grids, handles, construction) are this colour at a lower stroke opacity. |
| `--wt-accent` | `#D9482B` | The one focal mark. Keep it the strongest colour on the page around it. |
| `--wt-accent-2` | `#23867C` | A second data series or secondary mark. |

## Inline, in your colours

Paste the SVG markup inside a wrapper and set the properties on the wrapper. Change the values to your palette:

```html
<section class="topo">
  <div class="topo-art" aria-hidden="true">
    <!-- paste the contents of topographic-contour-background.svg here -->
  </div>
  <h1>Your headline</h1>
</section>
```

```css
.topo {
  position: relative;
  isolation: isolate;
}
.topo-art {
  --wt-ink: #66779A;
  --wt-accent: #D9482B;
  --wt-accent-2: #23867C;
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
}
.topo-art svg {
  display: block;
  width: 100%;
  height: 100%;
}
```

For a dark theme, override the same properties under your dark selector; nothing else changes.

## As an image

```html
<img src="/img/topographic-contour-background.svg" alt="" width="1440" height="900" style="width:100%;height:100%;object-fit:cover">
```

An `<img>` cannot see your page's CSS, so it always shows the fallback colours. Inline the SVG when you want your own palette.

## Accessibility

- Used as decoration next to text that already says what it means, hide it: `aria-hidden="true"` on the inline wrapper, or `alt=""` on an `<img>`.
- When the picture carries meaning on its own, keep `role="img"` on the `<svg>` with its `<title>` ("Contour lines of four hills with one river and the summit marked"), and drop `aria-hidden`. For an `<img>`, write that sentence as the `alt` text.
- Nothing in the art is text, so it never needs translating.

## Tips

- On a page with strong text contrast, set `--wt-ink` to your text colour for a crisper drawing. The fallbacks are mid-tones chosen to read on both light and dark backgrounds, so they are a little soft on either.
- The file uses `preserveAspectRatio="xMidYMid slice"`: it covers its box and crops the edges like `object-fit: cover`, so the drawing never distorts. Soften the whole drawing with `opacity` on the wrapper rather than changing the colours.
- The lines run to the edges of the sheet, so it needs no mask: place it behind content with `z-index: -1` and keep your text on a solid or lightly tinted surface.
