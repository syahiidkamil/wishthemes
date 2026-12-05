---
version: alpha
name: "POS Register / Tillroll"
description: "Full-screen point of sale register for Tillroll, in use at Saga Seed Flowers in Tiong Bahru, Singapore. Calm counter anatomy, exact GST-inclusive Singapore dollars, sixteen real flower photographs, and one chartreuse fill reserved strictly for moving money."

colors:
  ground: "#F5F5F2"
  on-ground: "#14170F"
  surface: "#FFFFFF"
  on-surface: "#14170F"
  surface-2: "#ECECE6"
  on-surface-2: "#14170F"
  ink: "#14170F"
  on-ink: "#FFFFFF"
  ink-2: "#474B41"
  ink-3: "#62665B"
  ink-hover: "#2A2E24"
  line: "#DCDCD5"
  line-strong: "#7D8176"
  accent: "#C8E03A"
  on-accent: "#14170F"
  accent-press: "#B4CC2B"
  positive: "#1A6B39"
  positive-tint: "#E3F0E6"
  on-positive-tint: "#1A6B39"
  negative: "#B3261E"
  negative-tint: "#FBE9E7"
  on-negative-tint: "#B3261E"
  warning: "#835000"
  warning-tint: "#FAEFDA"
  on-warning-tint: "#835000"

typography:
  payment-figure:
    fontFamily: "Overpass, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.02em
  ticket-total:
    fontFamily: "Overpass, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.015em
  screen-heading:
    fontFamily: "Overpass, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.015em
  charge-label:
    fontFamily: "Overpass, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: -0.01em
  keypad-digit:
    fontFamily: "Overpass, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0
  body:
    fontFamily: "Overpass, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0
  line-name:
    fontFamily: "Overpass, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 15px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0
  tile-name:
    fontFamily: "Overpass, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0
  tile-price:
    fontFamily: "Overpass, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 17px
    letterSpacing: 0
  keypad-mode:
    fontFamily: "Overpass, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 17px
    letterSpacing: 0
  status-bar:
    fontFamily: "Overpass, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0
  line-detail:
    fontFamily: "Overpass, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0
  receipt:
    fontFamily: "Overpass Mono, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0

rounded:
  receipt: 2px
  control: 8px
  tile: 10px
  dialog: 14px
  chip: 999px

spacing:
  space-1: 4px
  space-2: 8px
  space-3: 12px
  space-4: 16px
  space-5: 20px
  space-6: 24px
  grid-gap: 12px
  pane-pad: 20px
  pane-pad-mobile: 12px

layout:
  status-h: 56px
  ticket-w: 420px
  ticket-w-compact: 380px
  orders-preview-w: 400px
  touch-min: 48px
  key-h: 52px
  charge-h: 60px
  receipt-w: 320px

components:
  status-bar:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.line}"
    height: "{layout.status-h}"
  screen-tab-current:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    typography: "{typography.status-bar}"
    rounded: "{rounded.control}"
    height: "{layout.touch-min}"
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.line-strong}"
    rounded: "{rounded.chip}"
    height: "{layout.touch-min}"
  chip-current:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    rounded: "{rounded.chip}"
    height: "{layout.touch-min}"
  tile:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.line-strong}"
    rounded: "{rounded.tile}"
  ticket-line-selected:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink}"
    indicatorColor: "{colors.ink}"
    indicatorWidth: 3px
  keypad-digit:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink}"
    borderColor: "{colors.line}"
    typography: "{typography.keypad-digit}"
    rounded: "{rounded.control}"
    height: "{layout.key-h}"
  keypad-mode-current:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    typography: "{typography.keypad-mode}"
    rounded: "{rounded.control}"
    height: "{layout.key-h}"
  charge-button:
    backgroundColor: "{colors.accent}"
    hoverBackground: "{colors.accent-press}"
    textColor: "{colors.on-accent}"
    disabledBackground: "{colors.surface-2}"
    disabledText: "{colors.ink-3}"
    typography: "{typography.charge-label}"
    rounded: "{rounded.control}"
    height: "{layout.charge-h}"
  new-sale-button:
    backgroundColor: "{colors.ink}"
    hoverBackground: "{colors.ink-hover}"
    textColor: "{colors.on-ink}"
    typography: "{typography.charge-label}"
    rounded: "{rounded.control}"
    height: "{layout.charge-h}"
  charge-reason:
    textColor: "{colors.warning}"
    fontSize: 13px
    fontWeight: 600
  danger-button:
    backgroundColor: "{colors.negative}"
    textColor: "{colors.on-ink}"
    rounded: "{rounded.control}"
    height: "{layout.touch-min}"
  shortcut-tile-media:
    backgroundColor: "{colors.surface-2}"
    iconColor: "{colors.ink-2}"
    iconSize: 40px
  diff-chip-balanced:
    backgroundColor: "{colors.positive-tint}"
    textColor: "{colors.on-positive-tint}"
    rounded: "{rounded.chip}"
  diff-chip-short:
    backgroundColor: "{colors.negative-tint}"
    textColor: "{colors.on-negative-tint}"
    rounded: "{rounded.chip}"
  diff-chip-over:
    backgroundColor: "{colors.warning-tint}"
    textColor: "{colors.on-warning-tint}"
    rounded: "{rounded.chip}"
  register-lock:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tile}"
  status-pill-closed:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.chip}"
  payment-prompt:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.control}"
  phone-bar:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.line}"
    height: 72px
  ticket-sheet:
    backgroundColor: "{colors.surface}"
    height: 100dvh
  tender-radio-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    rounded: "{rounded.control}"
    height: 56px
  payment-switch:
    backgroundColor: "{colors.ground}"
    checkedBackground: "{colors.positive-tint}"
    borderColor: "{colors.line-strong}"
    checkedBorderColor: "{colors.positive}"
    rounded: "{rounded.control}"
    height: 56px
  dialog:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.line}"
    rounded: "{rounded.dialog}"
  receipt-slip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.receipt}"
    rounded: "{rounded.receipt}"
    width: "{layout.receipt-w}"
  focus-ring:
    color: "{colors.ink}"
    width: 2px
    offset: 2px
---

# design.md: POS Register / Tillroll

This document specifies the Tillroll point of sale register theme: its visual tokens, layout anatomy, component states, photography direction, and accounting rules. The front matter above is normative and matches the CSS custom properties on `:root` in `index.html`.

## Overview and intent

Tillroll (`tillroll.example`) is an invented point of sale system built for small retail counters that sell both priced goods and by-the-stem items. Here it is running at **Saga Seed Flowers**, an invented florist in Tiong Bahru, Singapore (`sagaseedflowers.example`), on Register 1 during a Saturday morning shift (12 December 2026, 11:42, cashier Nurul Aisyah, opened 09:00 with a $150.00 float).

A register is operated standing at a counter on a 13 to 15 inch touchscreen or a landscape tablet. It is never a left-sidebar back-office dashboard, and it never dresses the active cart up as a torn paper receipt. The interface follows calm, established counter conventions: search and photographic item tiles on the left, the active ticket and numeric keypad on the right, and a single 56px status bar switching between **Register**, **Orders**, and **Shift**. What makes the theme distinct is specificity to the florist trade, exact GST-inclusive Singapore dollar arithmetic that reconciles across every screen, and one deliberate colour rule: chartreuse means money moves.

## Colour

The workspace rests on warm botanical neutrals: a pale off-white ground (`--ground`, `#F5F5F2`), crisp white surfaces (`--surface`, `#FFFFFF`) for tiles, the ticket, the status bar, and receipt slips, and a soft stone tint (`--surface-2`, `#ECECE6`) for keypad keys, selected ticket lines, table headers, and disabled button fills. Three neutral inks (`--ink`, `--ink-2`, `--ink-3`) establish hierarchy without colour noise.

Active navigation tabs, selected category chips, the current keypad mode, tile quantity badges, and primary non-payment actions such as Close shift and New sale all use solid ink (`--ink`, `#14170F`) with white text (`--on-ink`, `#FFFFFF`). Under the pointer the ink `New sale` button lightens a step to `--ink-hover` (`#2A2E24`) and keeps its white text; it never borrows the chartreuse hover of the Charge state, because the hover rule for chartreuse is written as `.charge-btn:not(.charge-btn--ink)`.

### Why chartreuse is only a fill

The single accent is chartreuse (`--accent`, `#C8E03A`, darkening to `--accent-press`, `#B4CC2B` on hover and press). It is used exclusively as the solid fill of the Charge button (and its payment-stage confirm state) behind dark ink text (`--on-accent`, `#14170F`).

Chartreuse measured against white is only 1.48:1, far below WCAG AA for text and below 3:1 for graphical borders and focus indicators. For that reason, chartreuse never appears as text, a border, a focus ring, a selected chip, an active tab, an icon, or the Online status marker. Keeping it strictly to one full-width fill gives the cashier an unmistakable peripheral cue: pressing chartreuse moves money.

### Semantic tones

- **Positive** (`--positive` `#1A6B39` on `--positive-tint` `#E3F0E6` or white): Online status dot and label, positive change due, Balanced drawer status, Shift open badge.
- **Negative** (`--negative` `#B3261E` on `--negative-tint` `#FBE9E7` or white): refund amounts, Refund of tags, Short cash states, validation errors.
- **Warning** (`--warning` `#835000` on `--warning-tint` `#FAEFDA`, white or `--surface-2`): Over cash states, `Delivery details needed` under an unsaved delivery line and under a blocked Charge button.

### Measured contrast

All pairs were measured against WCAG 2 luminance contrast:

| Foreground or control | Ground | Ratio | Use |
|---|---|---|---|
| `--ink` (`#14170F`) | `--ground` (`#F5F5F2`) | 16.59:1 | Headings, catalog labels |
| `--ink` (`#14170F`) | `--surface` (`#FFFFFF`) | 18.12:1 | Ticket lines, prices, receipt text |
| `--ink` (`#14170F`) | `--surface-2` (`#ECECE6`) | 15.28:1 | Keypad digits, selected lines |
| `--on-accent` (`#14170F`) | `--accent` (`#C8E03A`) | 12.23:1 | Charge button resting state |
| `--on-accent` (`#14170F`) | `--accent-press` (`#B4CC2B`) | 10.02:1 | Charge button hover and press |
| `--ink-2` (`#474B41`) | `--ground` (`#F5F5F2`) | 8.18:1 | Secondary copy, filter labels |
| `--ink-2` (`#474B41`) | `--surface` (`#FFFFFF`) | 8.93:1 | Tile prices, line notes, subtotals |
| `--ink-3` (`#62665B`) | `--ground` (`#F5F5F2`) | 5.38:1 | Captions, section counts |
| `--ink-3` (`#62665B`) | `--surface` (`#FFFFFF`) | 5.88:1 | Per-unit lines, GST line, shop subtitle |
| `--ink-3` (`#62665B`) | `--surface-2` (`#ECECE6`) | 4.96:1 | Disabled button text |
| `--on-ink` (`#FFFFFF`) | `--ink` (`#14170F`) | 18.12:1 | Active tabs, active chips, active mode, badges |
| `--on-ink` (`#FFFFFF`) | `--ink-hover` (`#2A2E24`) | 13.86:1 | New sale under the pointer |
| `--on-ink` (`#FFFFFF`) | `--negative` (`#B3261E`) | 6.54:1 | `Clear ticket` confirm button |
| `--ink-2` (`#474B41`) | `--surface-2` (`#ECECE6`) | 7.53:1 | Shortcut tile icons |
| `--warning` (`#835000`) | `--surface` (`#FFFFFF`) | 6.75:1 | Charge reason line |
| `--warning` (`#835000`) | `--surface-2` (`#ECECE6`) | 5.69:1 | Delivery warning on a selected line |
| `--negative` (`#B3261E`) | `--surface-2` (`#ECECE6`) | 5.51:1 | `Clear ticket` menu item under the pointer |
| `--positive` (`#1A6B39`) | `--positive-tint` (`#E3F0E6`) | 5.57:1 | Online pill, Balanced chip |
| `--positive` (`#1A6B39`) | `--surface` (`#FFFFFF`) | 6.55:1 | Change due figure |
| `--negative` (`#B3261E`) | `--negative-tint` (`#FBE9E7`) | 5.58:1 | Short drawer chip |
| `--negative` (`#B3261E`) | `--surface` (`#FFFFFF`) | 6.54:1 | Refund totals, refund tags |
| `--warning` (`#835000`) | `--warning-tint` (`#FAEFDA`) | 5.92:1 | Over drawer chip, delivery reminder |
| `--line-strong` (`#7D8176`) | `--surface` (`#FFFFFF`) | 3.98:1 | Input, chip, and button edges |
| `--line-strong` (`#7D8176`) | `--ground` (`#F5F5F2`) | 3.65:1 | Tile button edges on ground |

Hairlines (`--line`, `#DCDCD5`) are strictly structural separators and never serve as a control's only boundary.

## Typography

Two families loaded through a single Google Fonts stylesheet:

- **Overpass** (weights 400, 500, 600, 700), fallback `ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif`, for the entire register interface. Its open apertures and clear numeral shapes stay legible at arm's length on a counter display.
- **Overpass Mono** (weights 400, 600), fallback `ui-monospace, 'SF Mono', Menlo, monospace`, reserved strictly for the 80 mm thermal receipt slip.

Every price, total, quantity, discount, keypad key, clock readout, and table cell sets `font-variant-numeric: tabular-nums` so vertical columns of Singapore dollars align cleanly down to the cent. Interface text uses sentence case everywhere; uppercase appears only for the shop name and the `TOTAL (SGD)` line inside the receipt slip.

## Layout

The application locks to `100dvh` with no outer page scroll at desktop and tablet landscape sizes (`1440 x 900` and `1024 x 768`); individual panes scroll internally. There is no sidebar.

1. **Status bar** (`56px`, full width): left brand mark and shop/register context, centred three-screen segmented control (`Register`, `Orders`, `Shift`), right cashier shift time, Online marker, and static shift clock.
2. **Register screen**: two-pane split with the scrollable catalog pane on `--ground` (`1fr`) and the fixed-width ticket pane on `--surface` (`420px` at 1440px, `380px` at 1024px). In the catalog pane, the search bar and category chips stay pinned above the scrolling tile grid. In the ticket pane, the header, customer/delivery bar, totals, 4 x 4 keypad, and Charge button stay anchored while the line list scrolls in the middle.
3. **Orders screen**: two-pane split with the filterable orders table (`1fr`) on the left and the centred 80 mm receipt preview (`400px` at 1440px, `360px` at 1024px) on the right.
4. **Shift screen**: scrollable single-workspace layout capped at `1360px` inside the viewport. The left column holds the plain Shift summary list and Sales by category breakdown; the right column holds the Closing control table, Singapore denomination cash count inputs, and Close shift footer.

## Elevation and borders

Surfaces are flat by default, separated by 1px `--line` hairlines. Interactive boxes that need to stand out as touch controls (product tiles, search inputs, category chips, secondary buttons, denomination inputs) use a 1px `--line-strong` edge (`#7D8176`), which exceeds 3:1 non-text contrast on both `--ground` and `--surface`.

Only two elements in the entire product cast a shadow:

- `--shadow-paper`: `0 1px 2px rgba(20, 23, 15, 0.06), 0 12px 32px -12px rgba(20, 23, 15, 0.22)` on the 80 mm receipt slip, so the printed paper feels lifted off the counter ground.
- `--shadow-dialog`: `0 2px 6px rgba(20, 23, 15, 0.08), 0 24px 48px -16px rgba(20, 23, 15, 0.28)` on modal dialogs (custom bouquet, delivery, add customer, clear ticket, shift close confirmation) and the `More` menu.

No shadows on tiles, cards, status bar, or buttons. No glass blur, gradients, or glow.

## Shape

All spacing derives from an 8px grid (`4px`, `8px`, `12px`, `16px`, `20px`, `24px`), with `12px` grid gaps and `20px` pane padding (`12px` on small screens).

- Receipt slip: `2px` (`--radius-receipt`), crisp cut thermal roll paper without jagged or torn edges.
- Keys, inputs, buttons, tabs: `8px` (`--radius-control`).
- Product tiles, table cards, shift panels: `10px` (`--radius-tile`), with square tile photographs clipping cleanly to the top corners (`9px 9px 0 0` inside the 1px tile border).
- Modal dialogs: `14px` (`--radius-dialog`).
- Category chips, count badges, tender pills, status pills: `999px` (`--radius-chip`).

## Motion

Motion is brief, mechanical, and restrained to confirm physical taps:

- Tile and keypad press: `scale(0.98)` over `80ms` (`--dur-press`).
- Added ticket line confirmation: soft `--line` to `--surface-2` flash over `400ms` (`--dur-flash`).
- Screen tab cross-fade: opacity fade over `160ms` (`--dur-pane`).
- No scroll-triggered reveals or decorative loops. Under `prefers-reduced-motion: reduce`, all transitions and animations collapse to instant updates.

## Imagery

Sixteen square WebP photographs ship flat in the theme folder, one per floral or plant catalog item, each used exactly once as its tile photograph. No other images, no CSS background images, and no external URLs are permitted.

### The sixteen catalog tiles

| Item ID | File | Dimensions | Category |
|---|---|---|---|
| `b-cream-roses` | `photo-cream-roses.webp` | 600 x 600 | Bouquets |
| `b-pastel` | `photo-pastel.webp` | 600 x 600 | Bouquets |
| `b-sunflowers` | `photo-sunflowers.webp` | 600 x 600 | Bouquets |
| `b-hydrangea` | `photo-hydrangea.webp` | 600 x 600 | Bouquets |
| `b-lilies` | `photo-lilies.webp` | 600 x 600 | Bouquets |
| `s-rose` | `photo-red-rose.webp` | 600 x 600 | Stems |
| `s-tulip` | `photo-tulip.webp` | 600 x 600 | Stems |
| `s-carnation` | `photo-carnation.webp` | 600 x 600 | Stems |
| `s-gerbera` | `photo-gerbera.webp` | 600 x 600 | Stems |
| `s-chrys` | `photo-chrysanthemum.webp` | 600 x 600 | Stems |
| `s-gyps` | `photo-gypsophila.webp` | 490 x 490 | Stems |
| `s-euca` | `photo-eucalyptus.webp` | 600 x 600 | Stems |
| `p-orchid` | `photo-orchid.webp` | 600 x 600 | Plants |
| `p-bamboo` | `photo-lucky-bamboo.webp` | 600 x 600 | Plants |
| `p-succulent` | `photo-succulent.webp` | 600 x 600 | Plants |
| `p-monstera` | `photo-monstera.webp` | 600 x 600 | Plants |

### Photography direction and replacement

Photographs are close, daylight-lit floral and foliage studies on pale or soft natural backgrounds, cropped square so a cashier recognises the stem or bouquet instantly at 150px wide. Text never sits over a photograph: item name, unit price, and the ink quantity badge all sit in the white caption block below a 1px `--line` divider.

To replace a tile photograph, export a square WebP image (`600 x 600`, quality ~76, no logos, text stickers, or people), save it flat in the theme folder, update its `photo` filename in `TILLROLL.catalog` (or keep the existing filename), and update `PHOTOS.md` with creator, licence, and source URL. Every `<img>` sets explicit `width` and `height`, a `--surface-2` placeholder background, `alt` equal to the item name, and `loading="lazy"` after the first twelve photo tiles.

## Components

### Status bar
56px white top bar. Left: inline SVG Tillroll paper-roll mark (rounded rectangle with two lines) + Overpass 700 wordmark, vertical separator, and shop/register text in `--ink-3`. Centre: `role="tablist"` segmented control (`Register`, `Orders`, `Shift`), current tab in `--ink` fill with `--on-ink` text. Right: cashier shift time (`Nurul A. since 09:00`), `--positive-tint` Online pill with a `--positive` dot, and tabular clock from `TILLROLL.now`.

### Catalog tiles
Three tile variants share the same 10px rounded white frame and `--line-strong` edge:
- **Shortcut tiles** (`Custom bouquet`, `Delivery, island-wide`): pinned first on `All` (and Custom bouquet on `Bouquets`), matching square top box filled `--surface-2` with a centred 40px line icon in `--ink-2`, so they read as action tiles beside the photographs, then item name and `Any price` or `$15.00`.
- **Photo tiles**: square `aspect-ratio: 1 / 1` photograph on top, 1px hairline below, two-line clamped name, price (`$6.80 / stem` for stem items), and an inline ink pill count badge on the price row when the item is on the active ticket.
- **Sundry tiles**: shorter text tiles with no empty photo box; top row carries a 28px colour chip from `item.chip` on the left and the ink count badge on the right, with name and price below.

### Ticket line
Full-width clickable row (48px minimum height) displaying item name and tabular line total on the top line, quantity x unit price below (`6 x $6.80 / stem` or `1 x $68.00`), optional `Price changed from $6.80` note when a line's unit price is overridden in `Price` mode, optional discount line (`10% off, -$4.08`), and optional italic card note in quotation marks. The selected line carries a `--surface-2` background, a 3px `--ink` left bar, and an underlined `Add note` / `Edit note` trigger in its bottom right corner under the price: a 48px target that costs the list no height, with the detail lines padded clear of it. While paying or viewing the completed receipt, the ticket list becomes read-only with no selection highlight or note trigger. When the line list overflows, it scrolls inside its own 1px `--line` bounded region with bottom padding so the final line scrolls fully clear.

### Keypad
4 x 4 grid of `52px` touch keys with `8px` gaps (`48px` on viewports `820px` tall or shorter). Columns 1 to 3 hold digits `1` to `9`, `C` (accessible name `Clear`), `0`, `.` on `--surface-2`. Column 4 holds the mode toggles `Qty`, `% Disc`, `Price` (`aria-pressed`, current mode in `--ink` fill with white text, inactive modes white with `--line-strong` edge) and `Del` (accessible name `Backspace`). In `Qty`, `% Disc`, and `Price` modes, the first key replaces the current entry and subsequent keys append; `% Disc` rejects values above 100% with an inline alert under the totals; `Price` overrides unit price for the selected line only without mutating the catalog; `Backspace` on an empty entry removes the line and shows a 5-second `Removed <item>. Undo` toast. Physical keys `0` to `9`, `.`, `Backspace`, and `Enter` operate whenever focus is inside the ticket pane. During Payment and Receipt views the ticket keypad hides so the left-pane cash keypad is unambiguous.

### Custom bouquet dialog
Modal dialog (`role="dialog"`, `aria-modal="true"`, `14px` radius, `--shadow-dialog`) opened from the `Custom bouquet` shortcut tile. Traps focus, closes on `Escape` or backdrop click, and returns focus to the tile. Contains required `Description` and `Price` (greater than `$0.00`) fields with inline validation errors linked through `aria-invalid` and `aria-describedby`, a dedicated 4-column price keypad (`1`-`9`, `0`, `.`, `Clear`, `Backspace`), `Cancel`, and `Add to ticket` (solid ink button). Submitting appends an open-price `custom` line with the description stored as its line note.

### Charge button
Full-width `60px` button (`56px` at `820px` viewport height or shorter) anchored at the bottom of the ticket. Resting fill `--accent` (`#C8E03A`), hover/press `--accent-press` (`#B4CC2B`), text `--on-accent` (`#14170F`) at 20px 700. On the catalog view it reads `Charge $118.22` (disabled when the ticket is empty). On the Payment view it becomes the confirmation control (`Complete cash sale $118.20`, `Complete card sale $118.22`, `Complete QR sale $118.22`), disabled (`--surface-2` fill, `--ink-3` text, `aria-disabled="true"`) until cash received meets or exceeds due or the Card/QR confirmation switch is toggled on. After completion it becomes `New sale` in solid `--ink` fill with `--on-ink` white text (`--ink-hover` under the pointer). Two states block it on the catalog view, each with its reason in a 13px 600 `--warning` line under the button (linked by `aria-describedby`): `Delivery details needed` while the ticket carries a delivery line with no saved details, and `Shift closed` while the shift is closed.

### Ticket header, More menu and parking
The ticket header carries `Ticket #1049`, the item count (the sum of quantities), and a `More` menu button (`aria-haspopup="menu"`, `aria-expanded`). The menu (`role="menu"`, arrow keys, `Home`, `End`, `Escape` back to the button) holds `Park ticket` and `Clear ticket` in `--negative`. `Clear ticket` asks first in a small dialog (`Keep` / `Clear ticket` on a `--negative` fill with white text). `Park ticket` moves the ticket into a `Parked (1)` button in the header and opens the next number empty; pressing `Parked (1)` brings the parked ticket back and parks the current one if it has lines.

### Customer and delivery slot
Under the header sit two rows. With nothing set they are the outline buttons `Add customer` and `Delivery` side by side (one wide button when only one remains). A chosen customer shows the name, `Customer`, and a `Remove` text button; saved delivery shows `Deliver Sun 13 Dec, 1 to 6 pm` over the recipient and address, with `Edit`.

### Add note
`Add note` (or `Edit note`) on the selected line opens an inline form under it: a text field labelled `Note`, `Cancel`, and `Save`. `Enter` saves, `Escape` cancels, and either way focus returns to the line. The note prints in italics in quotation marks under the line and on the receipt.

### Delivery dialog
Opened by the `Delivery, island-wide` tile (which adds the one `$15.00` delivery line if it is not on the ticket and scrolls it into view) or by the `Delivery` button. Fields: `Recipient` and `Address` (both required, inline errors), `Date` as a select from `Sat 12 Dec (today)` to `Fri 18 Dec`, default `Sun 13 Dec`, and `Slot` as two radios, `9 am to 1 pm` and `1 to 6 pm`. Today after 09:00 offers only `1 to 6 pm`, with a hint saying why. `Save delivery` stores the details on the ticket; until then the line shows `Delivery details needed` in `--warning`.

### Add customer dialog
A `Search customers` field over the customer list (Daniel Koh, Priya Nair, Tan Mei Hua), each with last visit and total spend computed from the orders, and `New customer`, which swaps in a short form (`Name` required, `Phone` optional as an 8-digit Singapore number starting 6, 8 or 9) with `Back` and `Add customer`. The chosen name prints on the receipt and shows in Orders.

### Payment view
Replaces the left catalog pane when `Charge` is pressed while the ticket stays read-only on the right. Header shows `Back to ticket` (returning to the catalog with all ticket lines intact) and `Payment, ticket #1049`. Below it sits a `role="radiogroup"` of three large tender toggles (`Cash`, `Card`, `QR` with banknote, card outline, and plain square-grid line icons; `Cash` selected first; arrow keys switch tenders). The amounts card shows `Total`, `Cash rounding` (cash only, hidden on Card and QR), and `Due` in 28px 700 computed from `Till.due` and `Till.rounding`.
- **Cash**: `Cash received` numeric input, four quick-cash buttons (`$118.20`, `$120.00`, `$150.00`, `$200.00` for ticket `#1049`), a dedicated cash keypad, and a 28px 700 readout. Before any cash is keyed it reads `Enter cash received` with the amount due, in `--ink-2` on `--ground`, because nothing keyed yet is not a shortfall. Then it shows `Change $31.80` in `--positive` on `--positive-tint` when received is at least due, or `Short $x` in `--negative` on `--negative-tint` when received is below due.
- **Card**: instruction `Take $118.22 on the card terminal` and a `role="switch"` toggle named `Terminal approved`.
- **QR**: instruction `Show the shop QR on the counter display for $118.22` and a `role="switch"` toggle named `Payment received`. No QR code graphic and no scheme, bank, wallet, or QR-network names appear anywhere.

### Receipt slip
Centred `320px` white 80 mm paper slip with `2px` radius and `--shadow-paper`, set in Overpass Mono 13px / 1.5. Used both on the Orders detail pane and on the post-payment Receipt view in the Register's left pane. Shows shop header (`SAGA SEED FLOWERS`, `Tiong Bahru, Singapore`, `sagaseedflowers.example`), receipt number, register, date/time, cashier, optional customer/delivery/refund metadata, dashed rules, itemised lines, `TOTAL (SGD)`, `Includes GST 9%`, `Cash rounding` / `Total paid` / `Cash` / `Change` (cash only; `Total paid` is the rounded amount that changed hands, printed whenever rounding is non-zero) or plain `Card` / `QR` tender line, and exchange policy footer ending with `tillroll.example`. Never prints tax registration numbers, business registration numbers, card scheme marks, or wallet names. In the post-payment view, controls underneath provide `Print` (revealing `Sent to printer`) and an `Email receipt` form (validates email format with inline error, then confirms `Receipt sent to <address>`). Pressing `New sale` on the ticket pane opens ticket `#1050`, empty, with `Charge` disabled and returns to the catalog.

### Closing table and denomination count
On the Shift screen, the closing table shows `Payment method`, `Expected`, `Counted`, and `Difference`. Expanding `Cash` reveals indented breakdown rows (`Opening float`, `+ Cash sales`, `- Cash refunds` with an unsigned `$19.00` amount because the minus sits in the label, and `= Expected cash` with no counted-column clutter) tied together with a left vertical guide line. `Card` and `QR` show expected totals from receipts with `From terminal` counted and `$0.00` difference. Below the table sits the 10-row Singapore denomination count grid (`$100`, `$50`, `$10`, `$5`, `$2`, `$1`, `50c`, `20c`, `10c`, `5c`) in two compact columns with `96px` right-aligned count inputs and row amounts immediately adjacent, followed by counted total, difference status chip (`Balanced`, `Short`, `Over`), and the ink `Close shift` button.

Each count input is labelled `$100 count` through `5c count`, accepts digits only, and updates its row amount, the counted total, the Cash row's `Counted` and `Difference` cells, and the chip as the cashier types: `Awaiting count` before any entry, then `Balanced` on `--positive-tint`, `Short $0.10` on `--negative-tint` or `Over $x` on `--warning-tint` (the word carries the sign, so no minus). Difference is counted minus expected. `Close shift` stays disabled until a count is entered, then opens a confirm dialog with expected, counted and difference for Cash, Card and QR. Confirming shows `Shift closed at 11:42` with `Reopen shift (demo)`, switches the pill to `Shift closed`, disables the count inputs, and locks the Register as the dialog promised: the catalog, ticket, keypad and phone bar become `inert` (no tap, key or focus reaches them) and dim, and a white card over them reads `Shift closed at 11:42` with its own `Reopen shift (demo)`. Charge carries the reason `Shift closed`, and the status bar trades `since 09:00` and `Online` for `closed at 11:42` and a neutral `Shift closed` pill (`--ink-2` on `--surface-2`, 7.53:1).

## The data model

All figures across Register, Orders, and Shift come from the single embedded `TILLROLL` object and `Till` helper functions. The `TILLROLL` model block is immutable at runtime; money is stored as integer cents and formatted only at render time (`$` + two decimals, thousands comma, leading `-` for negatives). Timestamps come strictly from `TILLROLL.now` (`2026-12-12T11:42`) rather than `new Date()`.

### Session orders and cross-screen reconciliation

Completing a sale appends a plain order object to `state.sessionOrders`:

```js
{
  no: 1049,
  time: "11:42", // derived from TILLROLL.now
  tender: "cash", // "cash" | "card" | "qr"
  tendered: 15000, // cash sales only
  lines: [...],
  customer: "...", // omitted when walk-in
  delivery: { ... } // omitted when no delivery
}
```

Both Orders and Shift derive their view from `getAllOrders() = [...TILLROLL.orders, ...state.sessionOrders]` passed into `Till.summary(...)`. After ticket `#1049` is paid in cash with `$150.00`, Orders immediately lists `#1049` at the top (`11:42`, `Cash`, `$118.22`, `Cash due $118.20`) and Shift immediately reconciles to `13 sales`, net `$996.51`, and expected cash `$443.80` (`$150.00` opening float `+ $312.80` cash sales `- $19.00` cash refunds).

### Accounting rules that are always true

1. **GST-inclusive pricing per receipt**: Every displayed consumer price in Singapore includes 9% GST. Tax included on a receipt is `roundHalf(total * 9 / 109)`. Shift GST (`Till.summary(orders).gst`, `$72.51` before ticket `#1049`) is the sum of each receipt's rounded GST, never `net * 9 / 109` (which drifts to `$72.52`).
2. **Five-cent cash rounding, cash only**: Cash amounts due round half away from zero to the nearest 5 cents (`Till.round5`), and the receipt displays an explicit `Cash rounding` line whenever rounding is non-zero. Card and QR payments are charged to the exact cent with no rounding line.
3. **Change**: For cash sales, `change = cash received - cash due`, where `cash due` is the rounded 5-cent amount (`$150.00 - $118.20 = $31.80` for ticket `#1049`).
4. **Expected cash in drawer**: `expectedCash = float + cashSales - cashRefunds`, where `cashSales` and `cashRefunds` use the rounded cash amounts actually collected or returned (`$150.00 + $194.60 - $19.00 = $325.60` before `#1049`; `$150.00 + $312.80 - $19.00 = $443.80` after `#1049`).

## Responsive behaviour

- **1440 x 900**: 6 catalog tile columns, `420px` ticket pane (`52px` header, compact `40px`-visual / `48px`-target customer and delivery row, tightened totals, `52px` keypad keys with `8px` gaps, `60px` Charge button so all four lines of `#1049` including the card note are visible without scrolling), `400px` Orders receipt preview, two-column Shift layout, locked `100dvh` with internal scrolling only.
- **1024 x 768**: 4 catalog tile columns, `380px` ticket pane, `360px` Orders receipt preview, `48px` keypad keys and `56px` Charge button at viewport heights of `820px` or less so at least three full ticket lines remain visible with no half-clipped text at the bottom.
- **Below 900px**: the document scrolls (no more `100dvh` lock) in a single column with 3 tile columns (2 below `600px`). The ticket leaves the side. A white bottom bar (`72px` plus the safe area, 1px `--line` top) holds `Open ticket` (`Ticket #1049, 9 items` over `$118.22`) and the big button on the right with the same labels, states and reasons as the desktop one. `Open ticket` opens the ticket as a full-height sheet (`role="dialog"`, `aria-modal`, its siblings `inert`, a `Close` button, `Escape`) with the slot rows, lines, totals and keypad. Payment and the receipt use the full width above the bar; the bar hides on Orders and Shift. Orders becomes a list of cards (receipt, time, total; customer, tender; items) and a card opens its slip as a bottom sheet. Shift moves the cashier and the Online pill into its header, shows the summary, then the closing table as stacked rows with labels, then the count rows (label, input, amount) in one column.
- **Below 600px**: the status bar keeps the mark, the three screens and the time `11:42` (the word `Tillroll` and `Sat 12 Dec` stay for screen readers only); category chips run in one row that scrolls sideways inside itself; delivery slots stack. Checked with no horizontal overflow at 360, 390, 768, 1024 and 1440.

## Accessibility

- `lang="en-SG"`, descriptive `<title>` and `<meta name="description">`, skip link to `#main`, banner/nav/main/aside landmarks, and one visually hidden `<h1>` (`Tillroll register, Saga Seed Flowers`).
- Screen switching implements the ARIA tabs pattern (`role="tablist"`, `role="tab"`, `role="tabpanel"`, roving `tabindex`, `ArrowLeft`, `ArrowRight`, `Home`, `End`).
- Product tiles expose exact item names via `aria-label` while preserving descriptive `alt` text on every photograph.
- Tender selection implements `role="radiogroup"` / `role="radio"` with roving `tabindex` and arrow-key switching; Card and QR confirmations use `role="switch"` (`Terminal approved`, `Payment received`).
- Modal dialogs set `role="dialog"`, `aria-modal="true"`, hide the background shell with `aria-hidden`, trap `Tab`/`Shift+Tab`, close on `Escape`, and restore focus to their opener.
- Category and order filters use `aria-pressed` toggles updated in place so keyboard focus is never lost.
- Order table rows are focusable (`tabindex="0"`) and selectable via click, Enter, or Space.
- Every interactive control, including the chartreuse Charge / Complete button, shows a `2px solid #14170F` focus ring with `2px` offset.
- One `aria-live="polite"` region announces screen switches, filter changes, line additions and keypad edits with updated ticket total, undo toasts, payment transitions, and receipt actions.
- Touch targets meet a `48px` minimum (`52px`/`48px` keypad keys, `60px`/`56px` Charge, `48px` hit targets on compact slot buttons, `Add note`, the cash breakdown toggle and menu items).
- The phone ticket sheet makes the rest of the page `inert` and returns focus to `Open ticket` on close; the `More` menu follows the menu button pattern; every saved note, delivery, customer, park, clear, count change and shift close is announced once in the polite live region.

## Do and don't

- **Do** keep chartreuse strictly as the fill behind ink text on the Charge / Complete sale control. **Don't** apply chartreuse to text, borders, icons, focus rings, tabs, chips, or the Online indicator.
- **Do** compute every displayed total, subtotal, GST figure, category share, and expected drawer balance from `TILLROLL` via `Till.*`. **Don't** hardcode prices, counts, or sums into markup.
- **Do** place item names, prices, and count badges below the tile photograph. **Don't** overlay text or badges on top of any flower photograph.
- **Do** keep tenders as plain words (`Cash`, `Card`, `QR`) with simple line icons. **Don't** add card scheme logos, bank or wallet names, drawn QR codes, or tax registration numbers.
- **Do** use `Overpass Mono` exclusively on the receipt slip. **Don't** style the live register ticket as torn paper or set the main UI in monospace.

## Tells

| A generic generated register would have | Tillroll has instead, and why |
|---|---|
| A left sidebar with Dashboard, Products, Reports | A 56px status bar and three screens, because a register is used standing at a counter |
| A coffee shop with emoji product tiles | A Singapore florist with sixteen real photographs and colour-chip text tiles for sundries |
| Dark neon styling and a glowing total | A warm pale ground, white ticket, and one chartreuse fill that only means money moves |
| Totals with tax added on top at checkout | GST 9% included in every displayed price, shown as `Includes GST 9% $9.76` |
| Cash change calculated to the single cent | Cash rounded to 5 cents with a visible rounding line; Card and QR charged exact |
| The active cart drawn as a torn paper receipt | A plain flat ticket panel; the 80 mm paper slip appears once, as a receipt |
| A KPI card dashboard for the shift | The closing table a cashier actually reconciles: expected, counted, difference, by denomination |
| Card scheme and e-wallet logo badges | `Cash`, `Card`, and `QR` as plain words with minimal line icons |
