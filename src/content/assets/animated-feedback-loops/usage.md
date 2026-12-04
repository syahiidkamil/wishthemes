Ten seamless product feedback loops for web apps, product UIs and HTML emails, where an animated GIF is often the only motion format that plays. Every loop is built on the same `64 x 64` optical grid with one stroke weight (`2.5`), one corner language (round stroke caps and joins, `rx="4"` outer corners, `rx="2"` clasps), one calm easing family (`cubic-bezier(0.22, 1, 0.36, 1)` and `cubic-bezier(0.65, 0, 0.35, 1)`), and one restrained palette of cool graphite neutrals with a single teal-slate accent.

Each state ships in four forms: a light-ground GIF (`#FFFFFF`), a dark-ground GIF (`#111317`), a transparent VP9 WebM twin, and a self-contained HTML/CSS/SVG live snippet. All GIFs are rendered at 2x (`240 x 240` for up to `120 x 120` CSS display) at 30 fps using ffmpeg `palettegen=stats_mode=diff` and `paletteuse=dither=bayer`. Frame 0 of every loop is intentionally composed as a clear static fallback for email clients such as Outlook Classic that display only the first frame.

## Files

| File | Pixels | Loop | Ground / Format | Size |
|---|---|---|---|---|
| `preview.gif` | `1040 x 472` | 2.4s (72f, 30 fps) | Grid on `#F4F6F8` / `#FFFFFF` | 446.4 KB |
| `spinner-light.gif` | `240 x 240` | 1.2s (36f, 30 fps) | Light (`#FFFFFF`) | 38.1 KB |
| `spinner-dark.gif` | `240 x 240` | 1.2s (36f, 30 fps) | Dark (`#111317`) | 38.2 KB |
| `spinner.webm` | `240 x 240` | 1.2s (36f, 30 fps) | Alpha (VP9 `yuva420p`) | 22.9 KB |
| `spinner.html` | vector | 1.2s | Live HTML / CSS / SVG | 2.9 KB |
| `upload-light.gif` | `240 x 240` | 1.2s (36f, 30 fps) | Light (`#FFFFFF`) | 49.6 KB |
| `upload-dark.gif` | `240 x 240` | 1.2s (36f, 30 fps) | Dark (`#111317`) | 48.8 KB |
| `upload.webm` | `240 x 240` | 1.2s (36f, 30 fps) | Alpha (VP9 `yuva420p`) | 15.6 KB |
| `upload.html` | vector | 1.2s | Live HTML / CSS / SVG | 4.6 KB |
| `success-light.gif` | `240 x 240` | 2.4s (72f, 30 fps) | Light (`#FFFFFF`) | 37.6 KB |
| `success-dark.gif` | `240 x 240` | 2.4s (72f, 30 fps) | Dark (`#111317`) | 39.5 KB |
| `success.webm` | `240 x 240` | 2.4s (72f, 30 fps) | Alpha (VP9 `yuva420p`) | 19.8 KB |
| `success.html` | vector | 2.4s | Live HTML / CSS / SVG | 3.8 KB |
| `error-light.gif` | `240 x 240` | 2.4s (72f, 30 fps) | Light (`#FFFFFF`) | 70.4 KB |
| `error-dark.gif` | `240 x 240` | 2.4s (72f, 30 fps) | Dark (`#111317`) | 72.2 KB |
| `error.webm` | `240 x 240` | 2.4s (72f, 30 fps) | Alpha (VP9 `yuva420p`) | 34.6 KB |
| `error.html` | vector | 2.4s | Live HTML / CSS / SVG | 3.9 KB |
| `copied-light.gif` | `240 x 240` | 2.4s (72f, 30 fps) | Light (`#FFFFFF`) | 37.5 KB |
| `copied-dark.gif` | `240 x 240` | 2.4s (72f, 30 fps) | Dark (`#111317`) | 38.6 KB |
| `copied.webm` | `240 x 240` | 2.4s (72f, 30 fps) | Alpha (VP9 `yuva420p`) | 14.7 KB |
| `copied.html` | vector | 2.4s | Live HTML / CSS / SVG | 4.0 KB |
| `sending-light.gif` | `240 x 240` | 1.2s (36f, 30 fps) | Light (`#FFFFFF`) | 69.7 KB |
| `sending-dark.gif` | `240 x 240` | 1.2s (36f, 30 fps) | Dark (`#111317`) | 70.3 KB |
| `sending.webm` | `240 x 240` | 1.2s (36f, 30 fps) | Alpha (VP9 `yuva420p`) | 17.4 KB |
| `sending.html` | vector | 1.2s | Live HTML / CSS / SVG | 3.7 KB |
| `syncing-light.gif` | `240 x 240` | 1.2s (36f, 30 fps) | Light (`#FFFFFF`) | 72.2 KB |
| `syncing-dark.gif` | `240 x 240` | 1.2s (36f, 30 fps) | Dark (`#111317`) | 70.3 KB |
| `syncing.webm` | `240 x 240` | 1.2s (36f, 30 fps) | Alpha (VP9 `yuva420p`) | 36.1 KB |
| `syncing.html` | vector | 1.2s | Live HTML / CSS / SVG | 2.7 KB |
| `empty-inbox-light.gif` | `240 x 240` | 2.4s (72f, 30 fps) | Light (`#FFFFFF`) | 112.1 KB |
| `empty-inbox-dark.gif` | `240 x 240` | 2.4s (72f, 30 fps) | Dark (`#111317`) | 111.7 KB |
| `empty-inbox.webm` | `240 x 240` | 2.4s (72f, 30 fps) | Alpha (VP9 `yuva420p`) | 26.4 KB |
| `empty-inbox.html` | vector | 2.4s | Live HTML / CSS / SVG | 3.5 KB |
| `saving-light.gif` | `240 x 240` | 2.4s (72f, 30 fps) | Light (`#FFFFFF`) | 21.6 KB |
| `saving-dark.gif` | `240 x 240` | 2.4s (72f, 30 fps) | Dark (`#111317`) | 23.9 KB |
| `saving.webm` | `240 x 240` | 2.4s (72f, 30 fps) | Alpha (VP9 `yuva420p`) | 13.3 KB |
| `saving.html` | vector | 2.4s | Live HTML / CSS / SVG | 4.7 KB |
| `notification-light.gif` | `240 x 240` | 2.4s (72f, 30 fps) | Light (`#FFFFFF`) | 71.4 KB |
| `notification-dark.gif` | `240 x 240` | 2.4s (72f, 30 fps) | Dark (`#111317`) | 73.2 KB |
| `notification.webm` | `240 x 240` | 2.4s (72f, 30 fps) | Alpha (VP9 `yuva420p`) | 29.1 KB |
| `notification.html` | vector | 2.4s | Live HTML / CSS / SVG | 4.1 KB |

## Stated grounds and colours

GIF transparency is 1-bit, which leaves harsh halos on anti-aliased strokes. For clean edges, every GIF is pre-rendered against two explicit grounds:

- **Light ground (`*-light.gif`)**: `#FFFFFF` (matches white HTML email containers and light UI cards).
- **Dark ground (`*-dark.gif`)**: `#111317` (matches dark app surfaces and dark-mode email containers).
- **Transparent WebM (`*.webm`)**: VP9 alpha channel (`yuva420p`) using the light-mode charcoal and teal strokes, ready to float cleanly over any white, off-white or softly tinted surface without a matte box.

Every live `<name>.html` snippet reads CSS custom properties, so you can retheme the whole set in one block:

| Property | Light fallback | Dark fallback | Role |
|---|---|---|---|
| `--wt-bg` | `#FFFFFF` | `#111317` | Container ground (set `transparent` to float on any surface). |
| `--wt-ink` | `#181B20` | `#EEF1F5` | Primary structure strokes and active glyphs. |
| `--wt-muted` | `#B8C2D0` | `#4C5667` | Secondary tracks, horizons, clip lines and shadows. |
| `--wt-accent` | `#1A7F72` | `#3CC4B2` | Single focal cue across all ten states. |
| `--wt-tint` | `#EAF5F3` | `#162C2A` | Subtle interior confirmation fill behind active marks. |

## In HTML emails (GIF)

Embed the `240 x 240` GIF at half size (`120 x 120`) or smaller (`64 x 64` to `96 x 96`) so it renders crisp on HiDPI screens:

```html
<img
  src="https://cdn.example/feedback/success-light.gif"
  alt="Payment confirmed"
  width="96"
  height="96"
  style="display:block;width:96px;height:96px;border:0;"
>
```

On dark email sections (`background-color:#111317`), swap in `success-dark.gif`. Because Frame 0 of `success`, `copied`, `error`, `empty-inbox` and the rest is composed as a complete state, email clients that freeze GIFs on their first frame still show the intended mark.

## In web apps (WebM with GIF fallback)

Use `<video>` for the smaller, alpha-transparent WebM twin, and keep the GIF inside as a fallback:

```html
<video width="96" height="96" autoplay loop muted playsinline aria-hidden="true">
  <source src="/img/syncing.webm" type="video/webm">
  <img src="/img/syncing-light.gif" alt="" width="96" height="96">
</video>
```

## Inline live snippet (CSS and SVG)

Copy the `<div class="wt-loop">` markup and its `<style>` rules from any `<name>.html` file directly into your page. Override the `--wt-*` properties on `.wt-loop` to match your brand accent or set `--wt-bg: transparent` to float over tinted panels:

```css
.wt-loop {
  --wt-bg: transparent;
  --wt-ink: #181B20;
  --wt-muted: #B8C2D0;
  --wt-accent: #1A7F72;
  --wt-tint: #EAF5F3;
  width: 72px;
  height: 72px;
}
```

## Accessibility

- When the animation sits beside status copy ("Uploading file...", "Copied to clipboard"), hide it from screen readers with `aria-hidden="true"` on the wrapper or `alt=""` on the `<img>`.
- When the graphic stands alone, keep `role="img"` and a concise `aria-label` (or meaningful `alt` text on the GIF).
- Every live `<name>.html` snippet includes `@media (prefers-reduced-motion: reduce)` and pauses cleanly on a legible static frame rather than vanishing mid-transition. For `<video>` tags in apps, pair them with a reduced-motion check or render the static HTML snippet fallback when reduced motion is requested.

## References

Patterns studied from real product systems and showcases before building this set:

| Source | The one pattern taken | How this set changes it |
|---|---|---|
| Vercel Geist Spinner (`https://vercel.com/geist/spinner`) | Restrained monochrome loading indicator sized tightly to surrounding UI without decorative flourish | Replaced the 12-spoke bar dial with a single continuous neutral track and breathing arc so all ten loops share one `2.5` stroke weight |
| Vercel Geist Loading Dots (`https://vercel.com/geist/loading-dots`) | Staggered low-amplitude sequential dot pulse for background saves | Placed the three-dot ripple inside a cloud silhouette in `saving`, then resolved it into a calm accent checkmark |
| Apple SF Symbols (`https://developer.apple.com/sf-symbols/`) | Two-layer hierarchical colour (primary foreground stroke plus muted secondary layer) with sequential "Draw On" path motion | Applied the two-layer hierarchy across all ten loops and paired it with a single accent mark instead of multi-colour symbol palettes |
| Apple HIG Motion (`https://developer.apple.com/design/human-interface-guidelines/motion`) | Purposeful, physics-based motion that confirms state and respects reduced-motion settings | Kept every travel distance to `2px` to `4.5px` and authored explicit static reduced-motion frames in every live HTML snippet |
| Linear (`https://linear.app/features`) | Quiet near-black dark canvas (`#111317` range) with hairline icons and a single accent reserved for active progress | Paired a `#111317` dark variant with an explicit `#FFFFFF` light variant for transactional emails and light SaaS cards |
| Stripe Checkout (`https://stripe.com/payments/elements`) | Calm, high-trust confirmation styling on crisp white cards without cartoonish celebration | Used a measured ring draw and 4% settle in `success` and a rounded warning triangle shake in `error`, omitting confetti and neon glows |
| Sonner (`https://sonner.emilkowal.ski/`) | Compact in-place clipboard-to-checkmark feedback with a subtle press scale | Built `copied` around a brief `scale(0.93)` tap where muted text lines swap to an accent tick, keeping Frame 0 confirmed for email clients |
| lucide-animated (`https://icons.pqoqubbw.dev/`) | Uniform rounded stroke geometry where only the semantically meaningful sub-path moves, presented in a clean labelled card grid | Authored original `64 x 64` seamless loops (rather than hover-triggered React icons) and used the labelled 5 by 2 white-card layout for `preview.gif` |
| LottieFiles Loading (`https://lottiefiles.com/free-animations/loading`) | Side-by-side white tile grid for comparing looping assets at a glance | Rejected the multi-colour cursive and bouncing-ball aesthetics seen in the listing in favour of one calm monochrome-plus-accent family |

- **Looked at, nothing taken**: `https://rive.app/` (the public landing hero displays editorial typography rather than small UI feedback tiles above the fold).
- **Could not research**: none (all captured reference pages returned HTTP 200 without sign-in or bot challenges).
