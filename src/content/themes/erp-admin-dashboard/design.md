---
version: alpha
name: ERP Admin Dashboard
description: Keelson, the back office of Cobbold & Wray, a workshop hand tool distributor with three warehouses. A two level navigation (a charcoal module rail and a light page panel), a cross module overview of cash, receivables, payables, orders, stock and approvals, and dense 13px tables where every figure reconciles. One burnt orange accent, used sparingly.

colors:
  rail: "#1C1C1E"
  on-rail: "#A6A6AB"
  rail-hover: "#2A2A2D"
  rail-active: "#333336"
  on-rail-active: "#FFFFFF"
  rail-focus: "#F2A47A"
  tip: "#2A2A2D"
  on-tip: "#F4F4F5"
  panel: "#F7F7F8"
  on-panel: "#16181D"
  bg: "#EEF0F3"
  on-bg: "#16181D"
  surface: "#FFFFFF"
  on-surface: "#16181D"
  surface-2: "#F7F8FA"
  on-surface-2: "#16181D"
  hover: "#F4F5F7"
  selected: "#FDF4EE"
  line: "#E3E5E9"
  line-strong: "#CDD1D7"
  ink: "#16181D"
  ink-2: "#474C55"
  ink-3: "#636973"
  accent: "#C2410C"
  on-accent: "#FFFFFF"
  accent-hover: "#A5370A"
  accent-soft: "#FCEEE6"
  on-accent-soft: "#A3360A"
  accent-ink: "#A3360A"
  focus: "#C2410C"
  series-2: "#868D97"
  pos: "#1D6B42"
  pos-soft: "#E5F2EA"
  on-pos-soft: "#1D6B42"
  neg: "#B42318"
  neg-soft: "#FCEAE8"
  on-neg-soft: "#B42318"
  warn: "#8A5300"
  warn-soft: "#FBF0DA"
  on-warn-soft: "#8A5300"
  info: "#3B5676"
  info-soft: "#E8EEF5"
  on-info-soft: "#3B5676"
  neutral-soft: "#EEF0F3"
  on-neutral-soft: "#474C55"
  dot-open: "#8B929C"
  dot-picking: "#D08A1C"
  dot-shipped: "#4F7CAC"
  dot-delivered: "#2F8A57"
  age-0: "#A9B0BA"
  age-1: "#EDB08E"
  age-2: "#DE8155"
  age-3: "#C2410C"
  age-4: "#7C2D12"
  avatar-1: "#E7E2F3"
  on-avatar-1: "#4E3F78"
  avatar-2: "#E0EDE6"
  on-avatar-2: "#2F5A43"
  avatar-3: "#F3E6DA"
  on-avatar-3: "#74472A"
  avatar-4: "#E2E9F3"
  on-avatar-4: "#34507A"
  bulk: "#1C1C1E"
  on-bulk: "#F4F4F5"
  bulk-muted: "#B9B9BF"
  bulk-line: "#3A3A3E"

typography:
  page-title:
    fontFamily: "Source Sans 3, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.012em
  figure:
    fontFamily: "Source Sans 3, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.02em
  figure-chart:
    fontFamily: "Source Sans 3, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.02em
  panel-title:
    fontFamily: "Source Sans 3, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: -0.01em
  card-title:
    fontFamily: "Source Sans 3, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0
  body:
    fontFamily: "Source Sans 3, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0
  table:
    fontFamily: "Source Sans 3, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0
  label:
    fontFamily: "Source Sans 3, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0
  caption:
    fontFamily: "Source Sans 3, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0
  overline:
    fontFamily: "Source Sans 3, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.06em
  document-number:
    fontFamily: "JetBrains Mono, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: -0.01em
  keycap:
    fontFamily: "JetBrains Mono, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0
  axis:
    fontFamily: "Source Sans 3, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 14px
    letterSpacing: 0

rounded:
  sm: 4px
  md: 6px
  lg: 8px
  dialog: 10px
  pill: 9px

spacing:
  gutter: 24px
  gap: 16px
  card-pad: 16px
  cell-pad: 12px
  mobile-gutter: 12px
  mobile-gap: 12px

layout:
  rail-w: 56px
  panel-w: 236px
  topbar-h: 52px
  canvas-max: 1520px
  table-row: 40px
  table-head: 34px
  drawer-w: 560px
  nav-drawer-below: 1024px
  kpi-two-columns-below: 1280px

components:
  rail-button:
    backgroundColor: "{colors.rail}"
    textColor: "{colors.on-rail}"
    rounded: 7px
    size: 40px
  rail-button-current:
    backgroundColor: "{colors.rail-active}"
    textColor: "{colors.on-rail-active}"
    indicator: "{colors.accent}"
  panel-link-current:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.line}"
    rounded: 5px
    height: 30px
  count-badge-attention:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.on-accent-soft}"
    rounded: "{rounded.pill}"
    height: 18px
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    height: 32px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.line-strong}"
    rounded: "{rounded.md}"
    height: 32px
  card:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.line}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card-pad}"
  table-row:
    backgroundColor: "{colors.surface}"
    hoverBackground: "{colors.hover}"
    selectedBackground: "{colors.selected}"
    dividerColor: "{colors.line}"
    rowHeight: 40px
  status-dot:
    textColor: "{colors.ink-2}"
    dot: "{colors.dot-open} {colors.dot-picking} {colors.dot-shipped} {colors.dot-delivered}"
  payment-chip:
    rounded: "{rounded.sm}"
    height: 20px
  bulk-bar:
    backgroundColor: "{colors.bulk}"
    textColor: "{colors.on-bulk}"
    rounded: "{rounded.lg}"
  drawer:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.line}"
    width: 560px
  focus-ring:
    color: "{colors.focus}"
    width: 2px
    offset: 2px
---

# design.md: Keelson, ERP admin

This file explains the ERP admin dashboard theme: what it is for, why its values are what they are, and how to change it without losing what makes it work. `index.html` is the whole application in one file; `components.html` shows every part on its own; `PHOTOS.md` lists every photograph with its licence.

## Intent

Keelson is an invented ERP. The company using it, Cobbold & Wray, is an invented distributor of workshop hand tools (hammers, pliers, tape measures, fixings) selling to builders, joiners and tool hire firms from three warehouses in Leeds, Bristol and Glasgow. The signed in user is Abena Boateng, the finance controller.

It should feel like a tool an accountant keeps open all day. That sets three priorities over decoration:

1. **Find your way across modules without thinking.** Finance, Sales, Purchasing, Inventory, Manufacturing, Reports and Settings each hold many pages, so navigation is two levels: a narrow charcoal rail picks the module, a light panel lists that module's pages in groups.
2. **See what needs you.** Counts in the panel (overdue invoices, orders to fulfil, low stock, approvals) are real numbers from the data, and the approvals queue reaches across modules.
3. **Trust the numbers.** Every figure on the overview can be traced to a row somewhere else, and they agree to the penny.

## Navigation

- **Rail (56px, `rail`).** The brand mark, then Home, Finance, Sales, Purchasing, Inventory, Manufacturing, a divider, Reports, and Settings at the foot. Icons only, with a tooltip on hover and keyboard focus. The current module gets a lighter square and a 3px accent bar on its left edge. Only Home carries a numeric badge, the number of approvals waiting, because it is the one count that asks the signed in person to act.
- **Panel (236px, `panel`).** The entity switcher at the top (four entities, a menu with radio items), the module name, its pages in labelled groups, and the signed in user with an account menu at the foot. The current page is a white chip with a hairline. Counts appear only where they mean something: overdue invoices, credit notes and expense claims waiting, orders to fulfil, purchase orders waiting, items under reorder point, write-offs waiting.
- **Collapse.** The panel button in the top bar, or the `[` key, hides the panel so only the rail remains. The user's avatar then moves to the rail foot. Nothing is stored: a reload brings the panel back.
- **Below 1024px** the rail and panel together become a drawer behind the menu button, over a scrim. Focus moves into the drawer, Tab is trapped inside it, Escape closes it and focus returns to the menu button. In the drawer a rail tap only changes which module's pages are listed, so you can browse before you choose.
- **No dead links.** Five pages are built out: Overview, Approvals, Sales orders, Items and Invoices. Every other page in the panel opens a designed empty state that names the page, says in one sentence what it would hold, and offers a way back and a search. Where the empty page has work waiting elsewhere (purchase orders, expense claims, credit notes, write-offs), it says so and links to the filtered approvals queue.
- **Command palette** on Ctrl K or Cmd K, and on `/`: pages, orders by number or customer, items by SKU or name, and actions (theme, panel, shortcuts). Arrow keys move, Enter opens, Escape closes. `?` lists the shortcuts.

## Colour

A cool grey system with one warm accent.

- The rail is charcoal (`#1C1C1E`), not navy: a neutral dark that does not compete with the accent.
- The panel is a pale grey (`#F7F7F8`), the canvas a cooler light grey (`#EEF0F3`), cards white with a hairline.
- Three inks set hierarchy (`ink`, `ink-2`, `ink-3`).
- The accent is **burnt orange** (`#C2410C`). It is spent on very few things: the primary button, the current rail indicator, the selected tab underline, the focus ring, the current period bars in the chart, the attention counts, and links (in the darker `accent-ink`). It never colours headings, icons or card chrome.
- Status colours are separate from the accent and kept quiet. Fulfilment is a small coloured dot beside grey text (open grey, picking amber, shipped slate blue, delivered green). Payment uses a filled chip only where it matters: paid green, part paid amber, overdue red; due is neutral and not invoiced is plain text.
- The ageing ramp (`age-0` to `age-4`) runs from grey for current through peach to the accent and a deep rust for over 90 days, so the eye goes to the old debt.
- Approval types have their own quiet chips: purchase orders slate (`info`), expenses amber (`warn`), credit notes accent soft, write-offs neutral.

### Dark mode

Designed, not inverted. The theme follows `prefers-color-scheme` and the top bar toggle overrides it for the visit only (nothing is stored). The rail goes almost black, cards sit one step above the canvas, the accent lightens for text and chart marks, and the primary button keeps the light mode orange so white text on it stays above 4.5:1.

| Token | Light | Dark |
|---|---|---|
| `rail` | `#1C1C1E` | `#0B0B0D` |
| `panel` | `#F7F7F8` | `#131417` |
| `bg` | `#EEF0F3` | `#0E0F12` |
| `surface` | `#FFFFFF` | `#17181C` |
| `surface-2` | `#F7F8FA` | `#1C1D22` |
| `hover` | `#F4F5F7` | `#1F2026` |
| `selected` | `#FDF4EE` | `#2A1E18` |
| `line` / `line-strong` | `#E3E5E9` / `#CDD1D7` | `#2A2C32` / `#3B3E46` |
| `ink` / `ink-2` / `ink-3` | `#16181D` / `#474C55` / `#636973` | `#ECEDEF` / `#B9BDC4` / `#959AA3` |
| `accent` | `#C2410C` | `#EB6F35` (indicators, focus, links); chart bars `#D7632F` so thirty bars side by side do not glare; buttons stay `#C2410C` |
| `accent-soft` / `accent-ink` | `#FCEEE6` / `#A3360A` | `#35211A` / `#F6A27A` |
| `series-2` | `#868D97` | `#6B717C` |
| `pos` / `pos-soft` | `#1D6B42` / `#E5F2EA` | `#5CC490` / `#14281D` |
| `neg` / `neg-soft` | `#B42318` / `#FCEAE8` | `#F2877C` / `#35191A` |
| `warn` / `warn-soft` | `#8A5300` / `#FBF0DA` | `#E4AE55` / `#2F2616` |
| `info` / `info-soft` | `#3B5676` / `#E8EEF5` | `#97B5D6` / `#1A2331` |
| `bulk` / `on-bulk` | `#1C1C1E` / `#F4F4F5` | `#F2F2F3` / `#17181C` |

### Measured contrast

WCAG 2 ratios measured from the tokens with `misc/screenshots/themes/erp-admin-dashboard/contrast.mjs`.

| Text | Ground | Light | Dark |
|---|---|---|---|
| `ink` | `surface` | 17.76 | 15.14 |
| `ink-2` | `surface` | 8.63 | 9.41 |
| `ink-3` | `surface` | 5.53 | 6.28 |
| `ink-3` | `bg` | 4.84 | 6.78 |
| `ink-3` | `panel` | 5.16 | 6.52 |
| `ink-3` | `surface-2` (table head) | 5.20 | 5.95 |
| `ink-3` | `neutral-soft` | 4.84 | 5.35 |
| `accent-ink` | `surface` | 6.80 | 8.76 |
| `on-accent-soft` | `accent-soft` | 5.99 | 7.49 |
| white | `#C2410C` (primary button, rail badge) | 5.18 | 5.18 |
| `on-pos-soft` | `pos-soft` | 5.63 | 7.22 |
| `on-neg-soft` | `neg-soft` | 5.66 | 6.54 |
| `on-warn-soft` | `warn-soft` | 5.60 | 7.44 |
| `on-info-soft` | `info-soft` | 6.47 | 7.45 |
| `on-rail` | `rail` | 7.02 | 7.21 |
| `on-tip` | `tip` | 13.02 | 11.93 |
| `bulk-muted` | `bulk` | 8.71 | 6.54 |
| `on-avatar-1` to `4` | `avatar-1` to `4` | 6.40 to 7.19 | 8.40 to 8.78 |

The worst text pair is 4.84:1. Hairlines are below 3:1 on purpose; fields are identified by their placeholder, icon and label as well. The previous period line (`series-2`) is dashed and above 3:1 on white.

## Typography

**Source Sans 3** (400, 500, 600) for everything. Its figures are tabular by default and `tabular-nums` is set on the page as well, so every column of money lines up. (Libre Franklin was tried first; as Google Fonts serves it, `tabular-nums` has no effect and a 1 is a third narrower than a 0, which breaks money columns.) **JetBrains Mono** (400, 500) only for document numbers and SKUs (SO-24641, INV-30775, CW-PLR-WP250) and keycaps, where fixed width makes numbers easy to compare down a column. Both come from one Google Fonts request.

Sizes are few: 20 for the page title, 24 for KPI figures (pence in `ink-3`), 22 for the chart total, 15 for the panel's module name, 14 for card titles and body, **13 for tables**, 12 for captions, 11 uppercase for group labels and axes.

## Layout

The shell is rail, panel, then the main column with a sticky white 52px top bar (menu button on small screens, panel toggle, breadcrumb, search with its keycap, notifications, theme). The canvas is capped at 1520px with a 24px gutter.

The overview reads top to bottom:

1. Page head with Export and Review approvals (with the count).
2. **KPI strip**, one card split into four cells: cash position (with the next 7 days in and out and an account split bar), receivables (overdue amount and an ageing bar), payables (overdue amount and an ageing bar), orders over the last 30 days (delta, previous period, a 30 bar sparkline).
3. **Orders booked** (two thirds): daily bars for this period in the accent and the previous period as a dashed grey line, with a 7D, 30D, 90D control. Beside it, **Stock alerts** with item photographs.
4. **Waiting for your approval** (seven twelfths) with Approve and Reject on every row, beside **Receivables and payables** ageing bars and a bucket table.
5. **Bank accounts** with a seven day cash projection, **Top customers**, **Recent activity**.

## Elevation and shape

Cards are flat: white, a 1px hairline, an 8px radius, no shadow. Controls use 6px, chips 4px. Shadows appear only on things that float: menus, the palette, the chart tooltip, toasts, the bulk bar and the drawers.

## Motion

Short and functional. Hovers ease over 150ms. Tooltips fade in 120ms. Drawers slide in 240ms on a soft ease out. Toasts rise 8px. `prefers-reduced-motion: reduce` turns all of it off.

## Imagery

Two kinds of photograph and nothing else.

**Products.** One hand tool per square, centred, on plain white, from public domain studio photography. Long tools are rotated to a diagonal so they fill a 32px thumbnail. Ten items, all from one trade. No maker's name or logo may be legible. The tile stays white in dark mode, like a product image in a real catalogue.

**People.** Four staff have a stock portrait (the signed in finance controller, the purchasing manager, the managing director and one account manager); three others use initials on one of four muted grounds. Portraits come only from stock libraries.

To replace the set: 320px squares, WebP quality about 80, the same file names or the `photo` field in the `ITEMS` and `PEOPLE` arrays. Text never sits on a photograph.

## Data

All figures come from data in the page, generated once from a fixed seed (mulberry32, seed 20261203), with money held in whole pence:

- Today is Thursday 3 December 2026, 10:24. Orders are placed on weekdays over 180 days, 2 to 5 a day, each with 1 to 3 lines in trade pack sizes. Amounts are net; VAT at 20% appears in the order drawer.
- Fulfilment follows age: today's orders are open, older ones picking, shipped, then delivered. An invoice is raised when an order ships, on 30 day terms. Customers each have a lateness rate, and old debt is less likely to still be open, so the ageing looks like a real ledger.
- **Reconciliation, checked when the page was built:** the ageing buckets sum to the receivables total, which equals the Outstanding balance on the Invoices page; the order rows sum to the table footer, which equals the Home 30 day figure and the chart total; the tab counts add up to All; on hand minus reserved equals available on every stock row (reserved is the sum of open and picking order lines for that item and warehouse); the bank accounts sum to the cash position; every nav count equals the tab or toggle it points to.
- **Actions keep it true.** Approve or Reject moves the rail badge, panel counts, button count and queue together, adds an activity line and offers Undo. Marking an order shipped raises an invoice dated today, so receivables, the Not yet due bucket and the activity feed move with it, and stock on hand drops while available stays the same.

## Components

- **Rail button, panel link, count badge, entity switcher, account menu.**
- **KPI cell** with figure, detail line and a small bar or sparkline.
- **Orders chart**: inline SVG drawn at the measured width and redrawn on resize, a nice y scale, pointer and keyboard tooltip (arrow keys, Home, End) read out through a live region.
- **Approval row** (type chip, title, number, requester, amount, age, Reject, Approve) and the **approval detail** (facts, the policy that sent it, lines, an optional note, decision).
- **Dense table**: status tabs with counts, search, filters as selects (an active filter gets an accent border), sortable headers with `aria-sort`, row checkboxes with a select all that goes indeterminate, a footer total, Show more after 100 rows, a no results state with Clear filters.
- **Bulk bar**: Mark as shipped, Print pick lists, Export, Clear. On phones the labels collapse to icons.
- **Drawers**: the order (facts, lines with totals and VAT, a status timeline, actions that change state) and the item (stock by warehouse, recent movements, reorder).
- **Menus, palette, dialog, toasts** with Undo where an action can be reversed, and the **not part of this demo** empty state.

## Responsive behaviour

- **1280 and up**: as described above.
- **1024 to 1279**: the KPI strip goes to two rows of two; the chart runs full width, then stock alerts beside the ageing card, the approvals queue full width, bank and customers side by side, activity full width.
- **Below 1024**: the navigation becomes a drawer; the approvals page stacks the list above the detail.
- **Below 760**: 12px gutter, the search collapses to an icon, approval rows stack into two lines, every card runs full width.
- **Tables never scroll the page.** At any width a wide table scrolls sideways inside its own card. Checked at 360, 768, 1024 and 1440 on every built page with no horizontal overflow.

## Accessibility

- `lang`, one `h1` that changes with the page, `nav`, `header`, `main` landmarks, a skip link, and the document title follows the page.
- Everything works from the keyboard. Menus take arrow keys and close on Escape or Tab; drawers, the palette and dialogs trap focus and give it back to what opened them.
- A 2px accent focus ring with a 2px offset (a lighter orange on the charcoal rail).
- Counts in the panel are part of each link's accessible name ("Invoices, 29 overdue"); tabs use `aria-selected`, toggles `aria-pressed` and `role="switch"`, sorting `aria-sort`.
- The chart has a text description with the totals and is readable day by day with the keyboard.

## Do and don't

- Do keep the accent rare: primary action, current state, focus, this period's data. Don't paint icons, headings or whole cards with it.
- Do let every number come from data that something else on the page can confirm. Don't type a figure into the markup.
- Do show a count only when it asks for action or tells a state. Don't badge every page.
- Do keep status colour small: a dot, or a chip when money is late or partly paid.
- Do use plain studio photographs of the goods on white. Don't use lifestyle photography, illustrations or 3D renders.
- Don't add a second accent, gradients, glass or glow, and don't store user choices: this theme's state lasts for the visit.
