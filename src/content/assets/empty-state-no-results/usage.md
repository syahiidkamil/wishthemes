A magnifier held over a 4 by 3 patch of cells. Outside the glass every cell has content; inside it the cells are drawn larger and empty, with the one under the centre left as a dashed outline. The vermilion dot sits at the handle joint. Use it on a search or filter page that returned nothing, above a short heading and a way to clear the filters.

## Files

| File | viewBox | Size | Use it at |
|---|---|---|---|
| `empty-state-no-results.svg` | `0 0 320 240` | 2.1 KB | 200 to 400px wide |
| `empty-state-no-results-small.svg` | `0 0 160 120` | 1.5 KB | 96 to 160px wide |

The `-small` file is redrawn for small sizes, not scaled down: fewer cells and parts and a heavier 2.5 stroke, so it stays legible at 96px. Use it in tables, side panels and dropdowns; use the full drawing on a page.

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
<div class="empty-art" aria-hidden="true">
  <!-- paste the contents of empty-state-no-results.svg here -->
</div>
```

```css
.empty-art {
  --wt-ink: #66779A;
  --wt-accent: #D9482B;
  --wt-tint: #7E8AA0;
  width: 240px;
}
.empty-art svg {
  display: block;
  width: 100%;
  height: auto;
}
```

For a dark theme, override the same properties under your dark selector; nothing else changes.

## As an image

```html
<img src="/img/empty-state-no-results.svg" alt="" width="320" height="240">
```

An `<img>` cannot see your page's CSS, so it always shows the fallback colours. Inline the SVG when you want your own palette.

## Accessibility

- Used as decoration next to text that already says what it means, hide it: `aria-hidden="true"` on the inline wrapper, or `alt=""` on an `<img>`.
- When the picture carries meaning on its own, keep `role="img"` on the `<svg>` with its `<title>` ("No results: a magnifier over empty cells"), and drop `aria-hidden`. For an `<img>`, write that sentence as the `alt` text.
- Nothing in the art is text, so it never needs translating.

## Tips

- On a page with strong text contrast, set `--wt-ink` to your text colour for a crisper drawing. The fallbacks are mid-tones chosen to read on both light and dark backgrounds, so they are a little soft on either.
- Pair it with a one-line heading and the action that fixes the empty state. The drawing explains the mood; the button does the work.
