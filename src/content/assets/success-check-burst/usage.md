A bold check inside a circle, with a burst of short radial ticks around it in two alternating lengths, turned off the clock positions so it never reads as a dial. One tick on the upper right has flown off as the vermilion dot. Use it on a confirmation screen, a success toast or the last step of a form: payment received, invite sent, all set.

## Files

| File | viewBox | Size | Use it at |
|---|---|---|---|
| `success-check-burst.svg` | `0 0 160 160` | 0.9 KB | 72 to 200px |
| `success-check-burst-small.svg` | `0 0 64 64` | 0.7 KB | 24 to 64px |

The `-small` file is redrawn for small sizes, not scaled down: no plate, eight ticks instead of twelve, a 2.5 stroke and a 4.5 check, so it still reads as a check at 24px next to a line of text. Use it in toasts, list rows and buttons; use the full drawing on a confirmation page.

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
<div class="check-burst" aria-hidden="true">
  <!-- paste the contents of success-check-burst.svg here -->
</div>
```

```css
.check-burst {
  --wt-ink: #66779A;
  --wt-accent: #D9482B;
  --wt-tint: #7E8AA0;
  width: 96px;
}
.check-burst svg {
  display: block;
  width: 100%;
  height: auto;
}
```

For a dark theme, override the same properties under your dark selector; nothing else changes.

## As an image

```html
<img src="/img/success-check-burst.svg" alt="" width="160" height="160">
```

An `<img>` cannot see your page's CSS, so it always shows the fallback colours. Inline the SVG when you want your own palette.

## Accessibility

- Used as decoration next to text that already says what it means, hide it: `aria-hidden="true"` on the inline wrapper, or `alt=""` on an `<img>`.
- When the picture carries meaning on its own, keep `role="img"` on the `<svg>` with its `<title>` ("A check in a circle with a burst of ticks"), and drop `aria-hidden`. For an `<img>`, write that sentence as the `alt` text.
- Nothing in the art is text, so it never needs translating.

## Tips

- On a page with strong text contrast, set `--wt-ink` to your text colour for a crisper drawing. The fallbacks are mid-tones chosen to read on both light and dark backgrounds, so they are a little soft on either.
- The check is drawn at twice the weight of the ring and ticks (4 in the full file, 4.5 in the small one), the one place in the collection that breaks the single stroke weight, so the eye lands on the check first.
- Use the full drawing once per screen, at the moment of success. In a toast or a list row, use the `-small` file at the height of the text beside it.
- If you animate it, fade or scale the whole SVG in once (and respect `prefers-reduced-motion`); the ticks are one path, so they move together.
