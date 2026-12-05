---
version: alpha
name: Banking Dashboard
description: The business banking home of Tolvan, an invented bank, as seen by the director of a nine person design studio. A dark navy sidebar beside a light, quiet workspace, Red Hat Text with tabular figures, one emerald accent for money coming in and for state, CSS card faces with the bank's own wordmark, and a ledger where every balance reconciles.

colors:
  bg: "#F2F4F7"
  on-bg: "#0F1A2A"
  surface: "#FFFFFF"
  on-surface: "#0F1A2A"
  surface-2: "#F8F9FB"
  on-surface-2: "#0F1A2A"
  surface-3: "#EDF0F4"
  on-surface-3: "#0F1A2A"
  line: "#E2E6EC"
  line-strong: "#D0D6DF"
  line-control: "#8A94A3"
  ink: "#0F1A2A"
  ink-2: "#475467"
  ink-3: "#5D6979"
  accent: "#0A7A53"
  on-accent: "#FFFFFF"
  accent-hover: "#086646"
  accent-soft: "#E3F3EB"
  on-accent-soft: "#075C3E"
  pos: "#077249"
  bar-in: "#14A06E"
  bar-out: "#2D3B52"
  bar-prev: "#C9D0DA"
  rank-bar: "#2D3B52"
  rank-track: "#EDF0F4"
  warn: "#8F5300"
  warn-soft: "#FCF0DB"
  on-warn-soft: "#7A4600"
  warn-dot: "#D08A1C"
  info-dot: "#4B79C8"
  sidebar: "#0E1B2E"
  sidebar-ink: "#EEF2F8"
  sidebar-ink-2: "#A3B0C2"
  sidebar-ink-3: "#8593A8"
  sidebar-hover: "#16263C"
  sidebar-current: "#1B2D46"
  sidebar-line: "#213149"
  sidebar-accent: "#3DD39A"
  sidebar-focus: "#7FE3BC"
  card-navy: "#13253D"
  card-navy-2: "#1E3858"
  card-ink: "#0B1220"
  card-ink-2: "#1F2A3A"
  on-card-dark: "#F2F5F9"
  on-card-dark-2: "#B8C4D4"
  card-light: "#E4EAF1"
  card-light-2: "#F4F7FA"
  on-card-light: "#13253D"
  on-card-light-2: "#4A5A70"
  chip-metal: "#C9B98F"

typography:
  brand:
    fontFamily: "Red Hat Text, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 17px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: -0.02em
  page-title:
    fontFamily: "Red Hat Text, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 17px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: -0.015em
  balance:
    fontFamily: "Red Hat Text, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.01em
    fontFeature: tabular-nums
  figure-lg:
    fontFamily: "Red Hat Text, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.01em
    fontFeature: tabular-nums
  figure:
    fontFamily: "Red Hat Text, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: 0
    fontFeature: tabular-nums
  card-title:
    fontFamily: "Red Hat Text, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 15px
    fontWeight: 700
    lineHeight: 22px
    letterSpacing: -0.01em
  body:
    fontFamily: "Red Hat Text, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0
  body-sm:
    fontFamily: "Red Hat Text, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0
  caption:
    fontFamily: "Red Hat Text, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0
  table-head:
    fontFamily: "Red Hat Text, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0
  card-pan:
    fontFamily: "Red Hat Text, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 18px
    letterSpacing: 0.08em
    fontFeature: tabular-nums
  card-type:
    fontFamily: "Red Hat Text, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 11px
    fontWeight: 700
    lineHeight: 14px
    letterSpacing: 0.06em
    textTransform: uppercase
  keycap:
    fontFamily: "Red Hat Text, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 11px
    letterSpacing: 0
  axis:
    fontFamily: "Red Hat Text, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0
    fontFeature: tabular-nums

rounded:
  xs: 4px
  sm: 6px
  md: 8px
  lg: 10px
  card: 12px
  visual: 12px
  dialog: 14px
  pill: 999px

spacing:
  gutter: 32px
  gap: 20px
  card-pad: 20px
  cell-pad: 12px
  tablet-gutter: 24px
  mobile-gutter: 16px
  mobile-gap: 16px
  mobile-card-pad: 16px

layout:
  sidebar-w: 256px
  sidebar-w-compact: 236px
  topbar-h: 64px
  canvas-max: 1600px
  drawer-w: 460px
  dialog-w: 520px
  palette-w: 600px
  sidebar-drawer-below: 1024px
  stacked-rows-below: 600px
  card-aspect: 1.586

components:
  button-primary:
    backgroundColor: "{colors.accent}"
    hoverBackground: "{colors.accent-hover}"
    textColor: "{colors.on-accent}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    height: 38px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.line-strong}"
    rounded: "{rounded.md}"
    height: 38px
  card:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.line}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-pad}"
  nav-item-current:
    backgroundColor: "{colors.sidebar-current}"
    textColor: "{colors.sidebar-ink}"
    indicatorColor: "{colors.sidebar-accent}"
    rounded: "{rounded.md}"
    height: 36px
  card-visual:
    backgroundColor: "{colors.card-navy}"
    gradientTo: "{colors.card-navy-2}"
    textColor: "{colors.on-card-dark}"
    rounded: "{rounded.visual}"
    aspectRatio: 1.586
  card-visual-virtual:
    backgroundColor: "{colors.card-light}"
    gradientTo: "{colors.card-light-2}"
    textColor: "{colors.on-card-light}"
    rounded: "{rounded.visual}"
  segmented-on:
    backgroundColor: "{colors.surface}"
    trackColor: "{colors.surface-3}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    height: 30px
  input:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.line-control}"
    textColor: "{colors.ink}"
    placeholderColor: "{colors.ink-3}"
    rounded: "{rounded.md}"
    height: 40px
  chip-toggle-on:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    height: 32px
  receipt-missing:
    backgroundColor: "{colors.warn-soft}"
    textColor: "{colors.on-warn-soft}"
    rounded: "{rounded.sm}"
  monogram-in:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.on-accent-soft}"
    rounded: "{rounded.md}"
    size: 32px
  table-row:
    backgroundColor: "{colors.surface}"
    hoverBackground: "{colors.surface-2}"
    dividerColor: "{colors.line}"
    cellPadding: 10px 12px
  drawer:
    backgroundColor: "{colors.surface}"
    width: 460px
  toast:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    iconColor: "{colors.sidebar-accent}"
    rounded: "{rounded.lg}"
  focus-ring:
    color: "{colors.accent}"
    sidebarColor: "{colors.sidebar-focus}"
    width: 2px
    offset: 2px
---

# design.md: Tolvan Business, banking home

This file explains the banking dashboard theme: what it is for, why its values are what they are, and how to change it without losing what makes it work. `index.html` is the whole app in one file (inline CSS, vanilla JS, one Google Fonts link); `components.html` shows every component on one sheet with the same stylesheet and class names. The front matter above is normative and equals the CSS custom properties in `index.html` in light mode; the dark values are in the colour section.

## Intent

Tolvan is an invented business bank. Kantlijn Studio B.V. is an invented nine person design studio that banks with it, and the page is what its director, Maartje, opens on a Thursday morning. The questions come in this order:

1. How much can we spend right now, and what is still pending?
2. Is more coming in than going out, week by week?
3. Where is the money sitting: current account, tax pot, buffer?
4. Who is spending on the company cards, and against what limit?
5. What leaves the account in the next 30 days, and is it covered?
6. Which payments still need a receipt?

The direction is **trustworthy, exact and calm**. It belongs to the same family as the business banking dashboards people buy as templates (HeroUI's bank example, Tailwind Plus Catalyst, Cruip Mosaic) and to the fintech apps small companies actually use, but it does not copy any of them. What sets it apart: a dark navy sidebar that carries the brand while the workspace stays light, one emerald accent that means "money in, or where you are", negative amounts set in plain ink instead of red, card faces drawn in CSS, and a ledger behind everything so the balance, the chart, the table, the pots and the card meters always agree.

## Colour

A cool slate neutral carries the workspace. The canvas (`bg`) is a pale blue grey, cards (`surface`) are white, and three inks (`ink`, `ink-2`, `ink-3`) set hierarchy. The sidebar is the only large dark area (`sidebar`, a deep navy) with its own ink ramp, so the brand is present without colouring the data.

The one accent is **emerald** (`accent`, `#0A7A53` light, `#2FBF86` dark). It is used for the primary action (New transfer), the focus ring, the selected account card, money coming in (`pos` for text, `bar-in` for bars), and the current nav marker in the sidebar (`sidebar-accent`). It is never used for decoration.

**Negative amounts are ink, not red.** In a business account most rows are payments out; painting them red turns an ordinary ledger into a warning. Outgoing amounts are set in `ink` with a minus sign, incoming amounts in `pos` with a plus sign, and the "money out" bars are a dark slate (`bar-out`). There is no red token in the theme at all. The only warm colour is amber (`warn`, `warn-soft`, `warn-dot`) for the two things a person must act on: a missing receipt and a pending payment.

The comparison period in the chart is a pale grey (`bar-prev`) drawn behind the current bars; it is context, not data to compare at 3:1, and the tooltip carries its exact value.

**Card faces** have their own small palette: navy (`card-navy` to `card-navy-2`) for team debit cards, near black ink (`card-ink`) for the director's card, and a pale slate (`card-light`) for virtual cards, each with a matching `on-card-*` ink. `chip-metal` is the flat gold of the drawn chip. The studio's monogram tile in the sidebar uses two fixed warm values (`#E9E4D8` on `#2A2418`) in both modes, because it stands for the customer's own brand, not the bank's.

### Dark mode

Dark mode is designed, not inverted. The canvas goes to a blue black and cards sit one step up; the sidebar goes darker still so it stays a separate plane. The accent lightens and its text flips to a dark green ink (`on-accent`) to keep contrast. Money out bars and the category bars lighten to a mid slate. Card faces keep their navy and ink (they are objects, not surfaces) and gain a faint inner hairline so they do not sink into the dark canvas; virtual cards move to a dark slate. Portraits are dimmed slightly (`--photo-filter: brightness(0.92)`).

| Token | Light | Dark |
|---|---|---|
| `bg` | `#F2F4F7` | `#0A0F17` |
| `surface` | `#FFFFFF` | `#111823` |
| `surface-2` | `#F8F9FB` | `#151D29` |
| `surface-3` | `#EDF0F4` | `#1B2532` |
| `line` | `#E2E6EC` | `#222C3A` |
| `line-strong` | `#D0D6DF` | `#2F3B4D` |
| `line-control` | `#8A94A3` | `#6C788A` |
| `ink` | `#0F1A2A` | `#E9EEF5` |
| `ink-2` | `#475467` | `#AEB8C6` |
| `ink-3` | `#5D6979` | `#8F9BAC` |
| `accent` | `#0A7A53` | `#2FBF86` |
| `on-accent` | `#FFFFFF` | `#04170F` |
| `accent-hover` | `#086646` | `#4DD09B` |
| `accent-soft` | `#E3F3EB` | `#12291F` |
| `on-accent-soft` | `#075C3E` | `#6EDDB0` |
| `pos` | `#077249` | `#4CCB95` |
| `bar-in` | `#14A06E` | `#2FBF86` |
| `bar-out` | `#2D3B52` | `#8796AD` |
| `bar-prev` | `#C9D0DA` | `#344154` |
| `rank-bar` | `#2D3B52` | `#8796AD` |
| `rank-track` | `#EDF0F4` | `#1B2532` |
| `warn` | `#8F5300` | `#E6AE5C` |
| `warn-soft` | `#FCF0DB` | `#2B2215` |
| `on-warn-soft` | `#7A4600` | `#EDBB72` |
| `warn-dot` | `#D08A1C` | `#E0A04A` |
| `info-dot` | `#4B79C8` | `#7FA6E8` |
| `sidebar` | `#0E1B2E` | `#070C14` |
| `sidebar-hover` | `#16263C` | `#101827` |
| `sidebar-current` | `#1B2D46` | `#152034` |
| `sidebar-line` | `#213149` | `#18212F` |
| `card-light` | `#E4EAF1` | `#2A3546` |
| `card-light-2` | `#F4F7FA` | `#354357` |
| `on-card-light` | `#13253D` | `#EEF2F8` |
| `on-card-light-2` | `#4A5A70` | `#B6C2D2` |

Tokens not in the table (`sidebar-ink`, `sidebar-ink-2`, `sidebar-ink-3`, `sidebar-accent`, `sidebar-focus`, the navy and ink card colours, `on-card-dark`, `on-card-dark-2`, `chip-metal`) are the same in both modes.

The theme follows `prefers-color-scheme` on a first visit. The Light, Dark and Auto control at the foot of the sidebar overrides it and is saved in `localStorage` under `tolvan-theme`; a script in the head applies it before first paint, so there is no flash.

### Measured contrast

From the tokens (WCAG 2 ratio):

| Text or mark | Ground | Light | Dark |
|---|---|---|---|
| `ink` | `bg` | 15.86 | 16.47 |
| `ink` | `surface` | 17.48 | 15.28 |
| `ink-2` | `surface` | 7.69 | 8.88 |
| `ink-2` | `surface-3` | 6.72 | 7.71 |
| `ink-3` | `bg` | 5.07 | 6.81 |
| `ink-3` | `surface` | 5.58 | 6.32 |
| `ink-3` | `surface-2` (table header) | 5.30 | 6.01 |
| `ink-3` | `surface-3` | 4.88 | 5.49 |
| `on-accent` | `accent` | 5.35 | 7.86 |
| `on-accent-soft` | `accent-soft` | 7.01 | 9.27 |
| `pos` | `surface` | 5.98 | 8.72 |
| `warn` | `surface` | 6.17 | 8.97 |
| `on-warn-soft` | `warn-soft` | 6.89 | 8.90 |
| `sidebar-ink-2` | `sidebar` | 7.86 | 8.91 |
| `sidebar-ink-3` | `sidebar` | 5.54 | 6.29 |
| `sidebar-ink-2` | `sidebar-current` | 6.32 | 7.41 |
| `on-card-dark` | `card-navy-2` (lightest stop) | 10.90 | 10.90 |
| `on-card-dark-2` | `card-navy-2` (lightest stop) | 6.75 | 6.75 |
| `on-card-light-2` | `card-light` / `card-light-2` (worst stop) | 5.80 | 5.56 |
| `bar-in` (graphic) | `surface` | 3.34 | 7.57 |
| `bar-out` (graphic) | `surface` | 11.30 | 5.94 |
| `line-control` (input edge) | `surface` | 3.07 | 3.98 |
| `accent` (focus ring) | `bg` | 4.86 | 8.15 |

The same pairs, and 61 rendered ones in each mode, were measured again on the page with a Playwright script that reads the computed colour of each element against the real background behind it, taking the worst stop of any gradient. Nothing falls below 4.5:1 for text or 3:1 for graphics and control edges. Hairlines (`line`, `line-strong`) and `bar-prev` are below 3:1 by design: they separate and give context; they do not carry information on their own.

## Typography

Red Hat Text for everything, weights 400 to 700, from Google Fonts. It is a humanist leaning grotesque drawn for small sizes, with open apertures, a compact width and true tabular figures: with `font-variant-numeric: tabular-nums` every digit takes the same advance (measured: ten 1s and ten 0s set to the same width), so amounts line up in columns without looking like a terminal. Its narrow figures leave room for long euro amounts in tight table cells and card meters. Tabular figures are on wherever money appears: the balance, chart totals, table amounts, card meters, IBANs, pots, axis labels and nav counts.

The body is 14/20 at weight 500, a touch heavier than regular so 13 and 12px text holds up on the white and navy grounds. Secondary text is 13 and 12 at 600. Hierarchy comes from weight and the three inks; the only large sizes are figures: the available balance at 40 (32 on phones), the drawer amount at 32, and the cash flow totals at 22. The balance sets its cents smaller and in `ink-3`, so euros read first.

## Layout

A two column shell: a 256px navy sidebar, and a main column with a sticky 64px top bar that blurs the canvas behind it. The canvas is capped at 1600px with a 32px gutter; cards sit 20px apart.

The home view follows the six questions:

1. **Balance header**: account switcher (All accounts, Current, Tax pot, Buffer pot), available balance, a line with booked balance and pending, the 4, 12 and 26 week period control, Account details and New transfer.
2. **Cash flow** (two thirds): money in, money out and net for the period, with the change against the previous period, and weekly bars with an optional comparison. Beside it, **Accounts and pots** (one third): three cards that also act as the account filter.
3. **Company cards** (two thirds): the three most active cards as CSS card faces, each with holder, a spend against limit meter and a freeze switch, then a strip for the rest with an avatar stack. Beside it, **Upcoming payments** (one third): the next scheduled payments and a cover line that compares them with the current account.
4. **Transactions**, full width: search, account, category and date filters, a Receipt missing toggle with a count, Export CSV, a paged table and a detail drawer.
5. **Spend by category** and **Money in by client**, side by side: ranked categories and clients for the same period, top six plus Other, and the VAT set aside from client payments.

There are four views, each with its own URL hash: Home (`#home`, the sections above), Transactions (`#transactions`, the same table on a page of its own), Payments (`#payments`, scheduled payments and saved payees) and Cards (`#cards`, all eight cards with limits and freeze). Every link in the page goes somewhere real.

## Elevation and shape

Cards are flat: white, a 1px `line` hairline, 12px corners, no shadow. Shadows appear only on things that float (menus, the tooltip, the drawer, dialogs, toasts) through `--shadow-pop` and `--shadow-float`, and on the card faces, which are drawn objects and get a short contact shadow (`--shadow-card-visual`). Controls use 8px corners, chips 6px, toggles and the Receipt missing filter a full pill. Card faces use the real ID-1 card ratio (1.586) and 12px corners.

## Motion

Short and functional. Hover colours ease over 100 to 150ms. The chart tooltip fades and rises 4px in 120ms. The drawer and the mobile sidebar slide in 240ms on a soft ease out; dialogs fade and rise 8px in 180ms; the scrim fades in 200ms. With `prefers-reduced-motion: reduce`, every transition and animation is off and paging the table scrolls instantly.

## Imagery

Portraits only, and only as small avatars (24 to 40px) of the studio's people: the signed in director, cardholders, who approved a payment and who uploaded a receipt. Neutral and friendly, head and shoulders, face centred and filling most of the circle, a plain or softly blurred background, natural light, adults only, from CC0 stock libraries. Each portrait should be one no other theme in the catalog uses, so a face stands for one person; check the photo id against every `PHOTOS.md` before adding it. The copy never puts a person next to money trouble: no overdrafts, no declined payments with a face, no "struggling" language.

There are no photographs of cards, logos, money, coins or terminals. The card faces are CSS: a gradient, a drawn chip, the Tolvan mark and wordmark, the last four digits and the word Debit or Virtual where a network logo would be. No real card network marks appear anywhere.

Shot list if you replace the set: eight portraits (director, creative director, strategy partner, client director, studio manager, senior designer, designer, motion designer), square, at least 128px, WebP quality about 80. Keep the file names or change the `photo` field in the `PEOPLE` object in the script. Credits and licences are in `PHOTOS.md`; the photographs are not covered by the theme's MIT licence.

## Data

Every figure comes from one seeded ledger in the page, so nothing can contradict anything else:

- Transactions from 1 December 2025 to "now", Thursday 3 December 2026, 10:12, generated with a seeded random function so the page is the same on every load: client payments, payroll, rent, software, travel, card spend, interest, VAT and payroll tax.
- Three accounts. Each client payment moves 21/121 (the VAT in it) from the current account to the tax pot. After each quarterly VAT return the pot sweeps back to the current account everything above this quarter's set asides plus a 2,000 euro cushion. A 2,000 euro standing order on the 2nd of each month tops up the buffer pot.
- Available balance is booked plus pending. "All accounts" leaves internal transfers out of the totals and shows only the outgoing leg in the table.
- Cash flow bars are Monday to Sunday weeks; the current week is not complete and is left out. Card meters are the last 30 days of spend against each limit.
- A transfer that passes review is added as a pending row at the top of the table, lowers the available balance, and updates every total, bar and meter that depends on it.
- A check script recomputes every balance from the ledger and confirms none goes below zero.

## Components

- **Sidebar**: bank mark and wordmark, studio switcher (a menu), nav with counts (Home, Transactions with missing receipts, Payments, Cards), account list with balances, Light, Dark and Auto, and the signed in user. Below 1024px it becomes a drawer with a scrim and a focus trap.
- **Top bar**: page title (the only `h1`), search trigger with a Ctrl K or Cmd K keycap, notifications (a menu), New transfer.
- **Command palette**: Cmd or Ctrl+K anywhere. A combobox over actions, transactions, payees and cards; arrow keys move, Enter runs, Escape closes and returns focus.
- **Period control**: a segmented group (4, 12, 26 weeks) with `aria-pressed`, plus a compare switch for the previous period.
- **Cash flow chart**: inline SVG drawn from the ledger, a nice y scale, hover and keyboard tooltip (arrow keys step through weeks, read out through a live region).
- **Account card**: name, IBAN or purpose, balance, a meter or a note, `aria-pressed` when it filters the page.
- **Card face**: CSS only, three styles (navy, ink, virtual), with a frost layer and lock when frozen. **Card row**: holder with avatar, spend against limit meter, freeze switch (`role="switch"`).
- **Transactions table**: monogram, payee and reference, date, who, category chip, account, status dot, receipt, amount. Search, filters, a missing receipt toggle, pagination and CSV export. A row opens the **detail drawer**: amount, status timeline, details list, receipt upload, category, note (saved as you type).
- **Transfer dialog**: three steps. Form (from account; to a saved payee, another own account or a new payee with name and IBAN; amount; optional reference) with inline validation and errors tied to fields; Review; Success with a pending row added.
- **Account details dialog** with copy buttons, **menus**, **toasts** and an **empty state**, all on `components.html`.

## Responsive behaviour

- **1280 and up**: the layout above.
- **1024 to 1279**: Cash flow and Accounts stack; the three account cards sit in a row, with the balance under the name; Company cards and Upcoming stack.
- **Below 1024**: the sidebar becomes a drawer behind the menu button; account cards stack; two card faces instead of three.
- **Transactions card narrower than 980, 760 and 600px** (container queries, so the table answers its own width, not the window): Account goes, then Category and Receipt, and below 600 each row becomes a stacked block (payee and amount, date and who, status).
- **Payees card narrower than 620px** (also a container query): the IBAN moves under the name so the Pay button always shows; below 400 the monogram goes.
- **Below 768**: 16px gutter, the greeting drops the name, the search and New transfer buttons become icons, cash flow totals shrink.
- **Below 560**: one card face, the totals wrap two and one, the transfer dialog footer wraps.
- Checked at 360, 768, 1024, 1280 and 1440 in both modes and on all four views, with no horizontal overflow and no console errors.

## Accessibility

- One `h1`, landmarks (`nav`, `header`, `main`), a skip link to `main`, `lang="en"`.
- Every interaction works from the keyboard and the mouse: menus, segmented controls, switches, the chart, the table rows (each row has a real button), the drawer, dialogs and the palette. Escape closes the topmost layer and focus returns to what opened it, even if that row was re-rendered meanwhile.
- Visible focus: a 2px emerald outline with a 2px offset; in the sidebar a lighter mint (`sidebar-focus`).
- State in ARIA: `aria-pressed` on the period and account cards, `aria-checked` on switches, `aria-current` on nav, `aria-expanded` on menus, `aria-modal` on dialogs and the drawer, `role="status"` on toasts.
- The chart has a text description with the totals and a live region for the focused week. Colour is never the only signal: amounts carry a sign, statuses a word, missing receipts a label.
- Reduced motion turns off all transitions and animations.

## Do and don't

- Do set money out in ink with a minus sign. Don't paint ordinary payments red, and don't add a red token.
- Do keep emerald for money in, the primary action, focus and current state. Don't use it on headings, icons or decoration.
- Do let every figure come from the ledger and reconcile. Don't type a number into the markup that something else could contradict.
- Do draw card faces in CSS with the bank's own mark. Don't use real card network logos or photographs of cards, money or logos.
- Do keep portraits as small, neutral avatars of the people who work there. Don't put a face beside a declined payment or any distress copy.
- Do keep cards flat. Don't add shadows to anything that does not float, apart from the card faces.
- Don't add a second accent, glass panels or glow.
