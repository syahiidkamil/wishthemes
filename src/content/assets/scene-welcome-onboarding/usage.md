An entrance drawn on a floor plan, looking straight down: a room in double-line walls on its plate, the front door standing open into the room with the arc it swung through, a doormat of three bars at the threshold, a plant in `--wt-accent-2` and a desk with its keyboard and chair. A dashed route, the first steps not yet taken, comes in through the opening, turns at 45 degrees and ends on the vermilion dot beside the desk. No figure, no lettering, no balloon: the welcome is the open door and a route laid out for the visitor. Use it on a signup welcome, a first-run screen or an onboarding step.

## Files

| File | viewBox | Size | Use it at |
|---|---|---|---|
| `scene-welcome-onboarding.svg` | `0 0 640 480` | 1.6 KB | 480px wide and up |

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
<div class="scene-art" aria-hidden="true">
  <!-- paste the contents of scene-welcome-onboarding.svg here -->
</div>
```

```css
.scene-art {
  --wt-ink: #66779A;
  --wt-accent: #D9482B;
  --wt-accent-2: #23867C;
  --wt-tint: #7E8AA0;
  width: 560px;
}
.scene-art svg {
  display: block;
  width: 100%;
  height: auto;
}
```

For a dark theme, override the same properties under your dark selector; nothing else changes.

## As an image

```html
<img src="/img/scene-welcome-onboarding.svg" alt="" width="640" height="480">
```

An `<img>` cannot see your page's CSS, so it always shows the fallback colours. Inline the SVG when you want your own palette.

## Accessibility

- Used as decoration next to text that already says what it means, hide it: `aria-hidden="true"` on the inline wrapper, or `alt=""` on an `<img>`.
- When the picture carries meaning on its own, keep `role="img"` on the `<svg>` with its `<title>` ("Welcome: an open door, a mat and a route to the first desk, on a floor plan"), and drop `aria-hidden`. For an `<img>`, write that sentence as the `alt` text.
- Nothing in the art is text, so it never needs translating.

## Tips

- On a page with strong text contrast, set `--wt-ink` to your text colour for a crisper drawing. The fallbacks are mid-tones chosen to read on both light and dark backgrounds, so they are a little soft on either.
- Strokes scale with the drawing. Below about 400px wide the lines get thin, so give the scene room or use an empty state there instead.
- The dashed route is the part to talk about: put the first step of your onboarding in the headline beside it, so the picture and the copy point at the same place.
