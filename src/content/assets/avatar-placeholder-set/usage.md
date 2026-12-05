Six neutral stand-ins for a person who has no photo yet. Every one is the same glyph, a head circle over a shoulder curve, with no face, no hair and no expression, so none of them can suggest anyone in particular. They cover the states a product needs: `avatar-circle.svg` and `avatar-square.svg` are the framed forms for lists and cards, `avatar-bust.svg` is the glyph on its own, `avatar-pair.svg` stands for a group or a shared account, `avatar-empty.svg` is a dashed vacant seat with the vermilion dot where the head would be (invite someone, unassigned), and `avatar-status.svg` carries a presence badge clear of the ring. All six share the `0 0 96 96` viewBox, so they swap in place. Use them wherever an upload, a profile photo or a team member has not arrived yet.

## Files

| File | viewBox | Size | Use it at |
|---|---|---|---|
| `avatar-circle.svg` | `0 0 96 96` | 0.5 KB | 32 to 96px |
| `avatar-square.svg` | `0 0 96 96` | 0.5 KB | 32 to 96px |
| `avatar-bust.svg` | `0 0 96 96` | 0.5 KB | 32 to 96px |
| `avatar-pair.svg` | `0 0 96 96` | 0.7 KB | 40 to 112px |
| `avatar-empty.svg` | `0 0 96 96` | 0.5 KB | 32 to 96px |
| `avatar-status.svg` | `0 0 96 96` | 0.6 KB | 32 to 96px |

## Colours

Every colour in the art is a CSS custom property with a fallback, so the file looks right with nothing set. These are the ones this set reads:

| Property | Fallback | Role |
|---|---|---|
| `--wt-ink` | `#66779A` | All line work. Lighter lines (grids, handles, construction) are this colour at a lower stroke opacity. |
| `--wt-accent` | `#D9482B` | The presence badge on `avatar-status.svg` and the head of the vacant seat in `avatar-empty.svg`. The other four files carry no accent. |
| `--wt-tint` | `#7E8AA0` | The offset plate behind the main object, always drawn at 16% opacity. |

## Inline, in your colours

Paste the SVG markup inside a wrapper and set the properties on the wrapper. Change the values to your palette:

```html
<div class="avatar" aria-hidden="true">
  <!-- paste the contents of avatar-circle.svg here -->
</div>
```

```css
.avatar {
  --wt-ink: #66779A;
  --wt-accent: #D9482B;
  --wt-tint: #7E8AA0;
  width: 48px;
}
.avatar svg {
  display: block;
  width: 100%;
  height: auto;
}
```

For a dark theme, override the same properties under your dark selector; nothing else changes.

## As an image

```html
<img src="/img/avatar-circle.svg" alt="" width="48" height="48">
```

An `<img>` cannot see your page's CSS, so it always shows the fallback colours. Inline the SVG when you want your own palette.

## Accessibility

- Used as decoration next to text that already says what it means, hide it: `aria-hidden="true"` on the inline wrapper, or `alt=""` on an `<img>`.
- When the picture carries meaning on its own, keep `role="img"` on the `<svg>` with its `<title>` (for `avatar-circle.svg`: "Neutral avatar in a circle"), and drop `aria-hidden`. For an `<img>`, write that sentence as the `alt` text.
- Nothing in the art is text, so it never needs translating.

## Tips

- On a page with strong text contrast, set `--wt-ink` to your text colour for a crisper drawing. The fallbacks are mid-tones chosen to read on both light and dark backgrounds, so they are a little soft on either.
- Give every avatar in a list the same width: they share one viewBox and one centre, so a photo and a placeholder line up.
- At 32px wide the set still reads, with the dashed seat and the badge the faintest. Smaller than that the 2px stroke starts to fill the head, so use `avatar-bust.svg`, which has the fewest lines (not tested below 32px).
- For the presence badge, recolour only `--wt-accent` (green for online, amber for away) and leave the rest.
