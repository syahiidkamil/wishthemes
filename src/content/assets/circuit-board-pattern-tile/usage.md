The routing of a real board, in the same one-weight pencil as the rest of the set: a bus of three parallel traces that jogs down and back, a chip outline with three pins out to each side, and three pad rings. The traces leave the left edge of the tile and come back in from the right edge of the next repeat, so repeats join with no seam. The field file shows the tile as an inline pattern on 640 by 384 with one chip marked by the vermilion dot. Made for hardware, developer-tool and security themes.

## Files

| File | viewBox | Size | Use it at |
|---|---|---|---|
| `circuit-board-field.svg` | `0 0 640 384` | 1.4 KB | behind a section, any size |
| `circuit-board-tile.svg` | `0 0 128 128` | 1.0 KB | as a CSS background, any `background-size` |

## Colours

Every colour in the art is a CSS custom property with a fallback, so the file looks right with nothing set. These are the ones this set reads:

| Property | Fallback | Role |
|---|---|---|
| `--wt-ink` | `#66779A` | All line work. Lighter lines (grids, handles, construction) are this colour at a lower stroke opacity. |
| `--wt-accent` | `#D9482B` | The one focal mark. Keep it the strongest colour on the page around it. |

## Inline, in your colours

Paste the SVG markup inside a wrapper and set the properties on the wrapper. Change the values to your palette:

```html
<section class="texture">
  <div class="texture-art" aria-hidden="true">
    <!-- paste the contents of circuit-board-field.svg here -->
  </div>
  <h1>Your headline</h1>
</section>
```

```css
.texture {
  position: relative;
  isolation: isolate;
}
.texture-art {
  --wt-ink: #66779A;
  --wt-accent: #D9482B;
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
}
.texture-art svg {
  display: block;
  width: 100%;
  height: 100%;
}
```

For a dark theme, override the same properties under your dark selector; nothing else changes.

## The tile as a CSS background

`circuit-board-tile.svg` is one seamless repeat, 128 by 128 units. Use it where a texture goes behind content, and size it to taste with `background-size`:

```css
.textured {
  background-image: url("/img/circuit-board-tile.svg");
  background-size: 128px 128px;
}
```

A CSS background is an image, so it shows the fallback colours. To use your own, repeat the tile's drawing inside an inline `<pattern>`. The drawing is the content of the file, pasted as it is:

```html
<svg width="100%" height="100%" aria-hidden="true" class="texture">
  <defs>
    <pattern id="my-texture" width="128" height="128" patternUnits="userSpaceOnUse">
      <!-- paste the drawing from circuit-board-tile.svg, everything inside its <svg> after the <title> -->
    </pattern>
  </defs>
  <rect width="100%" height="100%" fill="url(#my-texture)"/>
</svg>
```

The tile has no accent, so a repeat stays quiet; the vermilion mark exists only in the field file. Three short half-weight connectors cross the top and bottom edge, so the rows of circuitry join into one board: use `background-size` at a multiple of 128 so the traces stay on whole pixels.

## As an image

```html
<img src="/img/circuit-board-field.svg" alt="" width="640" height="384" style="width:100%;height:100%;object-fit:cover">
```

An `<img>` cannot see your page's CSS, so it always shows the fallback colours. Inline the SVG when you want your own palette.

## Accessibility

- Used as decoration next to text that already says what it means, hide it: `aria-hidden="true"` on the inline wrapper, or `alt=""` on an `<img>`.
- When the picture carries meaning on its own, keep `role="img"` on the `<svg>` with its `<title>` ("Circuit-board field with one marked chip"), and drop `aria-hidden`. For an `<img>`, write that sentence as the `alt` text.
- Nothing in the art is text, so it never needs translating.

## Tips

- On a page with strong text contrast, set `--wt-ink` to your text colour for a crisper drawing. The fallbacks are mid-tones chosen to read on both light and dark backgrounds, so they are a little soft on either.
- The file uses `preserveAspectRatio="xMidYMid slice"`: it covers its box and crops the edges like `object-fit: cover`, so the drawing never distorts. Soften the whole drawing with `opacity` on the wrapper rather than changing the colours.
- At 50% opacity on a wrapper it works as a section texture behind text; at full strength it suits a hero or a footer.
- `circuit-board-field.svg` paints with a pattern defined by id (`wt-a025-board`). Browsers resolve `url(#id)` to the first match in the document, so if you inline it twice on one page with different colours, rename the ids in the second copy or the second one shows the first one's colours.
