A sheet of measured paper offcuts thrown from one point: about forty pieces of five kinds (pills, rounded squares, rings, triangles and short strips) on concentric rings round the origin, each turned to point away from it, none touching another. Most are ink outlines, a few are filled at 35% or drawn in `--wt-accent-2`, the outer ring fades to 50% and the big pills carry the offset plate. The origin is the vermilion dot in a ring. There are no stars, no sparkles and no rainbow. Use it behind or around a success message, a milestone or a first purchase; the `-small` file is redrawn with fewer, larger pieces for toasts and list rows.

## Files

| File | viewBox | Size | Use it at |
|---|---|---|---|
| `confetti-burst.svg` | `0 0 320 240` | 3.4 KB | 240 to 480px wide |
| `confetti-burst-small.svg` | `0 0 160 120` | 1.8 KB | 96 to 200px wide |

The `-small` file is redrawn for small sizes, not scaled down: fewer and larger pieces, a heavier 2.5 stroke and no plate, so it stays readable at 96px.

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
<div class="confetti-art" aria-hidden="true">
  <!-- paste the contents of confetti-burst.svg here -->
</div>
```

```css
.confetti-art {
  --wt-ink: #66779A;
  --wt-accent: #D9482B;
  --wt-accent-2: #23867C;
  --wt-tint: #7E8AA0;
  width: 320px;
}
.confetti-art svg {
  display: block;
  width: 100%;
  height: auto;
}
```

For a dark theme, override the same properties under your dark selector; nothing else changes.

## As an image

```html
<img src="/img/confetti-burst.svg" alt="" width="320" height="240">
```

An `<img>` cannot see your page's CSS, so it always shows the fallback colours. Inline the SVG when you want your own palette.

## Accessibility

- Used as decoration next to text that already says what it means, hide it: `aria-hidden="true"` on the inline wrapper, or `alt=""` on an `<img>`.
- When the picture carries meaning on its own, keep `role="img"` on the `<svg>` with its `<title>` ("Confetti: paper offcuts thrown outward from one vermilion point"), and drop `aria-hidden`. For an `<img>`, write that sentence as the `alt` text.
- Nothing in the art is text, so it never needs translating.

## Tips

- On a page with strong text contrast, set `--wt-ink` to your text colour for a crisper drawing. The fallbacks are mid-tones chosen to read on both light and dark backgrounds, so they are a little soft on either.
- Use the full drawing once per screen, at the moment of success, centred on the message it celebrates. In a toast or a list row, use the `-small` file.
- If you animate it, fade or scale the whole SVG in once (and respect `prefers-reduced-motion`); the pieces are plain shapes, so it also works as a static frame.
