The site's own star mark, redrawn the way the rest of the family is drawn. The logo is a rounded five-point star with a smaller star inset in it and a four-point glint at its centre. Here the outline sits on its offset plate, the inset star is the same ink at half strength, and the circle through the five tips and the five radii to the centre are left in as construction lines, so it reads as a sketch of the mark rather than the mark itself. The glint is reduced to the vermilion dot where the five radii meet: a sparkle shape is outside the family, and the dot keeps the logo's centre of attention. The repo has no separate character mascot, and the star is what stands in for one. Use it as a brand accent, a signature at the end of a page, or a watermark on a hero.

## Files

| File | viewBox | Size | Use it at |
|---|---|---|---|
| `wishthemes-star-sketch.svg` | `0 0 240 240` | 1.7 KB | 120 to 480px wide |

## Colours

Every colour in the art is a CSS custom property with a fallback, so the file looks right with nothing set. These are the ones this set reads:

| Property | Fallback | Role |
|---|---|---|
| `--wt-ink` | `#66779A` | The star's outline, and at lower stroke opacity the inset star, the construction circle and the five radii. |
| `--wt-accent` | `#D9482B` | The centre dot, where the logo has its four-point glint. |
| `--wt-tint` | `#7E8AA0` | The offset plate behind the main object, always drawn at 16% opacity. |

## Inline, in your colours

Paste the SVG markup inside a wrapper and set the properties on the wrapper. Change the values to your palette:

```html
<div class="star" aria-hidden="true">
  <!-- paste the contents of wishthemes-star-sketch.svg here -->
</div>
```

```css
.star {
  --wt-ink: #66779A;
  --wt-accent: #D9482B;
  --wt-tint: #7E8AA0;
  width: 240px;
}
.star svg {
  display: block;
  width: 100%;
  height: auto;
}
```

For a dark theme, override the same properties under your dark selector; nothing else changes.

## As an image

```html
<img src="/img/wishthemes-star-sketch.svg" alt="" width="240" height="240">
```

An `<img>` cannot see your page's CSS, so it always shows the fallback colours. Inline the SVG when you want your own palette.

## Accessibility

- Used as decoration next to text that already says what it means, hide it: `aria-hidden="true"` on the inline wrapper, or `alt=""` on an `<img>`.
- When the picture carries meaning on its own, keep `role="img"` on the `<svg>` with its `<title>` ("The Wish Themes star mark, sketched with its construction lines"), and drop `aria-hidden`. For an `<img>`, write that sentence as the `alt` text.
- Nothing in the art is text, so it never needs translating.

## Tips

- On a page with strong text contrast, set `--wt-ink` to your text colour for a crisper drawing. The fallbacks are mid-tones chosen to read on both light and dark backgrounds, so they are a little soft on either.
- This is a drawing of the mark, not the logo. For the site's real logo asset use the brand file in the repo (`public/wishthemes_logo.webp`).
- Below about 120px wide the construction lines and the inset star crowd the outline: show a plain star there.
