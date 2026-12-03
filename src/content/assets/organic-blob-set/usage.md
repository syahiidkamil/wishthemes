Four specimen blobs, large to small, each an ink outline on its offset plate with its anchor points and curve handles shown: small squares at the handle ends, thin lines back to the curve. The smallest is filled vermilion. Scatter them behind a section at different sizes and rotations; they read as a designer's working drawing rather than a soft gradient shape.

## Files

| File | viewBox | Size | Use it at |
|---|---|---|---|
| `blob-1.svg` | `0 0 240 240` | 1.3 KB | 120 to 600px |
| `blob-2.svg` | `0 0 240 240` | 1.1 KB | 120 to 600px |
| `blob-3.svg` | `0 0 240 240` | 1.1 KB | 120 to 600px |
| `blob-4.svg` | `0 0 240 240` | 1.3 KB | 120 to 600px |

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
<div class="blob" aria-hidden="true">
  <!-- paste the contents of blob-1.svg here -->
</div>
```

```css
.blob {
  --wt-ink: #66779A;
  --wt-accent: #D9482B;
  --wt-tint: #7E8AA0;
  width: 200px;
}
.blob svg {
  display: block;
  width: 100%;
  height: auto;
}
```

For a dark theme, override the same properties under your dark selector; nothing else changes.

## As an image

```html
<img src="/img/blob-1.svg" alt="" width="240" height="240">
```

An `<img>` cannot see your page's CSS, so it always shows the fallback colours. Inline the SVG when you want your own palette.

## Accessibility

- Used as decoration next to text that already says what it means, hide it: `aria-hidden="true"` on the inline wrapper, or `alt=""` on an `<img>`.
- When the picture carries meaning on its own, keep `role="img"` on the `<svg>` with its `<title>` ("Specimen blob, large"), and drop `aria-hidden`. For an `<img>`, write that sentence as the `alt` text.
- Nothing in the art is text, so it never needs translating.

## Tips

- On a page with strong text contrast, set `--wt-ink` to your text colour for a crisper drawing. The fallbacks are mid-tones chosen to read on both light and dark backgrounds, so they are a little soft on either.
- Position the blobs absolutely behind content (`position: absolute; z-index: -1`) and vary size and rotation. Use the filled `blob-4` once per view: it is the accent.
