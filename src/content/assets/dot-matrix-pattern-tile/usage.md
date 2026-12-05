A drafting sheet's punch lattice: fine round dots every 12 units in the ink at 60%, and one heavier solid dot in every 48-unit repeat, like the heavy lines of the grid background. The tile repeats with no seam. The field file shows the same tile as an inline pattern on 640 by 400 with one registration point, a vermilion dot ringed in the ink. Use the tile as a texture behind a section, a card or a hero; use the field to preview it or to drop in as a ready-made background.

## Files

| File | viewBox | Size | Use it at |
|---|---|---|---|
| `dot-matrix-field.svg` | `0 0 640 400` | 0.9 KB | behind a section, any size |
| `dot-matrix-tile.svg` | `0 0 48 48` | 0.5 KB | as a CSS background, any `background-size` |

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
    <!-- paste the contents of dot-matrix-field.svg here -->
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

`dot-matrix-tile.svg` is one seamless repeat, 48 by 48 units. Use it where a texture goes behind content, and size it to taste with `background-size`:

```css
.textured {
  background-image: url("/img/dot-matrix-tile.svg");
  background-size: 48px 48px;
}
```

A CSS background is an image, so it shows the fallback colours. To use your own, repeat the tile's drawing inside an inline `<pattern>`. The drawing is the content of the file, pasted as it is:

```html
<svg width="100%" height="100%" aria-hidden="true" class="texture">
  <defs>
    <pattern id="my-texture" width="48" height="48" patternUnits="userSpaceOnUse">
      <!-- paste the drawing from dot-matrix-tile.svg, everything inside its <svg> after the <title> -->
    </pattern>
  </defs>
  <rect width="100%" height="100%" fill="url(#my-texture)"/>
</svg>
```

The tile has no accent, so a repeat reads as a calm texture and never becomes a polka dot; the vermilion point exists only in the field file. To mark one spot in your own layout, draw a single `--wt-accent` dot over the texture.

## As an image

```html
<img src="/img/dot-matrix-field.svg" alt="" width="640" height="400" style="width:100%;height:100%;object-fit:cover">
```

An `<img>` cannot see your page's CSS, so it always shows the fallback colours. Inline the SVG when you want your own palette.

## Accessibility

- Used as decoration next to text that already says what it means, hide it: `aria-hidden="true"` on the inline wrapper, or `alt=""` on an `<img>`.
- When the picture carries meaning on its own, keep `role="img"` on the `<svg>` with its `<title>` ("Dot-matrix field with one marked point"), and drop `aria-hidden`. For an `<img>`, write that sentence as the `alt` text.
- Nothing in the art is text, so it never needs translating.

## Tips

- On a page with strong text contrast, set `--wt-ink` to your text colour for a crisper drawing. The fallbacks are mid-tones chosen to read on both light and dark backgrounds, so they are a little soft on either.
- The file uses `preserveAspectRatio="xMidYMid slice"`: it covers its box and crops the edges like `object-fit: cover`, so the drawing never distorts. Soften the whole drawing with `opacity` on the wrapper rather than changing the colours.
- Keep `background-size` at a multiple of the tile (48, 96, 144) so the dots land on whole pixels and stay crisp.
- `dot-matrix-field.svg` paints with a pattern defined by id (`wt-a022-dots`). Browsers resolve `url(#id)` to the first match in the document, so if you inline it twice on one page with different colours, rename the ids in the second copy or the second one shows the first one's colours.
