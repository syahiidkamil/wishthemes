Three orbs drawn as contour lines instead of glows. Rings tighten towards a vermilion core and grow darker from the outside in, from 30% to full ink. `orb-contour` is centred, `orb-drift` pulls its core up and to the left like a peak on a map, and `orb-halftone` adds a dot field that fades out through a radial mask. Use them where a page would otherwise reach for a blurred gradient blob.

## Files

| File | viewBox | Size | Use it at |
|---|---|---|---|
| `orb-contour.svg` | `0 0 480 480` | 0.7 KB | 120 to 600px |
| `orb-drift.svg` | `0 0 480 480` | 0.8 KB | 120 to 600px |
| `orb-halftone.svg` | `0 0 480 480` | 1.0 KB | 120 to 600px |

## Colours

Every colour in the art is a CSS custom property with a fallback, so the file looks right with nothing set. These are the ones this set reads:

| Property | Fallback | Role |
|---|---|---|
| `--wt-ink` | `#66779A` | All line work. Lighter lines (grids, handles, construction) are this colour at a lower stroke opacity. |
| `--wt-accent` | `#D9482B` | The one focal mark. Keep it the strongest colour on the page around it. |

## Inline, in your colours

Paste the SVG markup inside a wrapper and set the properties on the wrapper. Change the values to your palette:

```html
<div class="orb" aria-hidden="true">
  <!-- paste the contents of orb-contour.svg here -->
</div>
```

```css
.orb {
  --wt-ink: #66779A;
  --wt-accent: #D9482B;
  width: 360px;
}
.orb svg {
  display: block;
  width: 100%;
  height: auto;
}
```

For a dark theme, override the same properties under your dark selector; nothing else changes.

## As an image

```html
<img src="/img/orb-contour.svg" alt="" width="480" height="480">
```

An `<img>` cannot see your page's CSS, so it always shows the fallback colours. Inline the SVG when you want your own palette.

## Accessibility

- Used as decoration next to text that already says what it means, hide it: `aria-hidden="true"` on the inline wrapper, or `alt=""` on an `<img>`.
- When the picture carries meaning on its own, keep `role="img"` on the `<svg>` with its `<title>` ("Contour orb: concentric rings around a vermilion core"), and drop `aria-hidden`. For an `<img>`, write that sentence as the `alt` text.
- Nothing in the art is text, so it never needs translating.

## Tips

- On a page with strong text contrast, set `--wt-ink` to your text colour for a crisper drawing. The fallbacks are mid-tones chosen to read on both light and dark backgrounds, so they are a little soft on either.
- Place an orb behind a hero or a feature block, partly off the edge of the section with `overflow: hidden` on the section. The rings carry their own opacity, so no extra blur or opacity is needed.
- `orb-halftone.svg` paints with a gradient or pattern defined by id (`wt-a020-dots`, `wt-a020-fade`). Browsers resolve `url(#id)` to the first match in the document, so if you inline it twice on one page with different colours, rename the ids in the second copy or the second one shows the first one's colours.
