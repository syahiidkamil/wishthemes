A triangulated survey net for the back of a hero: 13 by 9 points jittered and snapped to the 4-unit grid, each cell split along a pseudo-random diagonal, every shared edge drawn once in the ink at 50%. Under the lines, about a third of the facets carry `--wt-tint` at 16% and about a fifth carry `--wt-ink` at 8%, two flat tones that retone through two properties. One vertex is marked with the vermilion dot inside a ring. No gradient, no glow, no facet in its own colour.

## Files

| File | viewBox | Size | Use it at |
|---|---|---|---|
| `low-poly-mesh-background.svg` | `0 0 1440 900` | 7.9 KB | full-bleed behind a section |

## Colours

Every colour in the art is a CSS custom property with a fallback, so the file looks right with nothing set. These are the ones this set reads:

| Property | Fallback | Role |
|---|---|---|
| `--wt-ink` | `#66779A` | All line work. Lighter lines (grids, handles, construction) are this colour at a lower stroke opacity. |
| `--wt-accent` | `#D9482B` | The one focal mark. Keep it the strongest colour on the page around it. |
| `--wt-tint` | `#7E8AA0` | The offset plate behind the main object, always drawn at 16% opacity. |

## Inline, in your colours

Paste the SVG markup inside a wrapper and set the properties on the wrapper. Change the values to your palette:

```html
<section class="mesh">
  <div class="mesh-art" aria-hidden="true">
    <!-- paste the contents of low-poly-mesh-background.svg here -->
  </div>
  <h1>Your headline</h1>
</section>
```

```css
.mesh {
  position: relative;
  isolation: isolate;
}
.mesh-art {
  --wt-ink: #66779A;
  --wt-accent: #D9482B;
  --wt-tint: #7E8AA0;
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
}
.mesh-art svg {
  display: block;
  width: 100%;
  height: 100%;
}
```

For a dark theme, override the same properties under your dark selector; nothing else changes.

## As an image

```html
<img src="/img/low-poly-mesh-background.svg" alt="" width="1440" height="900" style="width:100%;height:100%;object-fit:cover">
```

An `<img>` cannot see your page's CSS, so it always shows the fallback colours. Inline the SVG when you want your own palette.

## Accessibility

- Used as decoration next to text that already says what it means, hide it: `aria-hidden="true"` on the inline wrapper, or `alt=""` on an `<img>`.
- When the picture carries meaning on its own, keep `role="img"` on the `<svg>` with its `<title>` ("A triangulated mesh in two flat tones with one vertex marked"), and drop `aria-hidden`. For an `<img>`, write that sentence as the `alt` text.
- Nothing in the art is text, so it never needs translating.

## Tips

- On a page with strong text contrast, set `--wt-ink` to your text colour for a crisper drawing. The fallbacks are mid-tones chosen to read on both light and dark backgrounds, so they are a little soft on either.
- The file uses `preserveAspectRatio="xMidYMid slice"`: it covers its box and crops the edges like `object-fit: cover`, so the drawing never distorts. Soften the whole drawing with `opacity` on the wrapper rather than changing the colours.
- The tones are the two fills: set `--wt-tint` to a neutral of your page for the lighter facets and `--wt-ink` to your text colour for the darker ones. The edge lines use the same ink.
