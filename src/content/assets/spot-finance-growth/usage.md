Five bars rising on a baseline with a tick under each, every bar on its offset plate. A stepped line in `--wt-accent-2` climbs one step above each bar and ends on the vermilion dot. There is no currency sign and no number, so it works for revenue, savings or any metric that grows. Use it in a feature card about reporting, billing or growth.

## Files

| File | viewBox | Size | Use it at |
|---|---|---|---|
| `spot-finance-growth.svg` | `0 0 240 180` | 1.2 KB | 200 to 320px wide |

## Colours

Every colour in the art is a CSS custom property with a fallback, so the file looks right with nothing set. These are the ones this set reads:

| Property | Fallback | Role |
|---|---|---|
| `--wt-ink` | `#66779A` | All line work. Lighter lines (grids, handles, construction) are this colour at a lower stroke opacity. |
| `--wt-accent` | `#D9482B` | The one focal mark. Keep it the strongest colour on the page around it. |
| `--wt-accent-2` | `#23867C` | A second data series or secondary mark. |
| `--wt-tint` | `#7E8AA0` | The offset plate behind the main object, always drawn at 16% opacity. |

## Inline, in your colours

Paste the SVG markup inside a wrapper and set the properties on the wrapper. Change the values to your palette:

```html
<div class="spot-art" aria-hidden="true">
  <!-- paste the contents of spot-finance-growth.svg here -->
</div>
```

```css
.spot-art {
  --wt-ink: #66779A;
  --wt-accent: #D9482B;
  --wt-accent-2: #23867C;
  --wt-tint: #7E8AA0;
  width: 240px;
}
.spot-art svg {
  display: block;
  width: 100%;
  height: auto;
}
```

For a dark theme, override the same properties under your dark selector; nothing else changes.

## As an image

```html
<img src="/img/spot-finance-growth.svg" alt="" width="240" height="180">
```

An `<img>` cannot see your page's CSS, so it always shows the fallback colours. Inline the SVG when you want your own palette.

## Accessibility

- Used as decoration next to text that already says what it means, hide it: `aria-hidden="true"` on the inline wrapper, or `alt=""` on an `<img>`.
- When the picture carries meaning on its own, keep `role="img"` on the `<svg>` with its `<title>` ("Five bars rising under a stepped line"), and drop `aria-hidden`. For an `<img>`, write that sentence as the `alt` text.
- Nothing in the art is text, so it never needs translating.

## Tips

- On a page with strong text contrast, set `--wt-ink` to your text colour for a crisper drawing. The fallbacks are mid-tones chosen to read on both light and dark backgrounds, so they are a little soft on either.
- Spots are made for feature cards and side-by-side benefit rows: give each card the same width and the three spots line up, since they share one viewBox and one baseline position.
- Strokes scale with the drawing. Below about 200px wide they get thin; above about 360px use a hero scene instead.
