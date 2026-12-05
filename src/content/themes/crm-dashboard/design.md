---
version: alpha
name: CRM Dashboard
description: Ferrule CRM, the sales workspace of Understory, an invented office plantscaping company with a six person sales team. A white canvas, cool grey hairlines, Public Sans, and one cobalt accent kept for state and data, around a pipeline board you can drag or drive from the keyboard, a contacts table, and a deal drawer, with figures that add up.

colors:
  bg: "#FFFFFF"
  on-bg: "#111621"
  surface: "#FFFFFF"
  on-surface: "#111621"
  surface-2: "#F7F8FA"
  on-surface-2: "#111621"
  surface-3: "#EEF0F4"
  on-surface-3: "#111621"
  line: "#E4E7EC"
  line-strong: "#D2D7DF"
  line-control: "#858D9C"
  ink: "#111621"
  ink-2: "#454E60"
  ink-3: "#626B7D"
  accent: "#1F4FD6"
  on-accent: "#FFFFFF"
  accent-hover: "#1942B8"
  accent-soft: "#EBF0FD"
  on-accent-soft: "#1A44BD"
  accent-ink: "#1A44BD"
  pos: "#12784A"
  pos-soft: "#E5F4EB"
  on-pos-soft: "#12784A"
  neg: "#BF3329"
  neg-soft: "#FCECEA"
  on-neg-soft: "#BF3329"
  warn: "#8F5B07"
  warn-soft: "#FCF2DC"
  on-warn-soft: "#8F5B07"
  warn-dot: "#DE971C"
  stage-1: "#C6D3F8"
  stage-2: "#98B0F2"
  stage-3: "#6A8BE8"
  stage-4: "#4067DE"
  stage-5: "#1F4FD6"
  avatar-1: "#E6EDFC"
  on-avatar-1: "#23469D"
  avatar-2: "#E2F2EC"
  on-avatar-2: "#1E5E47"
  avatar-3: "#F3ECE2"
  on-avatar-3: "#6B4920"
  avatar-4: "#ECEEF2"
  on-avatar-4: "#3D4657"
  avatar-5: "#F9EAE7"
  on-avatar-5: "#8A372A"
  bulk: "#111621"
  on-bulk: "#F2F4F8"
  bulk-muted: "#AEB6C4"
  bulk-line: "#333A48"
  bulk-accent: "#A1B8FF"
  bulk-pos: "#7EE0B0"

typography:
  page-title:
    fontFamily: "Public Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.02em
  figure:
    fontFamily: "Public Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.025em
  drawer-title:
    fontFamily: "Public Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 19px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: -0.015em
  deal-value:
    fontFamily: "Public Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 15px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: -0.01em
  column-title:
    fontFamily: "Public Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0
  card-title:
    fontFamily: "Public Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: -0.015em
  body:
    fontFamily: "Public Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0
  body-sm:
    fontFamily: "Public Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0
  label:
    fontFamily: "Public Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0
  table-head:
    fontFamily: "Public Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0
  badge:
    fontFamily: "Public Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0
  caption:
    fontFamily: "Public Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0
  keycap:
    fontFamily: "Public Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 11px
    letterSpacing: 0

rounded:
  xs: 4px
  sm: 6px
  md: 8px
  lg: 10px
  card: 12px
  pill: 999px

spacing:
  gutter: 28px
  gap: 12px
  kpi-pad: 20px
  card-pad: 12px
  cell-pad: 12px
  mobile-gutter: 16px

layout:
  sidebar-w: 244px
  topbar-h: 60px
  column-w: 212px
  drawer-w: 560px
  canvas-max: 1760px
  sidebar-drawer-below: 1024px
  stacked-rows-below: 640px

components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.column-title}"
    rounded: "{rounded.md}"
    height: 36px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.line-strong}"
    rounded: "{rounded.md}"
    height: 36px
  summary-strip:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.line}"
    rounded: "{rounded.card}"
    padding: "{spacing.kpi-pad}"
  board-column:
    backgroundColor: "{colors.surface-2}"
    borderColor: "{colors.line}"
    rounded: "{rounded.card}"
    width: "{layout.column-w}"
  deal-card:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.line}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card-pad}"
  drop-target:
    backgroundColor: "{colors.accent-soft}"
    borderColor: "{colors.accent}"
    rounded: "{rounded.card}"
  nav-item-current:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.on-accent-soft}"
    rounded: "{rounded.md}"
    height: 34px
  status-badge:
    backgroundColor: "{colors.surface-3}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.pill}"
    height: 22px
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

# design.md: Ferrule CRM

This file explains the CRM dashboard theme: what it is for, why its values are what they are, and how to change it without losing what makes it work. `index.html` is the whole app in one file; `components.html` shows every component on one sheet, built from the same stylesheet, so the two cannot drift. The front matter above is normative and equals the CSS custom properties in `index.html` (light mode; the dark values are in the colour section).

## Intent

Ferrule is an invented CRM, shown as it is used by Understory, an invented company that designs and looks after plants for offices, hotels and restaurants around Chicago. The sales team is six people: a head of sales, a key accounts lead, three account executives and one sales development rep. Their deals are office fit outs and maintenance contracts, from a few thousand dollars to fifty thousand.

The page is where a rep spends the day. It has to answer, in this order:

1. What is in the pipeline, and what is it likely to bring in?
2. Which deals need me today (overdue next steps, deals stuck in a stage)?
3. Who did I last talk to at this company, and what did we agree?

The direction is **clear, friendly, exact**. It sits next to the CRMs people actually pay for (Attio, Folk, Pipedrive, HubSpot) in structure: a sidebar, a board, a table, a drawer. It earns its place by being calmer than they are: a white canvas instead of tinted panels, one accent, real faces where a real CRM would have them, and every figure computed from the same data so nothing contradicts anything else.

## Colour

A white canvas (`bg` and `surface` are both white) with cool grey hairlines (`line`, `line-strong`). Structure comes from the hairlines and from two pale greys: `surface-2` for the board columns and the table header, `surface-3` for hover, chips and tracks. Three inks (`ink`, `ink-2`, `ink-3`) carry hierarchy.

The one accent is **cobalt** (`accent`, `#1F4FD6` light, `#7C9DFF` dark). It means "state or data": the primary button, the current nav item, the selected period, the focus ring, checked boxes, the column you are dropping into, and the pipeline stage ramp. It is a true blue on purpose, with no violet in it, and there are no gradients anywhere.

The five pipeline stages use a ramp of the accent (`stage-1` pale to `stage-5` full cobalt), so the stage bar in the summary strip reads as "further along is deeper", not as five categories. Status colour is kept small: a filled chip only where a person should act (an overdue next step, a deal more than 14 days in its stage, a lead), and green or red only for won and lost.

Contacts without a photograph get initials on one of five muted grounds (`avatar-1` to `avatar-5`), and companies get a two letter monogram on the same grounds, chosen by a hash of the name so each keeps its colour.

The toast and the bulk action bar are the only dark surfaces in light mode (`bulk`), so they read as floating above the work. Their links use `bulk-accent` and `bulk-pos`.

### Dark mode

Dark mode is designed, not inverted. The canvas goes to a blue black and cards step up one level, so cards and columns still sit on the page. The accent lightens to `#7C9DFF` and the primary button text turns dark, so the button keeps its contrast. Floating layers get a 1px ring in the shadow, because a shadow alone disappears on a dark ground.

| Token | Light | Dark |
|---|---|---|
| `bg` | `#FFFFFF` | `#0E1117` |
| `surface` | `#FFFFFF` | `#171B24` |
| `surface-2` | `#F7F8FA` | `#12161D` |
| `surface-3` | `#EEF0F4` | `#232937` |
| `line` | `#E4E7EC` | `#262C38` |
| `line-strong` | `#D2D7DF` | `#353C4B` |
| `line-control` | `#858D9C` | `#7A8396` |
| `ink` | `#111621` | `#E9EDF4` |
| `ink-2` | `#454E60` | `#B4BCCA` |
| `ink-3` | `#626B7D` | `#8E97A9` |
| `accent` / `on-accent` | `#1F4FD6` / `#FFFFFF` | `#7C9DFF` / `#0A0F1E` |
| `accent-hover` | `#1942B8` | `#98B2FF` |
| `accent-soft` / `on-accent-soft` | `#EBF0FD` / `#1A44BD` | `#1A2444` / `#A1B8FF` |
| `accent-ink` | `#1A44BD` | `#A1B8FF` |
| `pos` / `pos-soft` | `#12784A` / `#E5F4EB` | `#5CC795` / `#12281E` |
| `neg` / `neg-soft` | `#BF3329` / `#FCECEA` | `#F2837A` / `#34191A` |
| `warn` / `warn-soft` | `#8F5B07` / `#FCF2DC` | `#E8B05A` / `#2F2513` |
| `warn-dot` | `#DE971C` | `#E8B05A` |
| `stage-1` / `stage-2` | `#C6D3F8` / `#98B0F2` | `#2A3964` / `#34488A` |
| `stage-3` / `stage-4` / `stage-5` | `#6A8BE8` / `#4067DE` / `#1F4FD6` | `#4562B8` / `#5F80E6` / `#7C9DFF` |
| `avatar-1` / `on-avatar-1` | `#E6EDFC` / `#23469D` | `#1E2A4A` / `#B3C6FF` |
| `avatar-2` / `on-avatar-2` | `#E2F2EC` / `#1E5E47` | `#17302A` / `#A6DCC6` |
| `avatar-3` / `on-avatar-3` | `#F3ECE2` / `#6B4920` | `#33291C` / `#E3C9A4` |
| `avatar-4` / `on-avatar-4` | `#ECEEF2` / `#3D4657` | `#262C38` / `#C4CAD6` |
| `avatar-5` / `on-avatar-5` | `#F9EAE7` / `#8A372A` | `#3A221F` / `#F0B8AE` |
| `bulk` / `on-bulk` | `#111621` / `#F2F4F8` | `#262C3A` / `#F2F4F8` |
| `bulk-muted` / `bulk-line` | `#AEB6C4` / `#333A48` | `#A3ABBA` / `#3D4555` |
| `bulk-accent` / `bulk-pos` | `#A1B8FF` / `#7EE0B0` | `#A1B8FF` / `#7EE0B0` |

The theme follows `prefers-color-scheme` until you choose. The theme menu in the top bar offers Light, Dark and System; the choice is saved in `localStorage` under `ferrule-theme`, and a script in the head applies it before first paint, so there is no flash.

### Measured contrast

From the tokens (WCAG 2 ratio). The rendered page was measured again with a Playwright script that reads computed colours against the real background behind 54 elements in each mode; nothing fell below its threshold, and the lowest text ratio was 4.85.

| Text or mark | Ground | Light | Dark |
|---|---|---|---|
| `on-bg` | `bg` | 18.09 | 16.09 |
| `on-surface` | `surface` | 18.09 | 14.68 |
| `ink-2` | `surface` | 8.36 | 9.02 |
| `ink-2` | `surface-3` | 7.33 | 7.61 |
| `ink-3` | `surface` | 5.36 | 5.87 |
| `ink-3` | `surface-2` (table header, columns) | 5.04 | 6.17 |
| `ink-3` | `surface-3` | 4.70 | 4.95 |
| `on-accent` | `accent` (primary button) | 6.67 | 7.39 |
| `accent-ink` | `surface` | 8.06 | 8.87 |
| `on-accent-soft` | `accent-soft` (current nav, prospect badge) | 7.07 | 7.84 |
| `on-pos-soft` | `pos-soft` | 4.85 | 7.46 |
| `on-neg-soft` | `neg-soft` | 4.93 | 6.39 |
| `on-warn-soft` | `warn-soft` | 5.15 | 7.73 |
| `pos` | `surface` (Won drop zone) | 5.51 | 8.25 |
| `neg` | `surface` (overdue, Lost drop zone) | 5.64 | 6.81 |
| `on-bulk` | `bulk` (toast, bulk bar) | 16.43 | 12.68 |
| `bulk-muted` | `bulk` | 8.86 | 6.05 |
| `bulk-accent` | `bulk` (Undo) | 9.32 | 7.19 |
| `bulk-pos` | `bulk` | 11.35 | 8.76 |
| `on-avatar-1` to `on-avatar-5` | their grounds | 6.61 to 8.17 | 8.37 to 9.16 |
| `accent` (focus ring) | `surface` | 6.67 | 6.67 |
| `line-control` (checkbox edge) | `surface` | 3.34 | 4.52 |
| `stage-5` (deepest stage) | `surface-3` | 5.85 | 5.63 |

Hairlines (`line`, `line-strong`) are below 3:1 by design: they separate, they do not identify. Text fields are identified by their label or placeholder and icon. The two palest stage segments are decorative; each stage is also named with its amount in the column heads and in the bar's label.

## Typography

Public Sans for everything, from Google Fonts, in the four weights the page uses (400, 500, 600, 700). It is a plain, open grotesque drawn for government services, where forms and tables have to be read by everyone: generous counters, clear figures, nothing quirky. That suits a tool people stare at all day. The body is 14/20; secondary text is 13/18 and 12/16. Hierarchy comes from weight and the three inks, not from many sizes: the only sizes above 15px are the page title (22), the summary figures (24, 20 on phones) and the drawer title (19).

Public Sans sets wider than most dashboard faces, so three places are tuned for it: company names on deal cards are tracked in by 0.015em with a 6px gap after the monogram, the next step on a card may run to three lines, and contact subtitles in the table get 180px (160px below 1024) and wrap freely in the stacked phone layout. Do not set it tighter than that; below about -0.02em the semibold starts to clot.

Tabular figures (`font-variant-numeric: tabular-nums`) are on wherever money, counts, dates or ages sit in a column or change in place: the summary strip and its notes, column sums, deal values and close dates, due labels, counts and ages, every table cell, the drawer facts, the timeline times and the Q4 meter. Amounts are whole dollars; a CRM forecast with cents is false precision.

## Layout

A two column shell: a 244px sidebar on `surface-2`, and the main column with a sticky 60px top bar. The content area is padded by a 28px gutter and capped at 1760px.

The sidebar holds the workspace switcher, the four views (Deals, Contacts, Companies, Tasks) with counts, three saved views (My open deals, Closing in December, Stuck over 14 days), a Q4 target meter, and the signed in user. The top bar holds the menu button on small screens, the breadcrumb, the search trigger with its keycap, notifications, the theme menu and New deal.

**Deals** reads top to bottom:

1. Title, the period control (30 days, 90 days, 12 months) and the owner filter (avatars of the six reps).
2. **Summary strip**: one card split into four cells by hairlines. Open pipeline with a stage bar, Weighted forecast with the best case, Won in the period with a delta against the period before and a list of the deals, and Average days to close.
3. **Board**: five columns (New lead, Qualified, Site visit, Proposal sent, Negotiation), each with a count, its total and its weighted total. Cards show the company, the deal, the value, the close date, the next step with its due date, the owner and the days in stage.

**Contacts** is a table with segment tabs (All contacts, My contacts, Customers, Prospects and leads, Needs follow-up) and counts, a filter field, a filter menu, sortable columns, row selection with a floating bulk bar (assign owner and set status, both with undo, and export CSV), and a stacked card layout on phones. **Companies** and **Tasks** reuse the same table and list parts. **Settings** holds the pipeline stages with their probabilities and the team.

The **drawer** opens over any view for a deal, a contact or a company: header with stage, value and owner; facts; people; open tasks with a quick add; and a timeline of calls, emails, meetings, notes and stage changes with a composer at the top.

## Elevation and shape

Cards are flat: a white surface, a 1px `line` hairline, a 12px radius. Deal cards carry the faintest shadow (`--shadow-card`) because they are picked up; on hover the hairline darkens and the shadow deepens a step. Real shadows (`--shadow-pop`, `--shadow-lift`) are kept for things that float: menus, the palette, dialogs, the drawer, the drag ghost, the drop bar, toasts and the bulk bar. Controls use 8px corners, cards 10px, columns and panels 12px, badges and counts a full pill.

## Motion

Short and functional. Hover colours ease over 120 to 150ms. Menus pop in 120ms. The drawer slides 32px in 240ms on a soft ease out. A dragged card follows the pointer as a lifted copy with the deep shadow, and a card lifted from the keyboard gets a 2px accent ring; the target column fills with `accent-soft` and a 2px accent ring. The Won and Lost drop bar rises from the bottom only while a card is being dragged. With `prefers-reduced-motion: reduce`, every transition and animation is switched off.

## Imagery

Portrait photographs only, nothing else: no illustrations, no 3D, no stock scenes, no gradient blobs. A CRM shows faces where people have uploaded one, and initials everywhere else.

**Team.** All six members of the sales team have a photograph, because a team uploads its own pictures. They appear in the sidebar, the owner filter, the cards, the table and the timeline.

**Contacts.** Five of the 26 contacts have a photograph and the other 21 show initials, which is what a real CRM looks like: customers do not send you their headshot.

The shot list, if you replace the set:

- Head and shoulders, face centred, looking at or near the camera, natural expression.
- Plain or softly blurred background, natural light, no props in front of the face.
- Different people in every frame. Stock libraries reuse the same models across shoots, so check the set side by side before you ship it.
- From stock libraries only, under CC0, public domain or CC BY. Never photographs of private people found online.
- Square, 160 x 160, WebP quality about 80. The avatars render at 20 to 40px, so the files stay at 2 to 6 KB each.

To replace a photograph, keep the file name, or change the `photo` field of the person in the `TEAM` or `CONTACTS` array in the script; delete the field to show initials. Credits and licences are in `PHOTOS.md`; the photographs are not covered by the theme's MIT licence.

There is no text over any photograph, so no scrim is needed.

## Data

Every figure on the page is computed from arrays in the script, so the strip, the columns, the cards, the counts and the drawer always agree:

- Today is Thursday, December 3, 2026. The data holds 16 companies, 26 contacts, 36 deals (16 open, 20 won or lost), 21 tasks and 39 timeline entries.
- Open pipeline is the sum of open deal values; the column totals add up to it.
- Weighted forecast is each open deal's value times its stage probability (10, 25, 40, 60, 80 percent, editable in Settings), summed over the open deals whose close date falls inside the selected period; best case is the plain value of the same deals. The column weighted totals cover every open deal, whatever its close date, so they add up to more than the forecast.
- Won is the sum of deals closed won in the period, against the same length of time before it. Average days to close runs from created to won over the same deals.
- The owner filter and the saved views recompute every figure for the deals they show.
- Moving a card (drag, keyboard or menu) changes its stage and its days in stage, writes a stage change into its timeline, and recomputes the strip and both columns. Undo puts all of it back.
- Tab counts are counts of the rows, the sidebar counts are counts of the same records, and the Q4 meter is the sum of deals won since October 1.

## Components

- **Sidebar**: workspace switcher (a menu), nav with counts, saved views, the Q4 meter, the signed in user with an account menu. Becomes a drawer behind the menu button below 1024px.
- **Search palette**: Cmd or Ctrl+K and `/`. Searches deals, contacts and companies, and runs commands (go to a view, new deal, add contact, switch theme, keyboard shortcuts). Arrow keys move, Enter runs, Escape closes.
- **Summary cell**: label, figure, delta chip or stage bar, note.
- **Deal card**: monogram, company, deal, value, close date, next step with due date (red when overdue), owner, days in stage (amber after 14). A card menu moves it to any stage, marks it won or lost, or opens it.
- **Board interaction**: drag with a mouse or pen; on touch screens, use the card menu. From the keyboard, arrow keys move between cards, Space lifts a card, left and right move it between columns, Space drops and Escape cancels, all announced through a live region. Enter opens the drawer.
- **Contacts table**: checkbox, avatar and name with title, company with monogram, owner, last activity (amber when older than 14 days), status badge, row menu. Sort by name, company, last activity and status.
- **Drawer**: header, facts grid, people, tasks with a round check and quick add, timeline with a composer (note, call or email; Cmd or Ctrl+Enter to save).
- **Dialogs**: New deal and New contact, with inline validation; Keyboard shortcuts (`?`).
- **Menu, toast with undo, bulk bar, drop bar, empty states** as shown in `components.html`.

## Responsive behaviour

- **1280 and up**: the layout above, all five columns visible at 1440.
- **1024 to 1279**: narrower sidebar and gutter; the board scrolls sideways inside its own area; the contacts table drops the Owner column.
- **Below 1024**: the sidebar becomes a drawer with a scrim, a focus trap and Escape to close; the summary strip becomes two rows of two.
- **Below 768**: 16px gutter; the search trigger becomes an icon; the period control goes full width; the owner filter shows avatars only; the board snaps column by column at 264px.
- **Below 640**: each contact becomes a stacked card (name and menu, company and status, last activity).
- Checked at 360, 768, 1024 and 1440 in both modes, every view and the components sheet, with no horizontal page overflow.

## Accessibility

- One `h1` per view, landmarks (`nav`, `header`, `main`), a skip link that moves focus without changing the route, `lang`.
- Everything works from the keyboard, including moving deals between stages. `g` then `d`, `c`, `o`, `t` or `s` goes to a view; `n` opens New deal; `?` lists the shortcuts.
- Visible focus: a 2px accent outline with a 2px offset. Focus returns to the card, row or button that opened a menu, drawer or dialog, and survives a re-render.
- Native `<dialog>` for the drawer, palette and dialogs, so focus is trapped and Escape closes them.
- Sort state in `aria-sort`, tabs in `aria-selected`, toggles in `aria-pressed` and `aria-expanded`, the period control as a radio group.
- Reduced motion turns off all transitions and animations.

## Do and don't

- Do keep the accent for state and data. Don't add a second accent, a purple, or a gradient.
- Do compute every figure from the data. Don't type a number into the markup that something else on the page could contradict.
- Do show faces only where a person would have uploaded one, and initials everywhere else.
- Do keep cards flat and let hairlines do the structure. Shadows are for things that float or are being moved.
- Do keep status colour small: red for overdue and lost, amber for stuck, green for won.
- Don't add sizes between 15 and 19px, or a fourth ink.
