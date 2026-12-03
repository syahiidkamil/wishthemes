Three dividers for the seam between two page sections: four parallel contour strokes, one wave with ruler ticks every 24 units, and a stepped square wave. Each one fills the area under its line with `--wt-surface`, which you set to the background of the section below so the divider melts into it.

## Files

| File | viewBox | Size | Use it at |
|---|---|---|---|
| `wave-contours.svg` | `0 0 1440 120` | 1.0 KB | full width, 48 to 120px tall |
| `wave-ruled.svg` | `0 0 1440 120` | 1.3 KB | full width, 48 to 120px tall |
| `wave-stepped.svg` | `0 0 1440 120` | 0.5 KB | full width, 48 to 120px tall |

## Colours

Every colour in the art is a CSS custom property with a fallback, so the file looks right with nothing set. These are the ones this set reads:

| Property | Fallback | Role |
|---|---|---|
| `--wt-ink` | `#66779A` | All line work. Lighter lines (grids, handles, construction) are this colour at a lower stroke opacity. |
| `--wt-surface` | `#7E8AA0` | The solid area under the wave. Set it to the background of the section below. |

## Inline, in your colours

Paste the SVG markup inside a wrapper and set the properties on the wrapper. Change the values to your palette:

```html
<div class="divider" aria-hidden="true">
  <!-- paste the contents of wave-contours.svg here -->
</div>
```

```css
.divider {
  --wt-ink: #66779A;
  --wt-surface: #ffffff; /* the background of the next section */
  line-height: 0;
  margin-bottom: -1px; /* no hairline gap between divider and section */
}
.divider svg {
  display: block;
  width: 100%;
  height: 96px; /* any height: the wave stretches, the strokes stay 2px */
}
```

For a dark theme, override the same properties under your dark selector; nothing else changes.

## As an image

```html
<img src="/img/wave-contours.svg" alt="" width="1440" height="120" style="display:block;width:100%;height:96px">
```

An `<img>` cannot see your page's CSS, so it always shows the fallback colours. Inline the SVG when you want your own palette. For a divider that means `--wt-surface` stays at its mid-tone fallback, so inline it whenever the colour has to match the next section.

## Accessibility

- Used as decoration next to text that already says what it means, hide it: `aria-hidden="true"` on the inline wrapper, or `alt=""` on an `<img>`.
- When the picture carries meaning on its own, keep `role="img"` on the `<svg>` with its `<title>` ("Divider of four contour lines"), and drop `aria-hidden`. For an `<img>`, write that sentence as the `alt` text.
- Nothing in the art is text, so it never needs translating.

## Tips

- On a page with strong text contrast, set `--wt-ink` to your text colour for a crisper drawing. The fallbacks are mid-tones chosen to read on both light and dark backgrounds, so they are a little soft on either.
- Set `--wt-surface` to the background of the section below. That is what makes the divider read as the top edge of the next section.
- The files use `preserveAspectRatio="none"`, so they stretch to any width and any height you give them, and `vector-effect="non-scaling-stroke"`, so the lines stay 2px however far they stretch.
- To put a divider at the top of a section instead, flip it with `transform: scaleY(-1)` and set `--wt-surface` to the section above.
