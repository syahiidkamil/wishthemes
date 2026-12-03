Six arrows, each one freehand stroke with an open two-line head: straight, curve up, curve down, a loop, a U-turn and a zigzag. The lines wander by a unit or two like a pen without a ruler, but they are the same pencil as the rest of the collection. They read only `--wt-ink`, so one property recolours all six. Put one beside a heading or a button to point at what matters, the way you would annotate a printout.

## Files

| File | viewBox | Size | Use it at |
|---|---|---|---|
| `arrow-curve-down.svg` | `0 0 160 96` | 0.5 KB | 80 to 200px wide |
| `arrow-curve-up.svg` | `0 0 160 96` | 0.5 KB | 80 to 200px wide |
| `arrow-loop.svg` | `0 0 160 96` | 0.6 KB | 80 to 200px wide |
| `arrow-straight.svg` | `0 0 160 96` | 0.5 KB | 80 to 200px wide |
| `arrow-u-turn.svg` | `0 0 160 96` | 0.6 KB | 80 to 200px wide |
| `arrow-zigzag.svg` | `0 0 160 96` | 0.5 KB | 80 to 200px wide |

## Colours

Every colour in the art is a CSS custom property with a fallback, so the file looks right with nothing set. These are the ones this set reads:

| Property | Fallback | Role |
|---|---|---|
| `--wt-ink` | `#66779A` | All line work. Lighter lines (grids, handles, construction) are this colour at a lower stroke opacity. |

## Inline, in your colours

Paste the SVG markup inside a wrapper and set the properties on the wrapper. Change the values to your palette:

```html
<div class="wt-arrow" aria-hidden="true">
  <!-- paste the contents of arrow-curve-down.svg here -->
</div>
```

```css
.wt-arrow {
  --wt-ink: #66779A;
  width: 120px;
}
.wt-arrow svg {
  display: block;
  width: 100%;
  height: auto;
}
```

For a dark theme, override the same properties under your dark selector; nothing else changes.

## As an image

```html
<img src="/img/arrow-curve-down.svg" alt="" width="160" height="96">
```

An `<img>` cannot see your page's CSS, so it always shows the fallback colours. Inline the SVG when you want your own palette.

## Accessibility

- Used as decoration next to text that already says what it means, hide it: `aria-hidden="true"` on the inline wrapper, or `alt=""` on an `<img>`.
- When the picture carries meaning on its own, keep `role="img"` on the `<svg>` with its `<title>` ("Hand-drawn arrow curving down"), and drop `aria-hidden`. For an `<img>`, write that sentence as the `alt` text.
- Nothing in the art is text, so it never needs translating.

## Tips

- On a page with strong text contrast, set `--wt-ink` to your text colour for a crisper drawing. The fallbacks are mid-tones chosen to read on both light and dark backgrounds, so they are a little soft on either.
- To point the other way, flip the wrapper with `transform: scaleX(-1)` (left) or `scaleY(-1)` (curve up becomes curve down). Rotate it for any other angle.
- Strokes scale with the drawing: at 120px wide the line is about 1.9px, which sits well beside a bold heading. Keep arrows between about 80 and 200px wide so they stay the same weight as the rest of the page.
- Point at one thing per view. Two arrows on one screen start to argue.
