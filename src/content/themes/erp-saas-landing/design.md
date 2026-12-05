---
version: alpha
name: "ERP SaaS Landing / Millrace"
description: "A product-led landing page for Millrace, an invented ERP for manufacturers and distributors of 50 to 1,000 people. Cool near-white ground, deep slate ink, one racking-blue accent drawn from industrial warehouse photography, Mona Sans with tabular figures, a live Inventory to GL 1300 hero reconciliation panel, five working module tabs sharing one ledger state, an editable CAD ROI calculator, and a validated demo-request form."

colors:
  ground: "#F2F4F7"
  on-ground: "#0D1726"
  surface: "#FFFFFF"
  on-surface: "#0D1726"
  surface-2: "#E9EDF2"
  on-surface-2: "#0D1726"
  ink: "#0D1726"
  ink-hover: "#1D2B3F"
  ink-2: "#3B4657"
  ink-3: "#5B6677"
  on-ink: "#FFFFFF"
  on-ink-muted: "#AEB8C6"
  line: "#D8DEE6"
  line-strong: "#7A8799"
  accent: "#1F5AA6"
  accent-hover: "#174A8C"
  accent-tint: "#E5EDF7"
  on-accent: "#FFFFFF"
  on-accent-tint: "#1F5AA6"
  positive: "#13703D"
  positive-tint: "#E3F1E8"
  on-positive-tint: "#13703D"
  negative: "#B42318"
  negative-tint: "#FBE9E7"
  on-negative-tint: "#B42318"
  warning: "#8A5300"
  warning-tint: "#FBF0DC"
  on-warning-tint: "#8A5300"
  hover-tint: "rgba(13, 23, 38, 0.04)"

typography:
  font-sans: '"Mona Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif'
  display:
    fontFamily: '"Mona Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: 60px
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: -0.03em
  section:
    fontFamily: '"Mona Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: 40px
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: -0.025em
  card-title:
    fontFamily: '"Mona Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.015em
  lead:
    fontFamily: '"Mona Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
  body:
    fontFamily: '"Mona Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
  interface:
    fontFamily: '"Mona Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0em
  label:
    fontFamily: '"Mona Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.02em
  panel-th:
    fontFamily: '"Mona Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: 11.5px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.06em

rounded:
  chip: 6px
  control: 8px
  card: 12px
  panel: 14px

spacing:
  space-1: 4px
  space-2: 8px
  space-3: 12px
  space-4: 16px
  space-5: 20px
  space-6: 24px
  space-8: 32px
  space-10: 40px
  space-12: 48px
  space-16: 64px
  gutter: 40px
  gutter-mobile: 24px
  margin-desktop: 112px
  section-pad: 96px
  section-pad-mobile: 64px

layout:
  content-max: 1216px
  header-height: 68px
  header-height-mobile: 64px
  control-height: 40px
  control-height-touch: 44px
  breakpoint-wide: 1280px
  breakpoint-tour: 1024px
  breakpoint-menu: 960px
  breakpoint-table: 768px
  breakpoint-mobile: 600px

focus:
  focus-width: 2px
  focus-offset: 2px

motion:
  dur-ui: 140ms
  dur-tab: 160ms
  dur-reveal: 480ms
  ease-out: "cubic-bezier(0.2, 0.7, 0.2, 1)"

components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    hoverBackground: "{colors.ink-hover}"
    rounded: "{rounded.control}"
    height: "{layout.control-height}"
    paddingInline: 18px
    fontSize: 14px
    fontWeight: 500
  button-outline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.line-strong}"
    hoverBackground: "{colors.surface-2}"
    hoverBorderColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: "{layout.control-height}"
  product-panel:
    backgroundColor: "{colors.surface}"
    chromeBackground: "{colors.surface-2}"
    borderColor: "{colors.line}"
    rounded: "{rounded.panel}"
    shadow: "0 1px 2px rgba(13, 23, 38, 0.06), 0 16px 40px -16px rgba(13, 23, 38, 0.22)"
  card:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.line}"
    rounded: "{rounded.card}"
  status-chip:
    positive: "{colors.positive-tint} with {colors.on-positive-tint}"
    warning: "{colors.warning-tint} with {colors.on-warning-tint}"
    negative: "{colors.negative-tint} with {colors.on-negative-tint}"
    accent: "{colors.accent-tint} with {colors.on-accent-tint}"
    neutral: "{colors.surface-2} with {colors.ink-2}"
    rounded: "{rounded.chip}"
  module-tab:
    backgroundColor: "transparent"
    textColor: "{colors.ink-2}"
    hoverBackground: "{colors.hover-tint}"
    selectedText: "{colors.ink}"
    selectedUnderline: "{colors.accent}"
    underlineWidth: 2px
    height: 48px
  data-table:
    headerBackground: "{colors.surface-2}"
    headerText: "{colors.ink-3}"
    cellText: "{colors.ink}"
    borderColor: "{colors.line}"
    highlightRow: "{colors.accent-tint}"
    subtotalRow: "{colors.ground}"
  form-control:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.line-strong}"
    invalidBorder: "{colors.negative}"
    invalidBackground: "{colors.negative-tint}"
    rounded: "{rounded.control}"
    height: "{layout.control-height}"
  focus-ring:
    color: "{colors.accent}"
    focus-width: "{focus.focus-width}"
    focus-offset: "{focus.focus-offset}"
---

# design.md: ERP SaaS Landing / Millrace

## Overview and intent

Millrace is an invented ERP for manufacturers and distributors of 50 to 1,000 people, headquartered in Kitchener, Ontario (`millrace.example`). Its primary reader is a controller or CFO at a 150 to 400 person operation that has outgrown an accounting package plus spreadsheets or an aging on-premise system, with the VP operations signing off alongside them.

Serious ERP buyers verify credibility in seconds: do the numbers in the interface add up, does the stock ledger tie to the general ledger, are landed cost, three-way match, routings and partial shipments handled natively, what does it cost in CAD, how long does implementation take, and where is data hosted. The page answers every one of those checks with real interactive records rather than marketing claims.

The page's one quiet decision is shared ledger state. Every panel shows the same moment in time (Thursday 3 December 2026, 10:42, day 3 of 5 in Tamarack Fasteners Inc.'s November 2026 close) and runs on one JavaScript `DATA` object. Allocating the unallocated landed cost in the hero panel reconciles the stock ledger to GL 1300, ticks "Inventory reconciled to GL 1300" in both the hero checklist and the Finance module tab, updates the unit cost of item `HCS-M12-60` in the Inventory tab from `0.4120` to `0.5621`, and unlocks the ability to lock November 2026 once depreciation is run in Finance.

### Section order

1. Sticky header: Millrace geometric mark and wordmark, five navigation links (Modules, Results, Customers, Security, Pricing), "Sign in" link and "Book a demo" ink button. Below 960px, collapses into a disclosure menu button.
2. Hero: split head row with a two-line `<h1>` on the left and the lead, buttons and three reassurance items aligned to its baseline on the right; below at full content width (1216px), the live Inventory to GL 1300 product panel cut by the 1440x900 fold so its top 480 to 540px shows.
3. Customer line: "Running 214 plants and distribution centres in Canada and the northern US" and six invented grey wordmarks (Halvard, Tamarack, Norquay Plastics, Petawawa Precision, Saugeen Foods, Cobequid Marine), tightened to ~40px above and ~56px below at 1440px and arranged as a clean 2x3 grid on phones.
4. Module tour: an attached single-row underline tab bar across the top edge of one unified product panel, switching five ARIA tabs (Finance, Inventory, Purchasing, Production, Sales). Split section header (eyebrow and H2 left, lead right).
5. One order, one record: full-bleed `--surface` band with a sticky left-column header (at 1024px and up) beside a five-step connected vertical trace following sales order `SO-58210` through work order `WO-30418`, plating receipt, shipment `SH-77302`, and a balanced three-row GL journal table for `INV-58210`. Steps 1 and 2 are done (filled accent nodes); steps 3 to 5 fall after the page moment (Thu 3 Dec 10:42), so they are marked "Scheduled" with dashed nodes and future-tense copy, and the invoice journal is shown as the posting that will happen on shipment. The trace reads the same state as the module tour: receiving the plating in Production turns step 3 into "Done, Thu 3 Dec", and choosing the split in Sales rewrites step 4 as two shipments, so the two sections never disagree.
6. Make and move: on `--ground`, left-aligned header above two side-by-side cards pairing 4:3 workplace photographs (`photo-make.webp` for Plants, `photo-move.webp` for Distribution centres) with three operational facts each.
7. Results: full-bleed `--surface` band with split header, four median figures from 38 live customers, and an editable CAD ROI calculator with formatted text inputs (`CA$` / `%`), a lifted year-one summary row, and live formulas.
8. Customer story: on `--ground` with no section header (`Halvard Wire & Cable` is the heading), pairing `photo-story.webp` at equal height on the left with the narrative, plain large curly-quoted pull quote by Odile Marchetti (no accent bar, no initials circle), and a three-column before/after evidence table on the right.
9. Security and compliance: on `--ground` with a sticky left-column header (at 1024px and up) beside eight plain label-and-fact rows on a white `--surface` card. No certifier badges.
10. Pricing and implementation: full-bleed `--surface` band with left-aligned header, published annual CAD rates per user, fixed-fee implementation starting at CA$64,000.00, and the four-stage 16-week plan.
11. Demo request: on `--ground`, three-step process description on the left and a validated white-card form on the right that checks work-email domains and confirms with reference `DR-1203-0418`.
12. Footer: on `--surface`, wordmark, four link columns (Product, Company, Resources, Legal), and legal line ("© 2026 Millrace Software Inc., Kitchener, Ontario").

## Colour

The ground is `--ground` (`#F2F4F7`), a cool pale grey that separates cleanly from white `--surface` (`#FFFFFF`) product panels and cards without dark-mode theatrics. Inset table headers and app chrome use `--surface-2` (`#E9EDF2`). Primary text and primary buttons use deep slate `--ink` (`#0D1726`), keeping the single accent restrained.

The accent is racking blue `--accent` (`#1F5AA6`), sampled from the blue steel pallet racking in `photo-move.webp` and `photo-story.webp` so the UI and photographs belong to one industrial palette. It appears only on active tabs, links, selected rows, focus rings, and small timeline or check marks. Primary buttons stay `--ink` so blue never floods the page.

Rejected accents:
- Cobalt `#2B4FD1` was rejected because it sits too close to generic framework defaults and neighbouring catalog themes.
- Carmine red was rejected because in a finance product red means a negative variance or held AP invoice, and the panels display real variances.

### Measured WCAG AA contrast table

| Foreground | Background | Ratio | Use |
|---|---|---:|---|
| `--ink` (`#0D1726`) | `--ground` (`#F2F4F7`) | 16.32:1 | Headings and body text on page ground |
| `--ink-2` (`#3B4657`) | `--ground` (`#F2F4F7`) | 8.66:1 | Secondary copy and leads |
| `--ink-3` (`#5B6677`) | `--ground` (`#F2F4F7`) | 5.28:1 | Captions, metadata, wordmarks |
| `--ink-3` (`#5B6677`) | `--surface` (`#FFFFFF`) | 5.81:1 | Panel subtitles and table labels |
| `--ink-3` (`#5B6677`) | `--surface-2` (`#E9EDF2`) | 4.95:1 | Table column heads and chrome text |
| `--ink-3` (`#5B6677`) | `--accent-tint` (`#E5EDF7`) | 4.93:1 | Secondary text on selected rows |
| `--ink-3` (`#5B6677`) | `--warning-tint` (`#FBF0DC`) | 5.15:1 | Metadata inside warning surfaces |
| `--accent` (`#1F5AA6`) | `--surface` (`#FFFFFF`) | 6.84:1 | Links and focus indicators on white |
| `--accent` (`#1F5AA6`) | `--ground` (`#F2F4F7`) | 6.21:1 | Links and active markers on ground |
| `--accent` (`#1F5AA6`) | `--accent-tint` (`#E5EDF7`) | 5.79:1 | Active tab text and accent chips |
| `--on-accent` (`#FFFFFF`) | `--accent` (`#1F5AA6`) | 6.84:1 | Text or step numbers on accent |
| `--on-ink` (`#FFFFFF`) | `--ink` (`#0D1726`) | 17.98:1 | Primary button text and user badge |
| `--on-ink-muted` (`#AEB8C6`) | `--ink` (`#0D1726`) | 8.97:1 | Optional secondary text on ink surfaces |
| `--positive` (`#13703D`) | `--positive-tint` (`#E3F1E8`) | 5.28:1 | Reconciled, matched, done chips |
| `--negative` (`#B42318`) | `--negative-tint` (`#FBE9E7`) | 5.61:1 | Held invoice lines, form errors |
| `--warning` (`#8A5300`) | `--warning-tint` (`#FBF0DC`) | 5.61:1 | Out-of-balance and below-reorder chips |
| `--line-strong` (`#7A8799`) | `--surface` (`#FFFFFF`) | 3.65:1 | Input, select, checkbox, outline button edges |
| `--line-strong` (`#7A8799`) | `--ground` (`#F2F4F7`) | 3.31:1 | Controls resting directly on ground |

`--line` (`#D8DEE6`) measures 1.35:1 on white and is strictly decorative (section dividers, table cell rules, card framing). It is never the sole boundary of an interactive control.

## Typography

One typeface family sets the entire page via a single Google Fonts `<link>` and token `--font-sans` (`"Mona Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`): **Mona Sans** (weights 400, 500, 600; OFL). No monospace font is loaded; document identifiers (`PO-24117`, `WO-30418`, `SO-58210`, `GL 1300`) are set in Mona Sans.

### Tabular-figures rule (slashed-zero rule) and font selection

Mona Sans was verified with `tabular-figures.mjs` as **TABULAR, ALIGNED, SAME WIDTH IN BOLD**. However, Mona Sans's tabular figure set draws a slashed zero and no OpenType feature (`zero`, `ss01` to `ss08`, `cv01` to `cv08`, `salt`) disables it. Because slashed zeros look distracting in prose, `.tnum` (`font-variant-numeric: tabular-nums lining-nums`) is applied **strictly where columns or grids of figures must align**:
- Numeric table cells containing amounts and quantities (`.data-table td.num` and `.journal-lines td.num`)
- The hero reconciliation rows' amount column
- Invoice and order total values (Purchasing and Sales totals)
- Phone stacked mini-grid numeric values and right-aligned line amounts (Inventory, Purchasing, Production, Sales)
- The ROI calculator results column
- Debit and credit columns in journal tables (Finance "Journals this close" and Trace step 5)

Everywhere else uses proportional figures: running copy, secondary lines, security rows (`1 Oct 2025 to 30 Sep 2026`, `SAML 2.0`), trace step descriptions, hero PO descriptions, panel subtitles with timestamps (`Thu 3 Dec 2026, 10:42`), status chips (`Out by 12,612.40`), pricing figures (`CA$165.00`), the medians strip, customer story evidence stats, calculator inputs and summary figures, Sales `qty x price` expressions, and the calculator formula column (both desktop and phone).

- Runner-up: **Reddit Sans** also passed the tabular-figures check, but its rounder geometry felt softer than a finance buyer expects and its name carries consumer-brand associations.
- Rejected after measurement: **Wix Madefor Text**, **Golos Text**, **Be Vietnam Pro**, and **Gantari** failed the tabular-figures check (proportional figures shift column alignment in financial tables).

### Type scale

- **Display (`h1`)**: 60px / 1.04 / weight 500 / `-0.03em` tracking on desktop (40px / 1.06 on phones).
- **Section heading (`h2`)**: 40px / 1.1 / weight 500 / `-0.025em` tracking on desktop (30px / 1.12 on phones).
- **Card title (`h3`)**: 20px / 1.3 / weight 600 / `-0.015em`.
- **Lead**: 19px / 1.55 / weight 400 in `--ink-2` (17px on phones).
- **Body**: 16px / 1.6 / weight 400 in `--ink` or `--ink-2`.
- **Interface and tables**: 13px / 1.4 / weights 400 and 500, with `tabular-nums lining-nums` scoped only to numeric columns (`td.num`) and aligned total values.
- **Small label**: 12px / 1.4 / weight 500 / `+0.02em`, sentence case in `--ink-3`.
- **Panel column heads (`th`)**: 11.5px / 1.4 / weight 500 / `+0.06em` uppercase in `--ink-3`, used exclusively inside product panels and financial tables.

## Layout

- Maximum content width is `1216px` (`--content-max`). At 1440px this produces `112px` side margins; at 768px side gutters are `40px` (`--gutter`); at 600px and below side gutters tighten to `24px`.
- Sections carry `96px` of vertical padding (`--section-pad`) on desktop and `64px` on phones. Rather than repeating hairlines and one identical split header on every section, the page alternates three full-bleed `--surface` tonal bands (Trace, Results, Pricing) against `--ground` (Hero/Modules, Make & Move, Customer story/Security, Demo request) and varies headers deliberately: split headers for Modules and Results, sticky left-column headers at 1024px+ for Trace and Security, left-aligned stacked headers for Make & Move and Pricing, and no section header on Customer story.
- The customer logo band sits ~40px below the hero panel and ~56px above Modules at 1440px, wrapping to a 3x2 grid on tablet and an equal-height 2x3 grid on phones.
- The hero head row uses a `1.08fr` / `0.92fr` two-column grid with `align-items: baseline` so the lead paragraph begins on the first-line baseline of the two-line `<h1>`. Below it, the full-width `1216px` product panel starts roughly 380px down the viewport so its top 480 to 540px (including the top chrome, the GL 1300 table, and the 48px bolt thumbnail) sits above the 1440x900 fold while the bottom of the panel invites scrolling.

## Elevation and borders

Only one shadow token exists on the page: `--shadow-panel` (`0 1px 2px rgba(13, 23, 38, 0.06), 0 16px 40px -16px rgba(13, 23, 38, 0.22)`). It is applied solely to the hero product panel and the module tour product panels so live software stands slightly forward from static page cards.

All other cards sit flat with a 1px `--line` border (using `--surface` on ground sections and `--ground` on `--surface` tonal bands). Interactive controls (outline buttons, radio options, inputs, selects, textareas, checkboxes) use 1px `--line-strong` borders to satisfy non-text contrast (>= 3:1), while the module tab bar sits flush along the top edge of `.tour-shell` with a 2px `--accent` underline on the active tab.

## Shape

Four restrained radii match industrial software proportions:
- `6px` (`--radius-chip`): status chips, item thumbnail, progress bar accents.
- `8px` (`--radius-control`): buttons, inputs, selects, tabs, inset boxes.
- `12px` (`--radius-card`): content cards, photo frames, form container, landed-cost box.
- `14px` (`--radius-panel`): the hero product panel and the module tour product panels.

## Motion

Motion is functional and minimal:
- Module tab panels cross-fade over `160ms` (`--dur-tab`) using `--ease-out` (`cubic-bezier(0.2, 0.7, 0.2, 1)`).
- Control hover and focus transitions run in `140ms` (`--dur-ui`).
- Below-the-fold sections rise `12px` and fade in once over `480ms` (`--dur-reveal`) strictly behind `.js-reveal .reveal`. JavaScript adds `.js-reveal` to `<html>` only when reduced motion is off, and arms `.is-pending` on the first scroll exclusively for elements below the viewport so static full-page renders are never trapped at zero opacity.
- Under `@media (prefers-reduced-motion: reduce)`, `.js-reveal` is never added and all transition and animation durations collapse to `0.01ms`.

## Imagery

All four photographs are CC0 1.0 assets from rawpixel, stored flat in `src/content/themes/erp-saas-landing/` and credited in `PHOTOS.md`. No external images, CSS `background-image` rules, illustrations or portraits appear anywhere on the page. Every `<img>` sets explicit `width`, `height`, descriptive `alt` text, a `--surface-2` placeholder background, and `loading="lazy"` below the fold.

### Shot list

| Slot | File | Natural size | Render rule | Subject |
|---|---|---:|---|---|
| Hero panel landed-cost row | `photo-item-bolt.webp` | 240x240 | 48px square, `object-fit: cover` | Close-up of zinc-plated M12 hex cap screw on nuts and threaded rod |
| Make card (Plants) | `photo-make.webp` | 1024x768 | At most 600px wide, 4:3 crop | Face mill cutting bare steel with metal chips on the machining table |
| Move card (Distribution centres) | `photo-move.webp` | 768x1024 | At most 600px wide, 4:3 crop with `object-fit: cover` | Racked warehouse aisle with blue pallet racking and boxed cartons |
| Customer story (Halvard Wire & Cable) | `photo-story.webp` | 1024x683 | At most 600px wide | Bright distribution warehouse with wire and cable reels on blue racking |

### Photography direction and replacement guide

Keep cool daylight industrial lighting, bare steel, concrete floors, blue racking, and work in progress photographed at working distance with no human faces or legible third-party brand logos.

To replace a photograph:
1. Keep the exact filename (`photo-item-bolt.webp`, `photo-make.webp`, `photo-move.webp`, or `photo-story.webp`).
2. Export as WebP at quality 78 to 80, keeping dimensions appropriate for the slot (at most 1024px wide for content photos and 240px square for the item thumbnail).
3. Update `width`, `height` and `alt` attributes on the matching `<img>` tag, verify that `photo-move.webp` crops cleanly at 4:3 with `object-fit: cover`, and record the source, creator and CC0 or CC BY licence in `PHOTOS.md`.

## Components

### Header and mobile menu disclosure
Sticky on `--ground`; gains a 1px `--line` bottom border after 8px of scroll. Below 960px, desktop links and actions fold into a 44x44px `.menu-toggle` button (`border: 1px solid var(--line-strong)`). Opening toggles `aria-expanded`, swaps the icon from menu to close, and moves focus to the first drawer link. Pressing Escape closes the drawer and returns focus to the toggle; selecting a link or widening past 960px closes it automatically.

### Hero product panel (Inventory to GL 1300)
Full-width `1216px` HTML workspace framed by a `--surface-2` top chrome bar containing the Millrace mark, entity switcher (`Tamarack Fasteners Inc. · CAD`), module jump buttons, a working document quick-jump search field (`PO-24117`, `GL 1300`, `HCS-M12-60`, `LWR-88213`, `WO-30418`, `SO-58210`), and user badge `RD`. At 1024px and up, a 296px left rail displays the shared November 2026 close checklist and six-segment progress bar; below 1024px, the rail is replaced by a compact close strip (`November close, day 3 of 5 · 4 of 6 done`, six-segment bar, and a `View checklist` button that jumps to Finance) that stays on one line at 768px and wraps cleanly to two lines at 600px and below (text left, `View checklist` right on line 1, six-segment bar full width on line 2). Every close view renders from one `getCloseState()` snapshot through `renderCloseViews()`, so the hero rail, compact strip, Finance badge, checklist, journals, lock button, and reverse controls can never disagree. Clicking "Allocate landed cost" posts journal `LC-0391`, updates Mississauga finished goods from `538,912.18` to `551,524.58`, brings the difference to `0.00`, flips the chip from warning ("Out by 12,612.40") to positive ("Reconciled"), reveals a "Reverse" button (disabled once November 2026 is locked), and announces the change via `aria-live="polite"`.

### Module tour tabs and working panels
Implements the WAI-ARIA Tabs pattern (`role="tablist"`, `role="tab"`, `role="tabpanel"`, roving `tabindex`) as a single-row underline tab bar attached directly as the top edge of the unified `.tour-shell` panel. The selected tab uses `--ink` text with a 2px `--accent` bottom underline; on phones the tab bar scrolls horizontally inside its own container with the active tab scrolled into view, the intro hides its three check bullets (keeping heading and one-sentence lead), and paired footer buttons sit side by side where they fit. ArrowRight and ArrowLeft cycle tabs with wrap-around; Home and End jump to Finance and Sales.
- **Finance**: pairs a compact close checklist table (Task, Owner, Due, State) on the left with a live "Journals this close" panel on the right showing `LC-0391` (a stock-ledger-only cost adjustment: `HCS-M12-60, Mississauga FG` `+12,612.40`, GL `0.00`, because the freight, brokerage and duty bills already debited GL 1300 on Fri 27 Nov; a second GL debit would count them twice) and `DEP-1126` (`Dr 6400 Depreciation expense / Cr 1590 Accumulated depreciation`, `14,206.33`), each flipping from `Draft` to `Posted Thu 3 Dec 10:42` as its action runs. "Lock November 2026" enables only when all 6 tasks are done; pressing it shows "November 2026 locked Thu 3 Dec, 10:44" and disables both reverse actions (`Reverse` on the hero landed-cost card and `Reverse depreciation`).
- **Inventory**: displays `HCS-M12-60` stock across Mississauga FG and Calgary DC, reflecting the live landed unit cost (`0.4120` before hero allocation, `0.5621` after). "Create transfer TR-1187" moves 12,000 units into an "In transit to Calgary" row arriving Tue 8 Dec while keeping total units constant at `119,200`.
- **Purchasing**: renders three-way match lines for invoice `LWR-88213` with tolerance (`1.0%` or `150.00` per line), minimum width on the Line column so items stay on one to two lines, and a concise held chip ("Held, 0.180 t short") with "241.56 held until received" stacked cleanly below it so nothing clips at any viewport width. "Pay received quantity" approves `40,416.98` incl. HST and raises debit memo `DM-0218` for `272.96`; "Hold for buyer" pauses payment; "Reset decision" (hidden until a decision is made) restores the open exception. Both decision buttons expose `aria-pressed`.
- **Production**: renders routing operations 10 to 50 for `WO-30418` with computed scrap (`499 pcs`, `0.82%` of 61,200 blanks). "Receive 60,701 from plating" closes op 40 (`Done`) and advances op 50 (`Ready`), with a reverse toggle.
- **Sales**: renders `SO-58210` with computed subtotal (`26,728.00`), 13% HST (`3,474.64`), and total (`30,202.64`). An arrow-key navigable `role="radiogroup"` switches between "Ship complete, Tue 8 Dec" (1 shipment, 44,000 pcs) and "Ship available now" (2 shipments: 24,000 pcs Fri 4 Dec and 20,000 pcs Tue 8 Dec) without changing order totals.

### ROI calculator
Six editable text inputs (`type="text" inputmode="decimal"`) for `inventoryValue`, `carryingRatePct`, `closePeople`, `hourlyCost`, `expeditedFreight`, and `fullUsers` with `CA$` prefixes or `%` suffixes inside the field edges and a "Reset defaults" button. On focus, valid fields show the raw unformatted number and select all of it so typing replaces the value immediately; values are never rewritten during typing and format with grouped thousands (`7,200,000`, `122,600`, `58.00`) only on blur. Negative values show "Enter a value of 0 or more" and non-numbers show "Enter a number" under their field while keeping the last valid calculated figures. Above the formula table, a lifted summary row highlights "Net, year one" (`CA$182,028.00`) and "Payback" (`5.3 months`) at 26px medium weight. Negative net values render in `--negative`; zero annual benefit reports "No payback" safely without division by zero.

### Customer story (Halvard Wire & Cable)
Presented without a section eyebrow or generic testimonial chrome: `Halvard Wire & Cable` is the direct heading, paired at equal height on desktop with `photo-story.webp` (`object-fit: cover`, max 600px wide, no taller than the text column). Odile Marchetti's quote is set as plain 23px ink text with curly quotes and small attribution underneath (no accent bar, no initials circle), followed by a three-column before/after evidence table with a top rule.

### Demo request form
Validates on submit (`novalidate` with inline errors) and clears errors as fields are corrected. Checks required fields (Full name, Work email, Company, Role), integer range 1 to 99 for Plants and warehouses, at least one Module of interest checkbox chip, and rejects free email domains (`gmail.com`, `outlook.com`, `yahoo.com`, `hotmail.com`, `live.com`, `icloud.com`) with "Use your company email". Sets `aria-invalid="true"` and links messages via `aria-describedby`, moving focus to the first invalid control on submit. Valid submission replaces the form with confirmation `DR-1203-0418` showing an inline "Request received" chip, the submitter's first name and email, and a "Send another request" button that resets and restores the form. Programmatic focus on the confirmation container (`tabindex="-1"`) suppresses the outer box outline while keeping the `:focus-visible` ring on "Send another request".

## The data model

Every figure rendered in the hero panel, module tour, order trace, medians and calculator originates from one `DATA` object in `<script>` paired with a single `state` object (`allocated`, `depreciationDone`, `periodLocked`, `transferCreated`, `poDecision`, `platingReceived`, `shipMode`, `activeModule`). No total, difference, count, scrap percentage or invoice sum is hardcoded in HTML.

### Invariants (always true across every state)

1. **Stock ledger total equals the sum of locations**: `stockTotal = sum(location.value)` (`1,359,407.25` before allocation; `1,372,019.65` after adding `12,612.40` to Mississauga finished goods).
2. **Difference equals GL less stock ledger**: `diff = glBalance - stockTotal` (`1,372,019.65 - 1,359,407.25 = 12,612.40` before; `0.00` after).
3. **Landed cost total and unit cost**: `receiptValue = qty * baseUnitCost` (`84,000 * 0.4120 = 34,608.00`); `duty = round2(receiptValue * 0.065)` (`2,249.52`); `totalLanded = freightAndDrayage + brokerage + duty` (`9,977.88 + 385.00 + 2,249.52 = 12,612.40`). The unit cost after allocation is `0.4120 + 12,612.40 / 84,000 = 0.562148`, rounded once at the end to 4 places as `0.5621`. Never round the per-unit share first: `0.15015 + 0.4120 = 0.56215` would round to `0.5622`, a figure the ledger does not support.
4. **Close checklist lock guard**: `Lock November 2026` remains disabled whenever `doneCount < 6`. While unlocked, reversing either hero landed-cost allocation or depreciation immediately updates every close view (hero rail, hero compact strip and six-segment bar, Finance badge, desktop and phone checklist, journals, open-task count) and disables `Lock November 2026`. Once November 2026 is locked, both reverse actions (`Reverse` on the landed-cost card and `Reverse depreciation`) are disabled.
5. **Available equals on hand less committed, and total inventory is conserved**: for every location row, `available = onHand - committed`. Creating transfer `TR-1187` moves `12,000` from Mississauga FG (`96,400` to `84,400`) to In transit (`12,000`), keeping total on-hand units constant at `119,200` and total available at `59,350`.
6. **Invoice total equals lines plus 13% HST**: for Purchasing `LWR-88213`, `subtotal = 23,662.40 + 12,346.40 = 36,008.80`, `HST = 4,681.14`, `total = 40,689.94`, and `approvedPayment (40,416.98) + debitMemo (272.96) = 40,689.94`. For Sales `SO-58210`, `subtotal = 11,760.00 + 14,200.00 + 768.00 = 26,728.00`, `HST = 3,474.64`, `total = 30,202.64`, and the same three figures populate the GL journal entry in step 5 of the trace.
7. **Production scrap rate**: `totalScrap = sum(op.scrap)` (`312 + 187 + 0 = 499`), `scrapPct = (499 / 61,200) * 100 = 0.82%`.
8. **ROI calculator**: `carryingSaved = inventory * 0.11 * (rate / 100)`, `closeSaved = 5 * people * 7.5 * 12 * hourly`, `freightSaved = freight * 0.38`, `annualBenefit = sum`, `yearOneCost = users * 165 * 12 + 64,000`, `net = annualBenefit - yearOneCost`, `payback = yearOneCost / (annualBenefit / 12)`.

## Responsive behaviour

Designed for zero page-level horizontal overflow from `360px` to `1440px` and wider:
- **1120px and below**: hero `<h1>` wraps naturally instead of forcing two fixed lines; Finance tab stacks "Journals this close" below the checklist table.
- **1023px and below**: hero panel hides the checklist rail and shows the compact one-line close strip at the top of the panel body; module tour panels stack copy above the workspace; Trace and Security left headers unstick and stack above their content; medians convert from 4 columns to 2x2.
- **960px and below**: header collapses to the mobile menu disclosure; hero head row stacks; ROI calculator, Customer story (photo at 3:2 aspect ratio), Pricing, and Demo request stack cleanly into single columns.
- **768px and below**: touch controls expand to `44px` minimum height; wide product tables (`Finance`, `Inventory`, `Purchasing`, `Production`, `Sales`, `ROI calculator`) scroll inside focusable `.table-scroll` regions with `position: sticky; left: 0` on the first column so row identifiers stay visible during horizontal scroll; Make & Move cards cap at 600px wide so photographs fill card width edge to edge.
- **600px and below**: side gutters tighten to `24px`, section padding to `64px`, `<h1>` to `40px`, `<h2>` to `30px`; the hero compact close strip sits on two lines (text left and `View checklist` right on line 1, six-segment bar full width on line 2); hero location rows stack site over stock class and the landed-cost breakdown forms a 2x2 non-wrapping grid; customer wordmarks form a 2x3 equal-height grid with a shared left text edge and glyphs contained inside the column width; module tabs scroll horizontally as a single row, module intros hide their three check bullets, and paired footer buttons sit side by side where they fit; form fields collapse to a single column.

### Phone presentation of tables

At `600px` and below, no financial figure clips or forces horizontal scrolling while desktop and tablet (`> 600px`) tables remain unchanged:
- **Hero stock table**: shortens the amount column header to `CAD` (via `display: none` toggle), sets `12px` cell side padding, and keeps figures `nowrap` so the table fits inside `312px` without scrolling.
- **Module tour tables**: each desktop `.table-scroll` hides with `display: none` and reveals a sibling phone list rendered from the same `DATA` and `state` (so screen readers receive the content once, never twice). Finance checklist rows stack the wrapping task name, `Owner · date` in small `--ink-3`, and any `Allocate above` link on the left beside the Done/Open chip on the right; Inventory and Production stack each location or operation and its status chip above a three-column tabular mini-grid (`On hand / Committed / Available` and `In / Good / Scrap`); Purchasing renders one block per invoice line with item name, a 2x2 tabular mini-grid (`Ordered`, `Received`, `Invoiced`, `Price per t`), right-aligned invoiced amount, and the result chip with its variance note; Sales renders one block per order line with item code and description, `qty x price` left and tabular line amount right, and the available-to-promise line below in small `--ink-3`.
- **ROI calculator formula table**: hides the middle `Formula` column with `display: none`, unsticks the first column, removes `min-width`, and displays the formula in small `--ink-3` text directly under each line label so `Line` and `Result (CAD)` fit cleanly without scrolling.

## Accessibility

- Document language set to `lang="en-CA"` with descriptive `<title>` and meta description.
- Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`), one `<h1>`, and a `.skip-link` as the first focusable element.
- Global `:focus-visible` ring uses `--focus-width` (`2px`) solid `--accent` with `--focus-offset` (`2px`) (6.84:1 on white, 6.21:1 on ground). Programmatic focus on the demo confirmation container (`tabindex="-1"`) suppresses the outer box outline while interactive controls keep `:focus-visible`.
- All interactive widgets support full keyboard operation: Escape on mobile menu and search, ArrowLeft/ArrowRight/Home/End on module tabs, Arrow keys on Sales shipping radio group, keyboard-scrollable table regions (`tabindex="0"` with `role="region"`), and inline form validation with focus management.
- State changes announce politely through `aria-live="polite"` regions.

## Do and don't

- **Do** compute every displayed total, variance, count, and percentage from `DATA` so the panels always reconcile.
- **Do** keep primary buttons in `--ink` and reserve `--accent` (`#1F5AA6`) for links, active tabs, focus rings, and small operational cues.
- **Do** use `--line-strong` (`#7A8799`) on every input, select, checkbox, radio option, and outline button border.
- **Do** restrict `.tnum` (`tabular-nums lining-nums`) strictly to aligned numeric table columns (`td.num`) and invoice/order total values, using proportional figures everywhere else so Mona Sans's slashed zero never appears in prose.
- **Don't** add a dark hero, gradients, glass blur, glow shadows, giant poster numerals, emoji, or certification badge walls.
- **Don't** render any photograph wider than 600px (or the item thumbnail larger than 48px), and don't add portraits or stock office meetings.
- **Don't** replace real document numbers and accounting entries with placeholder KPI tiles or generic SaaS slogans.
- **Don't** use em dash characters anywhere in visible text or documentation.

## Tells table

| The generated version of this theme would have | Millrace has instead, and why |
|---|---|
| A dark navy hero with a glowing dashboard screenshot | A pale grey hero and a working HTML panel of one reconciliation, because the buyer is a controller |
| Four KPI cards "Revenue $48,290 +12.5%" | A stock ledger that does not tie to GL 1300 by 12,612.40 and a button that fixes it |
| "Unlock seamless operations" | "Stock, orders and the ledger in one record." and the trade's words: landed cost, three-way match, routing, available to promise |
| Three icon cards in a row | Five module tabs, each with a working panel and real document numbers |
| "10,000+ customers, 99.9% uptime" | 214 plants and distribution centres; 99.95% in contract and 99.97% measured with the period |
| ROI claims with no basis | Medians from 38 customers with the basis written beside them, and a calculator that shows its formula |
| Certification badge wall | Plain rows: what the report covers, for which period, and how to get it |
| "Contact sales for pricing" | Per-user prices and a fixed implementation fee |
| A stock photo of people in a meeting | A reel warehouse, a face mill in steel, a racked aisle; no faces |
| Indigo accent | Racking blue taken from the photographs, ink primary buttons |
