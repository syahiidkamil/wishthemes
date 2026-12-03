Six marks to put under one word of a headline: a single line, a double line, a wave, a zigzag, a looped line and a brush swash. They are drawn freehand in `--wt-accent`, stretch to the width of whatever word they sit under, and keep a 2.5px stroke however far they stretch. The swash is the one filled shape, at 35% opacity, so it reads as a highlighter pass.

## Files

| File | viewBox | Size | Use it at |
|---|---|---|---|
| `underline-double.svg` | `0 0 240 24` | 0.5 KB | under a word, any size |
| `underline-loop.svg` | `0 0 240 24` | 1.4 KB | under a word, any size |
| `underline-single.svg` | `0 0 240 24` | 0.4 KB | under a word, any size |
| `underline-swash.svg` | `0 0 240 24` | 0.9 KB | under a word, any size |
| `underline-wavy.svg` | `0 0 240 24` | 0.5 KB | under a word, any size |
| `underline-zigzag.svg` | `0 0 240 24` | 0.8 KB | under a word, any size |

All six use `preserveAspectRatio="none"` and `vector-effect="non-scaling-stroke"`: they stretch to the width and height of the box you give them, and the line stays 2.5px whatever the stretch.

## Colours

Every colour in the art is a CSS custom property with a fallback, so the file looks right with nothing set. These are the ones this set reads:

| Property | Fallback | Role |
|---|---|---|
| `--wt-accent` | `#D9482B` | The one focal mark. Keep it the strongest colour on the page around it. |

## Under a word

Wrap the word in a `position: relative` span and paste the SVG inside the span, after the word. The SVG is placed absolutely under the text, sized in `em` so it follows the font size, and drawn behind the letters. Add `aria-hidden="true"` to the pasted `<svg>` tag so a screen reader reads only the word:

```html
<h1>Ship it <span class="wt-underline">faster<svg aria-hidden="true" ...><!-- the rest of underline-single.svg --></svg></span></h1>
```

```css
.wt-underline {
  --wt-accent: #D9482B;
  position: relative;
  display: inline-block;
  isolation: isolate; /* lets the mark sit behind the letters, not behind the page */
  white-space: nowrap;
}
.wt-underline svg,
.wt-underline img {
  position: absolute;
  z-index: -1;
  left: -2%;
  bottom: -0.22em;
  width: 104%;
  height: 0.32em;
  overflow: visible;
  pointer-events: none;
}
```

Tested with real words at 18px in running text and at 48px and 72px in headlines, inline and as an `<img>`, on light and dark backgrounds. `white-space: nowrap` keeps a marked phrase on one line, so the mark never splits across two.

For a dark theme, override the same properties under your dark selector; nothing else changes.

## As an image

```html
<span class="wt-underline">faster<img src="/img/underline-wavy.svg" alt=""></span>
```

An `<img>` cannot see your page's CSS, so it always shows the fallback colours. Inline the SVG when you want your own palette. The same CSS places the `<img>` under the word.

## Accessibility

- The mark is decoration; the word is the content. Put `aria-hidden="true"` on the `<svg>` itself (never on the span, which would hide the word too), or `alt=""` on an `<img>`.
- Emphasis that matters to the meaning belongs in the markup as well: wrap the word in `<em>` or `<strong>` inside the span, so it survives without the drawing.
- The mark sits behind the letters and does not change their contrast, except the swash, which tints the background under the lower half of the word. Check your text colour against that tint.

## Tips

- Mark one word or a short phrase per heading, the word that carries the promise. A whole underlined sentence reads as a link.
- The swash is a highlighter pass at 35% opacity, which is quiet on a dark background. On dark, raise it with `.wt-underline svg path { fill-opacity: 0.6; }`.
- Adjust `bottom` and `height` in the CSS to your typeface: a font with long descenders may want `bottom: -0.3em`.
