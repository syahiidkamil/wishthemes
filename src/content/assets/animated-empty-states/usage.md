Three scene-scale empty-state loops for product UIs and HTML emails: a page that has lost its connection and keeps retrying, a magnifier sweeping a patch of results, and a first-run dashboard waiting for its first card. They fill the same slots as Animated Feedback Loops (`240 x 240`, 30 fps, seamless loops, a light and a dark GIF, a transparent WebM, a complete first frame) but each one draws a larger two-part picture instead of a single glyph, in the same graphite line with one teal point to look at. Whatever is missing is drawn dashed.

Animated Feedback Loops already ships an empty inbox, a spinner and eight other icon-scale states, but no lost connection, no empty search and no first run, so this set covers those three instead of repeating one of them. "Offline, retrying" is the state this set chose for its third slot.

## Files

| File | Pixels | Loop | Ground / Format | Size |
|---|---|---|---|---|
| `preview.gif` | `1000 x 336` | 2.4s (72f, 30 fps) | Cards on `#F4F6F8` | 459 KB |
| `offline-retrying-light.gif` | `240 x 240` | 2.4s (72f, 30 fps) | Light (`#FFFFFF`) | 83 KB |
| `offline-retrying-dark.gif` | `240 x 240` | 2.4s (72f, 30 fps) | Dark (`#111317`) | 82 KB |
| `offline-retrying.webm` | `240 x 240` | 2.4s (72f, 30 fps) | Alpha (VP9 `yuva420p`) | 41 KB |
| `offline-retrying.html` | vector | 2.4s | Live HTML / CSS / SVG | 3.9 KB |
| `no-results-light.gif` | `240 x 240` | 2.4s (72f, 30 fps) | Light (`#FFFFFF`) | 171 KB |
| `no-results-dark.gif` | `240 x 240` | 2.4s (72f, 30 fps) | Dark (`#111317`) | 172 KB |
| `no-results.webm` | `240 x 240` | 2.4s (72f, 30 fps) | Alpha (VP9 `yuva420p`) | 75 KB |
| `no-results.html` | vector | 2.4s | Live HTML / CSS / SVG | 4.9 KB |
| `first-run-light.gif` | `240 x 240` | 2.4s (72f, 30 fps) | Light (`#FFFFFF`) | 177 KB |
| `first-run-dark.gif` | `240 x 240` | 2.4s (72f, 30 fps) | Dark (`#111317`) | 176 KB |
| `first-run.webm` | `240 x 240` | 2.4s (72f, 30 fps) | Alpha (VP9 `yuva420p`) | 88 KB |
| `first-run.html` | vector | 2.4s | Live HTML / CSS / SVG | 4.0 KB |
| `<name>-still-light.png`, `<name>-still-dark.png` | `240 x 240` | frame 0 | `#FFFFFF` / `#111317` | 5 to 8 KB each |

The six stills are frame 0 of each loop, for visitors who ask for reduced motion and for email clients that never play a GIF. Frame 0 of every loop is a finished state, never a blank or a half-drawn one.

## What each loop does

| Loop | Frame 0 | The motion | Seamless because |
|---|---|---|---|
| Offline, retrying | A small device card on the left, a short solid link with a teal dot at its start, a dashed gap, and a dashed cloud on the right. | The dot crosses the solid part of the link in 1.2 s on a sine ease-out, stops at the break and sends out one ripple, then fades; a beat later it comes back in at the device. The dashes of the gap and of the cloud march one dash length. | The dot ends invisible at the break and returns at full strength at its start; the ripple finishes before the loop ends; the dash offset moves by exactly one dash period |
| No results | The magnifier is centred over the dashed centre cell of a 3 by 3 patch. | The glass sweeps 35 px right, back through the centre, 35 px left, and home, drifting 10 px up and down as it goes; the glass tint sits under the dashed cell and the rim and handle over it, so the cell stays crisp through the lens; the dashed cell's dashes march one dash length. | One sine period; the dash offset moves by exactly one dash period |
| First run | The solid card holds the teal plus in its ring; the three other cards are dashed. | Two ripples leave the ring per loop and fade; the dashes of the three placeholder cards march one dash length. | Two ripples per loop, each a full cycle; one dash period |

## Grounds and colours

GIF transparency is 1 bit and leaves halos on anti-aliased strokes, so each GIF is rendered onto an explicit ground. The WebM is transparent and uses the light-mode colours. Colours are the same as Animated Feedback Loops, so the two sets can sit on one page:

| Role | Light ground `#FFFFFF` | Dark ground `#111317` | Used for |
|---|---|---|---|
| Ink | `#181B20` (17.3:1) | `#EEF1F5` (16.4:1) | the main drawing: device outline, dashed cloud, lens ring, frame, solid card |
| Muted | `#B8C2D0` (1.8:1) | `#4C5667` (2.5:1) | secondary drawing: device text lines, the link, grid cells, ruler ticks, dashed placeholders |
| Accent | `#1A7F72` (4.9:1) | `#3CC4B2` (8.6:1) | the one point to look at: retry dot and ripple, handle dot, plus and ring |
| Tint | `#EAF5F3` (1.1:1) | `#162C2A` (1.3:1) | the quiet fill inside the device card, the glass and the solid card |

The muted and tint colours are scenery and are meant to be quiet: they do not carry meaning on their own. The dashed ink, the dashed placeholders and the teal parts carry it, by their shape as much as their colour, and they fail a 3:1 contrast check against their ground, as the numbers above show. The transparent WebM keeps the light-mode colours, so it sits directly on the page: on an off-white page (`#F7F7F9`) its ink, muted, accent and tint measure 16.1, 1.68, 4.54 and 1.04 to 1, and on a near-black page (`#141418`) 1.06, 10.2, 3.78 and 16.5 to 1. The ink therefore disappears on a dark page and the accent falls below 4.5:1 there. Use the WebM on white, off-white or lightly tinted surfaces, and use the `-dark.gif` on dark ones.

## In HTML emails (GIF)

Embed the `240 x 240` GIF at half size (`120 x 120`) or smaller so it stays crisp on high-density screens:

```html
<img
  src="https://cdn.example/empty/offline-retrying-light.gif"
  alt="You are offline. We are trying to reconnect."
  width="120"
  height="120"
  style="display:block;width:120px;height:120px;border:0;"
>
```

On a dark email section (`background-color:#111317`) use `offline-retrying-dark.gif`. Outlook Classic shows only the first frame, which is why frame 0 is a finished state.

## In web apps (WebM, GIF fallback, still for reduced motion)

```html
<video class="empty-art empty-art--moving" width="120" height="120" autoplay loop muted playsinline aria-hidden="true">
  <source src="/img/no-results.webm" type="video/webm">
  <img src="/img/no-results-light.gif" alt="" width="120" height="120">
</video>
<img class="empty-art empty-art--still" src="/img/no-results-still-light.png" alt="" width="120" height="120">
```

```css
.empty-art--still { display: none; }
@media (prefers-reduced-motion: reduce) {
  .empty-art--moving { display: none; }
  .empty-art--still { display: block; }
}
```

## Inline live snippet (CSS and SVG)

Each `<name>.html` is the same loop as live vector art: copy the `<div class="wt-loop">` markup and its `<style>` rules into your page. It reads five custom properties, the same names and light fallbacks as Animated Feedback Loops, and follows the visitor's colour scheme by itself; set them on `.wt-loop` to match your brand, or set `--wt-bg: transparent` to float over a tinted panel:

```css
.wt-loop {
  --wt-bg: transparent;
  --wt-ink: #181B20;
  --wt-muted: #B8C2D0;
  --wt-accent: #1A7F72;
  --wt-tint: #EAF5F3;
  width: 120px;
  height: 120px;
}
```

Under `prefers-reduced-motion: reduce` the snippet stops on its finished first state (the retry dot at full strength beside the device, the glass centred over the empty cell, no ripple) and does not vanish. Rendered in Chromium at 2x and set to the same instant, the snippet's frames match the GIF frames to within anti-aliasing: nine instants of each loop were compared, and the most that differs is a fringe of edge pixels along curves (no more than about 390 pixels of 57,600 differ by more than 40 levels in any compared frame, none by more than 105 levels, and the largest differences are on the curved lens in the no-results twin, whose moving layers the browser resamples).

## Accessibility

- Beside empty-state copy that already says what happened ("You are offline", "No results for your search", "Add your first card"), hide the loop from screen readers with `alt=""` or `aria-hidden="true"`.
- Standing alone, give it a short description: "A page that cannot reach a dashed cloud, with a dot retrying across the broken link", "A magnifying glass over a grid with one empty cell", "A dashboard with one new card and three empty slots".
- The drawings contain no letters or numerals, so they work in any interface language.
- Respect reduced motion with the stills as shown above. The loops move by at most 35 px, never flash (the retry dot fades out over about 0.4 s and back in over 0.3 s, once per loop), and nothing repeats faster than every 1.2 s.

## Tips

- Pair the loop with a heading and one clear action ("Retry now", "Clear filters", "Add a card"); the art says the state, the copy says what to do. Keep the art at `96 to 160px` for an inline empty state, up to `240px` for a full-page one.
- Do not loop an empty state forever on a screen the visitor is trying to read. Two or three cycles and then the still frame is enough, which a `<video>` without `loop` does for free. For the offline loop that is also the honest behaviour: stop animating the retry when you stop retrying.
- All three share one scale and one stroke, so three in a row (a lost connection, a search and a new project) read as one family.

## Method and credits

The three scenes were drawn as vector line art on a 96-unit grid with one `2.8` stroke, round caps and joins, and animated by setting each transform and opacity from the loop time (so every frame is exact), then captured frame by frame in Chromium at `240 x 240` and encoded with ffmpeg: GIFs with `palettegen=stats_mode=diff` and `paletteuse=dither=bayer`, the WebM as VP9 with an alpha plane. Every dashed outline is fitted with `pathLength` so it holds a whole number of dashes and the dashes start and end clean where the outline closes. The live HTML versions were written separately in CSS keyframes and checked against the captured frames. The set is made entirely in code, with no AI image generation, no photograph and no person. No third-party artwork is included.
