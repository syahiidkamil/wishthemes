A drafting grid for the back of a hero: 24-unit squares with every fourth line heavier, fading to nothing at the edges. One intersection carries a registration crosshair, a vermilion point and a soft glow of the accent, so a headline placed under it has somewhere to sit. It fills its box like a photo would, cropping instead of stretching.

## Files

| File | viewBox | Size | Use it at |
|---|---|---|---|
| `grid-glow-background.svg` | `0 0 1440 900` | 2.5 KB | full-bleed behind a hero |

## Colours

Every colour in the art is a CSS custom property with a fallback, so the file looks right with nothing set. These are the ones this set reads:

| Property | Fallback | Role |
|---|---|---|
| `--wt-ink` | `#66779A` | All line work. Lighter lines (grids, handles, construction) are this colour at a lower stroke opacity. |
| `--wt-accent` | `#D9482B` | The one focal mark. Keep it the strongest colour on the page around it. |

## Inline, in your colours

Paste the SVG markup inside a wrapper and set the properties on the wrapper. Change the values to your palette:

```html
<section class="hero">
  <div class="hero-grid" aria-hidden="true">
    <!-- paste the contents of grid-glow-background.svg here -->
  </div>
  <h1>Your headline</h1>
</section>
```

```css
.hero {
  position: relative;
  isolation: isolate;
}
.hero-grid {
  --wt-ink: #66779A;
  --wt-accent: #D9482B;
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
}
.hero-grid svg {
  display: block;
  width: 100%;
  height: 100%;
}
```

For a dark theme, override the same properties under your dark selector; nothing else changes.

## As an image

```html
<img src="/img/grid-glow-background.svg" alt="" width="1440" height="900" style="width:100%;height:100%;object-fit:cover">
```

An `<img>` cannot see your page's CSS, so it always shows the fallback colours. Inline the SVG when you want your own palette.

## Accessibility

- Used as decoration next to text that already says what it means, hide it: `aria-hidden="true"` on the inline wrapper, or `alt=""` on an `<img>`.
- When the picture carries meaning on its own, keep `role="img"` on the `<svg>` with its `<title>` ("Drafting grid with one marked intersection"), and drop `aria-hidden`. For an `<img>`, write that sentence as the `alt` text.
- Nothing in the art is text, so it never needs translating.

## Tips

- On a page with strong text contrast, set `--wt-ink` to your text colour for a crisper drawing. The fallbacks are mid-tones chosen to read on both light and dark backgrounds, so they are a little soft on either.
- The file uses `preserveAspectRatio="xMidYMid slice"`: it covers its box and crops the edges like `object-fit: cover`, so the squares never distort. The marked intersection sits at the horizontal centre, a little above the middle, which is where a centred headline usually goes.
- Grid lines use `vector-effect="non-scaling-stroke"`, so they stay 2px on any screen. On a busy page, soften the whole grid with `opacity` on the wrapper rather than changing the colours.
- The glow is a radial gradient of `--wt-accent` from 30% to nothing. Set the accent to your brand colour and the glow follows.
- `grid-glow-background.svg` paints with a gradient or pattern defined by id (`wt-a021-fade`, `wt-a021-glow`). Browsers resolve `url(#id)` to the first match in the document, so if you inline it twice on one page with different colours, rename the ids in the second copy or the second one shows the first one's colours.
