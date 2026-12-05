A shared task board in three lanes, as it looks while several people are on it: seven cards with title bars and label chips, one card that has just been moved (a dashed ghost where it sat, a dashed right-angled route, and the card landed in the next lane on a plate of its own), two live cursors with name tags in the ink and in `--wt-accent-2`, and the vermilion dot on the moved card's corner. There is no person in it: the team is present as cursors and as the evidence of their work. Registration crosshairs mark two corners. Made for the hero of a collaboration, project or whiteboard product.

## Files

| File | viewBox | Size | Use it at |
|---|---|---|---|
| `hero-scene-team-collaboration.svg` | `0 0 640 480` | 2.5 KB | 480px wide and up |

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
<div class="hero-art" aria-hidden="true">
  <!-- paste the contents of hero-scene-team-collaboration.svg here -->
</div>
```

```css
.hero-art {
  --wt-ink: #66779A;
  --wt-accent: #D9482B;
  --wt-accent-2: #23867C;
  --wt-tint: #7E8AA0;
  width: 560px;
}
.hero-art svg {
  display: block;
  width: 100%;
  height: auto;
}
```

For a dark theme, override the same properties under your dark selector; nothing else changes.

## As an image

```html
<img src="/img/hero-scene-team-collaboration.svg" alt="" width="640" height="480">
```

An `<img>` cannot see your page's CSS, so it always shows the fallback colours. Inline the SVG when you want your own palette.

## Accessibility

- Used as decoration next to text that already says what it means, hide it: `aria-hidden="true"` on the inline wrapper, or `alt=""` on an `<img>`.
- When the picture carries meaning on its own, keep `role="img"` on the `<svg>` with its `<title>` ("A shared task board with two live cursors and a card just moved to the next lane"), and drop `aria-hidden`. For an `<img>`, write that sentence as the `alt` text.
- Nothing in the art is text, so it never needs translating.

## Tips

- On a page with strong text contrast, set `--wt-ink` to your text colour for a crisper drawing. The fallbacks are mid-tones chosen to read on both light and dark backgrounds, so they are a little soft on either.
- Strokes scale with the drawing. Below about 400px wide the lines get thin, so give the scene room or use an empty state there instead.
- The two corner crosshairs are registration marks. Delete their two elements each if the scene sits in a tight frame.
