Six promo and award marks drawn as flat patterns, with no gradient, glare, star, numeral or lettering. `badge-rosette.svg` is a medal with two notched tails that start on its rim. `badge-banner.svg` is a folded banner with notched tails behind it and a rivet at each end, left empty for the host's own words. `badge-corner.svg` is a card with a ribbon across its top right corner. `badge-tag.svg` is a pointed label with a punched hole and two text bars. `badge-shield.svg` has an inset edge and a jewel. `badge-seal.svg` is a 12-point sticker with an inner ring. Each sits on its offset plate and carries one vermilion point. Use them as awards, promos, trust marks and status labels, and put your own text on the banner and the ribbon in HTML.

## Files

| File | viewBox | Size | Use it at |
|---|---|---|---|
| `badge-rosette.svg` | `0 0 160 160` | 0.9 KB | 64 to 200px |
| `badge-banner.svg` | `0 0 240 96` | 0.8 KB | 160 to 360px wide |
| `badge-corner.svg` | `0 0 160 160` | 0.8 KB | 96 to 240px |
| `badge-tag.svg` | `0 0 160 160` | 0.7 KB | 64 to 200px |
| `badge-shield.svg` | `0 0 160 160` | 0.8 KB | 64 to 200px |
| `badge-seal.svg` | `0 0 160 160` | 1.1 KB | 64 to 200px |

## Colours

Every colour in the art is a CSS custom property with a fallback, so the file looks right with nothing set. These are the ones this set reads:

| Property | Fallback | Role |
|---|---|---|
| `--wt-ink` | `#66779A` | All line work. Lighter lines (grids, handles, construction) are this colour at a lower stroke opacity. |
| `--wt-accent` | `#D9482B` | The one focal point: the medal's centre, the banner's rivet, the corner ribbon's pin, the tag's hole, the shield's jewel and the seal's centre. |
| `--wt-tint` | `#7E8AA0` | The offset plate behind the main object, always drawn at 16% opacity. |

## Inline, in your colours

Paste the SVG markup inside a wrapper and set the properties on the wrapper. Change the values to your palette:

```html
<div class="badge" aria-hidden="true">
  <!-- paste the contents of badge-rosette.svg here -->
</div>
```

```css
.badge {
  --wt-ink: #66779A;
  --wt-accent: #D9482B;
  --wt-tint: #7E8AA0;
  width: 120px;
}
.badge svg {
  display: block;
  width: 100%;
  height: auto;
}
```

For a dark theme, override the same properties under your dark selector; nothing else changes.

## As an image

```html
<img src="/img/badge-rosette.svg" alt="" width="120" height="120">
```

An `<img>` cannot see your page's CSS, so it always shows the fallback colours. Inline the SVG when you want your own palette.

## Putting words on them

The art has no text on purpose, so it never needs translating and never clashes with your type. Lay the words on top in HTML. On `badge-banner.svg` the band runs from x 48 to 192 and y 16 to 56 of the `0 0 240 96` box, which is 20% to 80% of the width and 17% to 58% of the height:

```html
<div class="badge-banner">
  <!-- paste the contents of badge-banner.svg here -->
  <span class="badge-banner__text">Your words</span>
</div>
```

```css
.badge-banner { position: relative; width: 240px; }
.badge-banner__text {
  position: absolute;
  left: 20%; right: 20%; top: 17%; height: 41%;
  display: grid; place-items: center;
}
```

## Accessibility

- Used as decoration next to text that already says what it means, hide it: `aria-hidden="true"` on the inline wrapper, or `alt=""` on an `<img>`.
- When the picture carries meaning on its own, keep `role="img"` on the `<svg>` with its `<title>` (for `badge-rosette.svg`: "A rosette with two ribbon tails"), and drop `aria-hidden`. For an `<img>`, write that sentence as the `alt` text.
- Nothing in the art is text, so it never needs translating.

## Tips

- On a page with strong text contrast, set `--wt-ink` to your text colour for a crisper drawing. The fallbacks are mid-tones chosen to read on both light and dark backgrounds, so they are a little soft on either.
- For a promo that has to shout, set `--wt-accent` and `--wt-ink` to the same strong colour: the badge reads as a stamp.
- Below 64px wide the 2px strokes and the inset edges crowd; use the rosette or the seal there, which have the fewest lines.
