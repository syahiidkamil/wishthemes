Four dividers for the seam between two page sections, each a single curve instead of a wave: `curve-bowl.svg` dips in the middle, `curve-hill.svg` rises in the middle, `curve-swoop.svg` climbs from a low level to a high one, and `curve-plateau.svg` lifts a flat centre on rounded shoulders. The curve is the one edge of an area filled with `--wt-surface`, which you set to the background of the section below so the divider melts into it. Each file also shows how the curve was built: a dashed guide (the chord, or the levels it joins) and a dimension with end ticks that marks the rise. They are drawing aids and can be deleted for a plain curve. The set is meant to sit beside `wave-dividers`, which are contours and square waves, and does not repeat them.

## Files

| File | viewBox | Size | Use it at |
|---|---|---|---|
| `curve-bowl.svg` | `0 0 1440 120` | 0.8 KB | full width, 48 to 120px tall |
| `curve-hill.svg` | `0 0 1440 120` | 0.8 KB | full width, 48 to 120px tall |
| `curve-swoop.svg` | `0 0 1440 120` | 0.8 KB | full width, 48 to 120px tall |
| `curve-plateau.svg` | `0 0 1440 120` | 0.8 KB | full width, 48 to 120px tall |

## Colours

Every colour in the art is a CSS custom property with a fallback, so the file looks right with nothing set. These are the ones this set reads:

| Property | Fallback | Role |
|---|---|---|
| `--wt-ink` | `#66779A` | The edge of the curve, the guide and the dimension. The guide is the same colour at a lower stroke opacity. |
| `--wt-surface` | `#7E8AA0` | The solid area under the curve. Set it to the background of the section below. |

## Inline, in your colours

Paste the SVG markup inside a wrapper and set the properties on the wrapper. Change the values to your palette:

```html
<div class="divider" aria-hidden="true">
  <!-- paste the contents of curve-bowl.svg here -->
</div>
```

```css
.divider {
  --wt-ink: #66779A;
  --wt-surface: #7E8AA0;
  width: 1440px;
  line-height: 0;
  margin-bottom: -1px; /* no hairline gap between divider and section */
}
.divider svg {
  display: block;
  width: 100%;
  height: 96px; /* any height: the curve stretches, the strokes stay 2px */
}
```

For a dark theme, override the same properties under your dark selector; nothing else changes.

## As an image

```html
<img src="/img/curve-bowl.svg" alt="" width="1440" height="120" style="display:block;width:100%;height:96px">
```

An `<img>` cannot see your page's CSS, so it always shows the fallback colours. Inline the SVG when you want your own palette.

## Plain curve

Each file draws the area first, then the edge and the dimension together in one line group, then the dashed guide in a group of its own. For a divider with no construction, delete the second `<path>` of the first line group (the dimension) and the whole last `<g>` (the dashed guide). The area and the edge carry the whole shape.

## Accessibility

- Used as decoration next to text that already says what it means, hide it: `aria-hidden="true"` on the inline wrapper, or `alt=""` on an `<img>`.
- When the picture carries meaning on its own, keep `role="img"` on the `<svg>` with its `<title>` (for `curve-bowl.svg`: "A divider in a single shallow bowl curve"), and drop `aria-hidden`. For an `<img>`, write that sentence as the `alt` text.
- Nothing in the art is text, so it never needs translating.

## Tips

- On a page with strong text contrast, set `--wt-ink` to your text colour for a crisper drawing. The fallbacks are mid-tones chosen to read on both light and dark backgrounds, so they are a little soft on either.
- Set `--wt-surface` to the background of the section below. That is what makes the divider read as the top edge of the next section.
- The files use `preserveAspectRatio="none"`, so they stretch to any width and any height you give them, and `vector-effect="non-scaling-stroke"`, so the lines stay 2px however far they stretch. The dashes stay 2 by 5 for the same reason.
- To put a divider at the top of a section instead, flip it with `transform: scaleY(-1)` and set `--wt-surface` to the section above.
- There is no vermilion dot here: on a graphic that stretches without keeping its proportions, a circle would turn into an ellipse.
