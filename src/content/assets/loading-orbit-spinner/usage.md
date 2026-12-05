A loading spinner drawn as an orbit instead of the usual ring of fading dots. A vermilion dot sits still at the centre; two rings circle it. Two ink dots ride the outer ring, each with a faint trail, and one dot in `--wt-accent-2` rides the inner ring in the opposite direction at a faster pace. The disc sits on its offset plate like every piece in the family. The motion is two CSS keyframes inside the file, with no script and no font. Under `prefers-reduced-motion: reduce` the animation is switched off and what is left is a calm orbit diagram, so the file is still a fair picture at rest. The small file is redrawn for 16 to 48 pixels: no plate, no trails, a 2.5 stroke. Use it for page and button loading, uploads and any wait that needs a face.

## Files

| File | viewBox | Size | Use it at |
|---|---|---|---|
| `loading-orbit-spinner.svg` | `0 0 160 160` | 1.6 KB | 48 to 160px |
| `loading-orbit-spinner-small.svg` | `0 0 64 64` | 1.1 KB | 16 to 48px |

## Colours

Every colour in the art is a CSS custom property with a fallback, so the file looks right with nothing set. These are the ones this set reads:

| Property | Fallback | Role |
|---|---|---|
| `--wt-ink` | `#66779A` | The two rings, their trails and the two outer dots. |
| `--wt-accent` | `#D9482B` | The centre dot the others circle. It never moves. |
| `--wt-accent-2` | `#23867C` | The inner dot, which turns the other way. |
| `--wt-tint` | `#7E8AA0` | The offset plate behind the main object, always drawn at 16% opacity. |

## Inline, in your colours

Paste the SVG markup inside a wrapper and set the properties on the wrapper. Change the values to your palette:

```html
<div class="spinner" aria-hidden="true">
  <!-- paste the contents of loading-orbit-spinner.svg here -->
</div>
```

```css
.spinner {
  --wt-ink: #66779A;
  --wt-accent: #D9482B;
  --wt-accent-2: #23867C;
  --wt-tint: #7E8AA0;
  width: 64px;
}
.spinner svg {
  display: block;
  width: 100%;
  height: auto;
}
```

For a dark theme, override the same properties under your dark selector; nothing else changes.

## As an image

```html
<img src="/img/loading-orbit-spinner.svg" alt="" width="64" height="64">
```

An `<img>` cannot see your page's CSS, so it always shows the fallback colours. Inline the SVG when you want your own palette.

## Motion

The animation lives in a `<style>` element inside each file: the outer group turns clockwise in 2.4 seconds, the inner group turns the other way in 1.6 seconds, both linear and endless. Class and keyframe names are prefixed `wt-a044-`, and both files carry identical rules, so inlining both on one page is safe. When the SVG is inline you can change the pace from your own CSS:

```css
.wt-a044-outer { animation-duration: 3.6s; }
.wt-a044-inner { animation-duration: 2.4s; }
.spinner--paused .wt-a044-outer,
.spinner--paused .wt-a044-inner { animation-play-state: paused; }
```

Through `<img>` the file plays on its own and cannot be restyled. In Chromium, `prefers-reduced-motion` stops it inline and through `<img>`. Firefox and Safari were not tested.

## As a loading indicator

A spinner on its own says nothing to a screen reader. Put it in a live region with a text status:

```html
<div role="status" class="spinner">
  <!-- paste the contents of loading-orbit-spinner.svg here, with aria-hidden="true" on the <svg> -->
  <span class="visually-hidden">Loading</span>
</div>
```

## Accessibility

- Used as decoration next to text that already says what it means, hide it: `aria-hidden="true"` on the inline wrapper, or `alt=""` on an `<img>`.
- When the picture carries meaning on its own, keep `role="img"` on the `<svg>` with its `<title>` (for `loading-orbit-spinner.svg`: "An orbit spinner: three dots circling a vermilion centre"), and drop `aria-hidden`. For an `<img>`, write that sentence as the `alt` text.
- Nothing in the art is text, so it never needs translating.

## Tips

- On a page with strong text contrast, set `--wt-ink` to your text colour for a crisper drawing. The fallbacks are mid-tones chosen to read on both light and dark backgrounds, so they are a little soft on either.
- Below 48px wide use the small file: the full drawing's 2px strokes and trails turn to mush at that size.
- Keep the loader on screen for at least a third of a second once it appears, or it reads as a flicker.
