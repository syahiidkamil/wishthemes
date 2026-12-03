---
version: alpha
name: Store Admin Dashboard
description: The back office home of Counter, a small online homeware and kitchen goods shop. Neutral, precise and quiet, with one petrol accent kept for data and current state, real product photographs, and numbers that add up.

colors:
  bg: "#F5F4F2"
  on-bg: "#1C1A18"
  surface: "#FFFFFF"
  on-surface: "#1C1A18"
  surface-2: "#FAF9F8"
  on-surface-2: "#1C1A18"
  surface-3: "#F0EEEB"
  on-surface-3: "#1C1A18"
  tile: "#EEECE8"
  line: "#E7E4E0"
  line-strong: "#D8D4CF"
  line-control: "#948D86"
  ink: "#1C1A18"
  ink-2: "#57524D"
  ink-3: "#6F6963"
  accent: "#1F6A83"
  on-accent: "#FFFFFF"
  accent-hover: "#195870"
  accent-soft: "#E6F0F3"
  on-accent-soft: "#185A70"
  accent-ink: "#185A70"
  series-2: "#948D86"
  pos: "#17704A"
  pos-soft: "#E7F4EC"
  on-pos-soft: "#17704A"
  neg: "#B3261E"
  neg-soft: "#FBECEA"
  on-neg-soft: "#B3261E"
  warn: "#935A06"
  warn-soft: "#FCF1DD"
  on-warn-soft: "#935A06"
  warn-dot: "#D08A1C"
  cat-1: "#1F6A83"
  cat-2: "#4A8CA4"
  cat-3: "#7BAABD"
  cat-4: "#A9C8D4"
  cat-5: "#D2E3E9"
  ink-button: "#1C1A18"
  on-ink-button: "#FFFFFF"
  avatar-1: "#E9E3D8"
  on-avatar-1: "#5E513C"
  avatar-2: "#DFE8E1"
  on-avatar-2: "#3F5A47"
  avatar-3: "#E5E2EA"
  on-avatar-3: "#514A5F"
  avatar-4: "#EADFDA"
  on-avatar-4: "#6A4A3E"
  bulk: "#1C1A18"
  on-bulk: "#F2F0ED"
  bulk-muted: "#BEB8B1"
  bulk-line: "#3B3835"
  bulk-focus: "#8AC6DA"

typography:
  page-title:
    fontFamily: "Geist, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.015em
  figure-lg:
    fontFamily: "Geist, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.025em
  figure:
    fontFamily: "Geist, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.025em
  figure-sm:
    fontFamily: "Geist, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.02em
  card-title:
    fontFamily: "Geist, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0
  body-sm:
    fontFamily: "Geist, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0
  label:
    fontFamily: "Geist, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0
  caption:
    fontFamily: "Geist, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0
  order-id:
    fontFamily: "Geist Mono, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0
  keycap:
    fontFamily: "Geist Mono, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 11px
    letterSpacing: 0
  axis:
    fontFamily: "Geist, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 14px
    letterSpacing: 0

rounded:
  xs: 4px
  sm: 6px
  md: 8px
  lg: 10px
  card: 14px
  pill: 999px

spacing:
  gutter: 28px
  gap: 16px
  card-pad: 20px
  cell-pad: 12px
  mobile-gutter: 16px
  mobile-gap: 12px

layout:
  sidebar-w: 248px
  sidebar-rail: 68px
  topbar-h: 60px
  canvas-max: 1680px
  table-min: 940px
  drawer-below: 1024px
  stacked-rows-below: 640px

components:
  button-primary:
    backgroundColor: "{colors.ink-button}"
    textColor: "{colors.on-ink-button}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    height: 36px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.line-strong}"
    rounded: "{rounded.md}"
    height: 36px
  card:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.line}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-pad}"
  delta-up:
    backgroundColor: "{colors.pos-soft}"
    textColor: "{colors.on-pos-soft}"
    rounded: "{rounded.pill}"
    height: 20px
  status-badge:
    backgroundColor: "{colors.surface-3}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.sm}"
    height: 22px
  nav-item-current:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.line}"
    rounded: "{rounded.md}"
    height: 34px
  table-row:
    backgroundColor: "{colors.surface}"
    hoverBackground: "{colors.surface-2}"
    selectedBackground: "{colors.accent-soft}"
    dividerColor: "{colors.line}"
    rowHeight: 60px
  menu:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.line}"
    rounded: "{rounded.lg}"
  bulk-bar:
    backgroundColor: "{colors.bulk}"
    textColor: "{colors.on-bulk}"
    rounded: 12px
  focus-ring:
    color: "{colors.accent}"
    width: 2px
    offset: 2px
---

# design.md: Counter, store admin

This file explains the store admin dashboard theme: what it is for, why its values are what they are, and how to change it without losing what makes it work. `index.html` is the whole page in one file; `components.html` shows every component on one sheet with the same tokens and class names. The front matter above is normative and equals the CSS custom properties in `index.html` (light mode; the dark values are in the colour section).

## Intent

Counter is an invented online shop selling homeware and kitchen goods: stoneware bowls, glassware, linen, a cast iron skillet. The page is the first screen the owner sees in the morning. It has to answer four questions in the order she asks them:

1. How did we do over the period, and against the one before?
2. What sold?
3. Which orders need me right now?
4. What is about to run out?

The direction is **neutral, precise, quiet**. It sits in the same family as the admin templates people actually buy (Tailwind Plus, Cruip, HeroUI), and earns its place by being calmer and more exact than they are: one accent, warm stone neutrals instead of blue greys, real photographs of the goods, and figures that reconcile. Nothing on the page is decorative. If an element does not help answer one of the four questions, it is not there.

## Colour

Warm stone neutrals carry almost everything. The canvas (`bg`) is a pale stone, cards (`surface`) are white, and three greys of ink (`ink`, `ink-2`, `ink-3`) set hierarchy without size jumps.

The one accent is **petrol** (`accent`, `#1F6A83` light, `#6DB6CE` dark). It is reserved for data and for state: the current period line, the selected period, the focus ring, checked boxes, the count on the current nav item. It is not indigo or purple on purpose, and it is not used for the primary button: that button is ink (`ink-button`), so the accent keeps meaning "this is data or this is where you are".

The comparison series (`series-2`) is a mid grey, measured at 3.27:1 on white so the previous period line still reads as a line and not as a shadow. Category shares use a five step ramp of the accent (`cat-1` to `cat-5`), dark to light in the order the list is sorted.

Status colour is kept small. Payment and fulfilment badges are neutral chips with a coloured dot (`pos`, `warn-dot`, `accent`, `series-2`); only a payment that is still pending gets a filled amber chip (`warn-soft` with `on-warn-soft`), because it is the one that needs a person. Deltas are the only other filled chips (`pos-soft`, `neg-soft`).

Customers without a photograph get initials on one of four muted grounds (`avatar-1` to `avatar-4`), chosen by a hash of the name so a customer keeps their colour.

### Dark mode

Dark mode is designed, not inverted. The canvas goes almost black and cards one step up, so cards still sit on the page. The accent lightens so it keeps its contrast, and the product photographs stop multiplying into the tile and are dimmed slightly instead (`--photo-filter: brightness(0.86) contrast(1.04)`).

| Token | Light | Dark |
|---|---|---|
| `bg` | `#F5F4F2` | `#111110` |
| `surface` | `#FFFFFF` | `#1A1918` |
| `surface-2` | `#FAF9F8` | `#1E1D1B` |
| `surface-3` | `#F0EEEB` | `#282624` |
| `tile` | `#EEECE8` | `#2A2826` |
| `line` | `#E7E4E0` | `#2C2A27` |
| `line-strong` | `#D8D4CF` | `#3B3835` |
| `line-control` | `#948D86` | `#736D67` |
| `ink` | `#1C1A18` | `#F2F0ED` |
| `ink-2` | `#57524D` | `#BEB8B1` |
| `ink-3` | `#6F6963` | `#979089` |
| `accent` | `#1F6A83` | `#6DB6CE` |
| `on-accent` | `#FFFFFF` | `#0D1A1F` |
| `accent-soft` | `#E6F0F3` | `#16303A` |
| `accent-ink` | `#185A70` | `#92CDE0` |
| `series-2` | `#948D86` | `#736D67` |
| `pos` / `pos-soft` | `#17704A` / `#E7F4EC` | `#57C28F` / `#13281D` |
| `neg` / `neg-soft` | `#B3261E` / `#FBECEA` | `#F07A6E` / `#33191A` |
| `warn` / `warn-soft` | `#935A06` / `#FCF1DD` | `#E5AA52` / `#2E2414` |
| `cat-1` to `cat-5` | `#1F6A83` `#4A8CA4` `#7BAABD` `#A9C8D4` `#D2E3E9` | `#6DB6CE` `#4E97B0` `#3A7B92` `#2C5F71` `#234551` |
| `ink-button` / `on-ink-button` | `#1C1A18` / `#FFFFFF` | `#F2F0ED` / `#1A1918` |
| `bulk` | `#1C1A18` | `#2B2927` |

The theme follows `prefers-color-scheme` on a first visit. The switch in the top bar overrides it and is saved in `localStorage` under `counter-theme`; a script in the head applies it before first paint, so there is no flash.

### Measured contrast

Measured from the tokens (WCAG 2 ratio), and again on the rendered page with a Playwright script that reads computed colours against the real background behind each element.

| Text or mark | Ground | Light | Dark |
|---|---|---|---|
| `on-bg` | `bg` | 15.78 | 16.61 |
| `on-surface` | `surface` | 17.35 | 15.43 |
| `ink-2` | `surface` | 7.72 | 8.93 |
| `ink-2` | `surface-3` | 6.67 | 7.67 |
| `ink-3` | `bg` | 4.93 | 6.00 |
| `ink-3` | `surface` | 5.42 | 5.57 |
| `ink-3` | `surface-2` (table header) | 5.15 | 5.35 |
| `ink-3` | `surface-3` | 4.68 | 4.79 |
| `on-accent` | `accent` | 6.09 | 7.79 |
| `accent-ink` | `surface` | 7.68 | 10.06 |
| `on-accent-soft` | `accent-soft` | 6.63 | 7.93 |
| `on-ink-button` | `ink-button` | 17.35 | 15.43 |
| `on-pos-soft` | `pos-soft` | 5.37 | 7.06 |
| `on-neg-soft` | `neg-soft` | 5.69 | 5.96 |
| `on-warn-soft` | `warn-soft` | 5.06 | 7.40 |
| `warn` | `surface` | 5.67 | 8.53 |
| `accent` line | `surface` | 6.09 | 7.72 |
| `series-2` line | `surface` | 3.27 | 3.44 |
| `line-control` (checkbox edge) | `surface-2` | 3.11 | 3.30 |

Hairlines (`line`, `line-strong`) are below 3:1 by design: they separate, they do not identify. Text fields are identified by their placeholder, icon and the keycap, not by the border alone.

## Typography

Geist for everything, Geist Mono for order numbers and keycaps, both from Google Fonts. Geist is a tabular-friendly grotesque with a narrow, even rhythm that suits 13 and 14px work. The body is 14/20; secondary text is 13 and 12. There are no sizes between 14 and 20: hierarchy comes from weight (400, 500, 600) and the three inks.

Tabular figures (`font-variant-numeric: tabular-nums`) are on wherever digits stack in a column: table totals, product figures, category amounts, axis labels, nav counts. Headline figures (the KPI values, the chart total, the category total) stay proportional, because they stand alone. The chart total sets its cents in `ink-3` so the dollars read first.

## Layout

A two column shell: a 248px sidebar on the stone canvas, and the main column with a sticky 60px top bar. The canvas is capped at 1680px and padded by a 28px gutter; cards sit 16px apart.

The overview reads top to bottom in the order of the four questions:

1. Greeting and period line, with View store and Add product.
2. **KPI strip**: one card split into four cells by hairlines (revenue, orders, average order value, returning customers), each with a delta chip, a comparison line and a sparkline.
3. **Revenue** (two thirds) beside **Top products** (one third).
4. **Recent orders**, full width.
5. **Sales by category**, **Low stock** and **Activity** in three columns.

The KPI strip is deliberately one card, not four: four floating boxes is the most common dashboard pattern and the most generic one.

## Elevation and shape

Cards are flat: a white surface, a 1px `line` hairline, a 14px radius, no shadow. Shadows appear only on things that float above the page (menus, the search results, the chart tooltip, the bulk action bar, the drawer) through `--shadow-pop` and `--shadow-float`. Controls use 8px corners, chips 6px, deltas a full pill.

## Motion

Short and functional. Hover colours ease over 120 to 150ms. The tooltip fades and rises 4px in 120ms. The drawer slides in 240ms on a soft ease out. The bulk bar rises 8px in 180ms. With `prefers-reduced-motion: reduce`, every transition and animation is switched off and the jump to the orders table scrolls instantly.

## Imagery

Two kinds of photograph, nothing else: no illustrations, no 3D, no gradients standing in for pictures.

**Products.** Square, one object, centred, filling about 70 percent of the frame, on a plain neutral ground (pale grey to off white), lit softly from one side with a gentle floor shadow. Museum object photography is the right reference: the object is the subject, the ground disappears. The thumbnails sit on the `tile` colour and, in light mode, are multiplied into it (`mix-blend-mode: multiply`), so slightly different greys and whites settle into one ground. That only works if the ground is lighter than the object, so do not use photographs on dark or coloured grounds, and do not use lifestyle shots with tables and hands.

**Customers.** Head and shoulders, square, face centred, plain background, natural light, from stock libraries only (never photographs of private people found online). Four of the 22 customers show a photograph and the rest show initials, which is what a real store looks like. The owner in the sidebar and top bar is a fifth portrait.

The shot list, if you replace the set: tea bowl, shallow bowl, serving bowl, wooden bowl, tumbler, carafe, jug, napkins, skillet, all at 320px square, WebP quality about 80. To replace a photograph, keep the file name or change the `photo` field of the product in the `PRODUCTS` array in the script; alt text lives in the same array. Credits and licences are in `PHOTOS.md`; the photographs are not covered by the theme's MIT licence.

## Data

All figures come from data in the page, so they always agree:

- A seeded daily series (orders, revenue in cents, returning orders) from Dec 1, 2024 to Dec 2, 2026, with weekday and seasonal shape and the Black Friday weekend. Today is Thursday, December 3, 2026, 10:00; the last complete day is December 2.
- The orders table holds every order since Tuesday, December 1 (24 orders, #4127 to #4150). The series takes its last two days from those orders, so the chart, the KPIs and the table agree to the cent.
- KPI totals are sums of the chart series; the average order value is revenue over orders.
- Category amounts are split with the largest remainder method in whole dollars, so the rows add up to the total and the shares add up to 100.
- Product revenue is units times price. Days of cover in Low stock come from the same 30 day pace.
- Tab counts are counts of the orders, and the Orders badge in the sidebar is the Unfulfilled count.

## Components

- **Sidebar**: store switcher (a menu), grouped nav with icons, counts and a dot for attention, a plan note with a usage meter, and the signed in owner with an account menu. Collapses to a 68px icon rail; the choice is saved under `counter-sidebar`.
- **Top bar**: sidebar toggle, breadcrumb, global search with a `/` keycap (a combobox: arrow keys move, Enter filters the orders table to the result), period picker (a menu), notifications (a menu), theme switch, avatar.
- **KPI cell**: label, figure, delta chip, comparison line, sparkline.
- **Revenue chart**: inline SVG drawn from the data, monotone curves (no overshoot), a nice scale on the y axis, a hover and keyboard tooltip with the matching day of the previous period, the day's orders and the change. 7D, 30D and 12M redraw from data.
- **Product row**: rank, photograph, name, category and price, revenue and units.
- **Orders table**: avatar, order number, customer, date, items with stacked thumbnails, total, payment and fulfilment badges, a row menu (view, mark as shipped, print packing slip, refund). Sort by order, customer, date and total; filter by order number, customer or product; status tabs with counts; pagination; row selection with a floating bulk bar.
- **Category bar**: a stacked rounded bar and a sorted list with amounts and shares.
- **Low stock row**: photograph, stock against reorder point with a meter, days of cover, Reorder.
- **Activity feed**: icon, event, amount or detail, relative time.
- **Menu, toast, empty state** as shown in `components.html`.

## Responsive behaviour

- **1280 and up**: the layout above.
- **1024 to 1279**: KPI strip in two rows of two; Revenue and Top products stack, and the product list goes to two columns; the lower row becomes two columns with Activity full width.
- **Below 1024**: the sidebar becomes a drawer behind the menu button, with a scrim, a focus trap and Escape to close.
- **Orders card narrower than 940px** (a container query): the Date and Items columns go and the date moves under the order number, so the table fits without scrolling sideways.
- **Below 768**: 16px gutter, the period picker leaves the top bar (the 7D, 30D, 12M control stays on the chart), the head actions go full width.
- **Below 640**: each order becomes a stacked card (customer and total, order number and date, payment and fulfilment), and the tabs scroll with a fade.
- Checked at 360, 768, 1024 and 1440 in both modes, with no horizontal overflow.

## Accessibility

- One `h1`, landmarks (`nav`, `header`, `main`), a skip link, `lang`.
- Every interaction works from the keyboard: menus with arrow keys, Home and End; tabs with roving focus; the chart takes focus and steps through days with the arrow keys, read out through a live region; `/` or Ctrl+K focuses search; Escape closes whatever is open, in order (menu, search results, drawer, field, selection).
- Visible focus: a 2px accent outline with a 2px offset.
- Sort state in `aria-sort`, tab state in `aria-selected`, toggles in `aria-pressed` and `aria-expanded`.
- The sparklines are decorative; the chart has a text description with the totals.
- Reduced motion turns off all transitions and animations.

## Do and don't

- Do keep the accent for data and state. Don't paint buttons, headings or icons with it.
- Do let numbers come from data and reconcile. Don't type a figure into the markup that something else on the page could contradict.
- Do use photographs of the actual goods on a plain ground. Don't use lifestyle photography, illustrations or 3D renders.
- Do keep cards flat. Don't add shadows to anything that does not float.
- Do keep status colour small: a dot, or a filled chip only when a person must act.
- Don't add a second accent, gradients, glass or glow. Don't add sizes between 14 and 20px.
