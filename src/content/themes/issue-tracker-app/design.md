---
version: alpha
name: "Issue Tracker App / Shunt"
description: "Full-screen issue tracker for Shunt, shown in use by Przesiadka, a public transport journey planner team in Kraków. Light ground, ink actions with no brand hue, one link blue, a cycle strip with a burn-up, and a four-cell status track glyph."

colors:
  ground: "#FFFFFF"
  on-ground: "#1A1D21"
  sidebar: "#F4F5F7"
  on-sidebar: "#1A1D21"
  hover: "#F7F8F9"
  selected: "#EEF0F3"
  on-selected: "#1A1D21"
  ink: "#1A1D21"
  ink-2: "#40464F"
  ink-3: "#5E6570"
  on-ink: "#FFFFFF"
  line: "#E4E6EA"
  line-strong: "#80858D"
  link: "#0B6BCB"
  avatar: "#E4E6EA"
  on-avatar: "#40464F"
  track-empty: "#D5D8DD"
  status-done: "#1A7F43"
  status-todo: "#5E6570"
  risk: "#C22A26"
  risk-tint: "#FBEAEA"
  on-risk-tint: "#C22A26"
  blocked: "#8F5A00"
  blocked-tint: "#FAF0DC"
  on-blocked-tint: "#8F5A00"

typography:
  detail-title:
    fontFamily: "Reddit Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.015em
  strip-figure:
    fontFamily: "Reddit Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: -0.015em
  view-title:
    fontFamily: "Reddit Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: -0.01em
  wordmark:
    fontFamily: "Reddit Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 15px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: -0.015em
  body:
    fontFamily: "Reddit Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0
  prose:
    fontFamily: "Reddit Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0
  section-heading:
    fontFamily: "Reddit Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0
  control:
    fontFamily: "Reddit Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0
  caption:
    fontFamily: "Reddit Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0
  issue-id:
    fontFamily: "Reddit Mono, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0
  key-hint:
    fontFamily: "Reddit Mono, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 14px
    letterSpacing: 0

rounded:
  xs: 4px
  sm: 6px
  md: 8px
  round: 999px

spacing:
  space-1: 4px
  space-2: 8px
  space-3: 12px
  space-4: 16px
  space-5: 20px
  space-6: 24px

layout:
  sidebar-w: 216px
  sidebar-rail: 56px
  header-h: 52px
  strip-h: 76px
  detail-w: 520px
  detail-w-mid: 420px
  list-min: 440px
  row-h: 40px
  group-h: 32px

components:
  sidebar-item:
    backgroundColor: "{colors.selected}"
    textColor: "{colors.on-selected}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    height: 36px
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    typography: "{typography.control}"
    rounded: "{rounded.sm}"
    height: 32px
  button-control:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    borderColor: "{colors.line-strong}"
    typography: "{typography.control}"
    rounded: "{rounded.sm}"
    height: 32px
  tab-active:
    textColor: "{colors.ink}"
    indicatorColor: "{colors.ink}"
    typography: "{typography.body}"
    height: 52px
  issue-row:
    backgroundColor: "{colors.ground}"
    hoverBackground: "{colors.hover}"
    selectedBackground: "{colors.selected}"
    selectedBarColor: "{colors.link}"
    dividerColor: "{colors.line}"
    height: 40px
  group-header:
    backgroundColor: "{colors.sidebar}"
    textColor: "{colors.ink}"
    borderColor: "{colors.line}"
    typography: "{typography.section-heading}"
    height: 32px
  points-box:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink-2}"
    borderColor: "{colors.line-strong}"
    rounded: "{rounded.xs}"
    size: 20px
  chip-risk:
    backgroundColor: "{colors.risk-tint}"
    textColor: "{colors.on-risk-tint}"
    typography: "{typography.caption}"
    rounded: "{rounded.xs}"
    height: 20px
  chip-blocked:
    backgroundColor: "{colors.blocked-tint}"
    textColor: "{colors.on-blocked-tint}"
    typography: "{typography.caption}"
    rounded: "{rounded.xs}"
    height: 20px
  status-menu:
    backgroundColor: "{colors.ground}"
    borderColor: "{colors.line}"
    rounded: "{rounded.md}"
    width: 240px
  board-card:
    backgroundColor: "{colors.ground}"
    borderColor: "{colors.line}"
    rounded: "{rounded.md}"
    padding: "{spacing.space-3}"
  toast:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    rounded: "{rounded.md}"
  focus-ring:
    color: "{colors.ink}"
    width: 2px
    offset: 2px
---

# design.md: Shunt, issue tracker app

This document specifies the design tokens, layout anatomy, component states, and data invariants for **Shunt** (`shunt.example`), a full-screen issue tracker shown in use by **Przesiadka**, a product team in Kraków building a public transport journey planner. The YAML front matter above is normative and matches the CSS custom properties on `:root` in `index.html`.

## Overview and intent

Shunt is built for product teams that ship in short cycles. The name comes from a railway shunt that moves a wagon from one track to the next, matching the tracker's primary interaction: moving an issue between statuses and watching every cycle metric reconcile at once.

The screen captures one concrete moment: **Wednesday 9 December 2026, 10:20**, day 8 of 10 in Cycle 24 (Mon 30 Nov to Fri 11 Dec). Three teams share the cycle: **App** (`APP`), **Routing** (`RTE`), and **Feeds** (`FEED`). Two issues are at risk (one blocked across teams, one large Todo item with three days left), one issue was carried over from Cycle 23, and one engineer is over capacity.

The visual tone is calm, plain, and conventional in structure. It earns its character from exact operational detail and four quiet design choices:

1. No brand hue: primary actions, active tabs, and focus rings use ink.
2. One working blue (`#0B6BCB`) reserved strictly for links and the selected row's 3px left bar.
3. A single full-width cycle strip with a compact 52px burn-up instead of a row of KPI cards.
4. A custom four-cell track glyph (`15 x 8px`) for issue status, paired with plain ink-2 status words rather than coloured pills.

## Colour

Shunt has **no brand hue** and **no token named `accent`**. The canvas is pure white (`ground`, `#FFFFFF`), the sidebar and group headers are cool pale grey (`sidebar`, `#F4F5F7`), and three ink steps (`ink`, `ink-2`, `ink-3`) establish hierarchy without colour noise.

Primary buttons (`New issue`, `Add to Cycle 24` in detail, `Comment`), the active tab underline, the focus ring, the completed burn-up line, and In progress bars all use `ink` (`#1A1D21`) with `on-ink` (`#FFFFFF`).

`link` (`#0B6BCB`) is used only for clickable issue links, filter clear links, and the 3px left marker on the selected list row. It is never used as a button fill, active tab indicator, focus ring, or chart line. Violet is never used anywhere.

### Why status colours sit on the glyph only

Status words are always set in `ink-2` (`#40464F`), never in green or amber. Done green (`#1A7F43`) measures 4.42:1 on `selected` (`#EEF0F3`) and 4.39:1 on a green tint, which falls short of WCAG AA for small text while easily clearing 3:1 for graphical marks (5.05:1 on white). Putting colour strictly on the four-cell track glyph keeps rows quiet and guarantees legible text on every surface.

The only coloured words on the screen are **At risk** (`risk` `#C22A26` on `risk-tint` `#FBEAEA`, 4.94:1) and **Blocked / Over by N** (`blocked` `#8F5A00` on `blocked-tint` `#FAF0DC`, 5.11:1), because those signal items requiring human intervention right now.

### Measured contrast table (WCAG 2.1)

| Foreground or graphic | Background | Contrast ratio | Use |
|---|---|---|---|
| `ink` (`#1A1D21`) | `ground` (`#FFFFFF`) | 16.91:1 | Primary text, headings, row titles |
| `ink` (`#1A1D21`) | `sidebar` (`#F4F5F7`) | 15.50:1 | Wordmark, group names |
| `ink` (`#1A1D21`) | `selected` (`#EEF0F3`) | 14.81:1 | Selected row title, active nav item |
| `on-ink` (`#FFFFFF`) | `ink` (`#1A1D21`) | 16.91:1 | Primary buttons, toast text, signed-in avatar |
| `ink-2` (`#40464F`) | `ground` (`#FFFFFF`) | 9.52:1 | Status words, section headings, High mark |
| `ink-2` (`#40464F`) | `sidebar` (`#F4F5F7`) | 8.72:1 | Nav items, team badges |
| `ink-2` (`#40464F`) | `selected` (`#EEF0F3`) | 8.33:1 | Secondary text on selected row |
| `on-avatar` (`#40464F`) | `avatar` (`#E4E6EA`) | 7.64:1 | Assignee initials |
| `ink-3` (`#5E6570`) | `ground` (`#FFFFFF`) | 5.88:1 | Issue ids, captions, labels, scope line |
| `ink-3` (`#5E6570`) | `hover` (`#F7F8F9`) | 5.53:1 | Row ids on hover |
| `ink-3` (`#5E6570`) | `sidebar` (`#F4F5F7`) | 5.39:1 | Sidebar counts, Carried over chip |
| `ink-3` (`#5E6570`) | `selected` (`#EEF0F3`) | 5.15:1 | Row ids on selected row |
| `link` (`#0B6BCB`) | `ground` (`#FFFFFF`) | 5.28:1 | Links, selected row left bar |
| `link` (`#0B6BCB`) | `sidebar` (`#F4F5F7`) | 4.84:1 | Filter banner Clear link |
| `link` (`#0B6BCB`) | `selected` (`#EEF0F3`) | 4.62:1 | Links on selected surface |
| `link` (`#0B6BCB`) | `risk-tint` (`#FBEAEA`) | 4.54:1 | Blocker issue id link in risk banner |
| `risk` (`#C22A26`) | `ground` (`#FFFFFF`) | 5.75:1 | Strip At risk count and flag |
| `on-risk-tint` (`#C22A26`) | `risk-tint` (`#FBEAEA`) | 4.94:1 | At risk chip and detail banner |
| `blocked` (`#8F5A00`) | `ground` (`#FFFFFF`) | 5.78:1 | Warning graphic |
| `on-blocked-tint` (`#8F5A00`) | `blocked-tint` (`#FAF0DC`) | 5.11:1 | Over capacity chip |
| `status-done` (`#1A7F43`) | `ground` (`#FFFFFF`) | 5.05:1 | Done track glyph cells (glyph only) |
| `line-strong` (`#80858D`) | `ground` (`#FFFFFF`) | 3.71:1 | Control, points box, project bar edges |
| `line-strong` (`#80858D`) | `sidebar` (`#F4F5F7`) | 3.40:1 | Control edges on sidebar |
| `line-strong` (`#80858D`) | `selected` (`#EEF0F3`) | 3.25:1 | Points box edge on selected row |

## Typography

Two typefaces loaded through a single Google Fonts stylesheet:

- **Reddit Sans** (400, 500, 600, 700) for all interface copy, headings, tabs, buttons, and figures. Fallbacks: `ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif`.
- **Reddit Mono** (400, 500) strictly for issue ids (`RTE-142`), branch names (`pkwiecien/rte-142-night-buses-after-23`), and menu key hints (`1` to `4`). Fallbacks: `ui-monospace, 'SF Mono', Menlo, monospace`.

Both families have aligned tabular figures that hold their width in bold. `font-variant-numeric: tabular-nums` is enabled globally on `body` and reinforced on numeric classes so counts, point sums, percentages, dates, and issue ids align vertically without jitter when values update.

Sentence case is used everywhere. There are no uppercase eyebrows, tracked caps labels, or display poster headings.

## Layout

Shunt is a full-viewport application (`100dvh`, `overflow: hidden`) with internal pane scrolling and zero page scroll at 1440 x 900 and 1024 x 768.

1. **Sidebar** (`216px` at 1280+, `56px` rail from 900 to 1279): workspace identity at top, primary views (`My issues`, `Cycle 24`, `Backlog`, `Projects`) and `Teams` (`App`, `Routing`, `Feeds`) in the middle, and the signed-in product lead (`Kinga Sowa`) pinned at the bottom. The item you came in by stays lit: `Cycle 24` on all four tabs, `Projects` while you are on the Timeline you opened from it (a tab click hands the highlight back). `Backlog` is outside the cycle, so its view has no cycle tabs; the strip stays because `Add to Cycle 24` changes it.
2. **Header** (`52px`): view title on the left, the four view tabs (`List`, `Board`, `Timeline`, `Workload`) with a 2px ink bottom indicator on the active tab, and the team filter menu plus `New issue` primary button on the right.
3. **Cycle strip** (`76px` min-height): spans the full main column above both panes and reads left to right as one sentence about the cycle, in plain cells split by 1px hairlines: Cycle 24 and its dates; Day 8 of 10 with ten day ticks; Done 57 of 101 pts with 56% under it (scope lives inside the fraction, there is no Scope column); Left 44 pts with 16 issues under it; Added 3 issues since the start; At risk 2 (a filter toggle); and the Burn-up (220 x 52 inline SVG). Each cell is a word in `ink-2`, a figure in 18px 600 `ink`, and its unit in `ink-2`.
4. **Workspace body**:
   - **List tab**: flexible list pane (minimum `440px`) paired with a docked right detail pane (`520px` at 1280+, `420px` at 1100 to 1279), showing `RTE-142` open at load.
   - **Board tab**: four equal-width columns (`Todo`, `In progress`, `In review`, `Done`) scrolling independently inside. Detail pane is closed by default and opens as a 520px overlay sheet with a 30% ink scrim when a card is opened.
   - **Timeline tab**: sticky project column (`220px` desktop, `120px` mobile) beside 11 weekly columns from Mon 2 Nov 2026 to Fri 15 Jan 2027, with a `sidebar`-tinted Cycle 24 band and a 1px ink Today line.
   - **Workload tab**: per-person horizontal stacked open-point bars grouped by team plus Unassigned, measured against a vertical 6-point capacity tick, with a footer sum line.

## Elevation and borders

Surfaces stay flat. Panes, headers, rows, group headers, and board cards are separated by 1px `line` (`#E4E6EA`) hairlines with zero box shadow. Interactive control edges (inputs, menu triggers, points boxes, project bars) use `line-strong` (`#80858D`, >= 3.25:1) so control boundaries meet WCAG non-text contrast.

The single elevation token `--shadow-float` (`0 1px 2px rgba(26,29,33,0.08), 0 8px 24px -8px rgba(26,29,33,0.24)`) is reserved strictly for floating layers: the status menu, team filter menu, overlay detail sheet, modal dialog, and undo toast.

## Shape

Built on a 4px grid (`4px`, `8px`, `12px`, `16px`, `20px`, `24px`):

- `xs` (`4px`): chips, points boxes, timeline bars, menu items.
- `sm` (`6px`): buttons, inputs, sidebar items, detail banners, mini issue lists.
- `md` (`8px`): board cards, popover menus, dialogs, toast.
- `round` (`999px`): initials avatars and activity dots.

## Motion

Motion is brief, functional, and disabled completely under `prefers-reduced-motion: reduce`:

- Hover colour and chevron rotation: `120ms` (`--dur-fast`) with `cubic-bezier(0.2, 0, 0, 1)`.
- Moved list row entrance in its new group: `160ms` opacity fade (`--dur-move`). Group counts update immediately without count-up animation.
- Burn-up day 8 terminal dot vertical transition: `200ms` (`--dur-chart`).
- No scroll-triggered reveals or decorative loops.

## Imagery

No photographs, no stock portraits, no illustrations, no emoji. People are represented strictly by 20px circular initials avatars on `avatar` (`#E4E6EA`) with `on-avatar` (`#40464F`) text. The signed-in user (`Kinga Sowa`, `KS`) in the sidebar footer is the single `ink`-filled 24px avatar on the page, marking "you". Unassigned issues show a 20px dashed `line-strong` circle.

Icons are kept to a small set of crisp Lucide-style inline SVGs (ISC license) plus three drawings made for Shunt: the 16 x 16 Shunt mark (two horizontal rails joined by a diagonal switch), the 15 x 8 four-cell status track glyph, and the 6 x 14 two-lamp priority signal.

## Components

- **Sidebar item**: 36px height, 6px radius, 16px icon or mono team key, sentence-case label, right-aligned tabular count. Active state uses `selected` background and `ink` 600 text.
- **Tab**: full 52px header height, text in `ink-2` transitioning to `ink` 600 when selected with a 2px `ink` bottom underline flush against the header border. Follows the ARIA tabs pattern (Left/Right arrows, Home, End).
- **Cycle strip**: seven cells separated by 1px `line` hairlines, each a phrase (word, figure, unit) rather than a label over a number. The static words are `Cycle 24`, `Day`, `Done`, `Left`, `Added`, `At risk` and `Burn-up`; script fills only the numbers. Day ticks render ten 6 x 14px cells (past days `ink`, today `ink` with a 2px white/ink outline gap, future days `line`). At risk is one toggle button (`aria-pressed`) holding the red flag, the words and the count; it filters the list and the banner above the list says "Showing 2 at risk" with Clear.
- **Burn-up**: inline SVG (`220 x 52` desktop, `160 x 48` at 900 to 1099px, full width below 900px) plotting a 1px dotted `ink-3` ideal line (0 on day 1 to final scope on day 10), a 1px dashed `ink-3` vertical at day 8, a 1.5px `ink-3` stepped scope line, and a 2px `ink` completed line with per-day dots and keyboard-focusable hit targets, plus a screen-reader summary underneath. Under 900px the day targets would be narrower than a finger, so they leave the tab order and the chart is read from that summary.
- **Status track glyph**: 15 x 8px SVG of four 3 x 8px cells with 1px gaps and 1px corner radius. Fills `step` cells (Todo 1 in `status-todo`, In progress 2 in `ink`, In review 3 in `ink-2`, Done 4 in `status-done`; unfilled cells `track-empty`). Backlog renders a single 1px dashed `status-todo` outline with zero filled cells. Always paired with a status word or accessible button name.
- **Issue row**: 40px height on desktop (`56px` min-height under 900px), hairline bottom border, status glyph trigger button, 72px mono id, single-line ellipsis title (plus `in RTE-136` suffix for sub-issues), optional tags (`At risk`, `Blocks RTE-142`, `Carried over`), sub-issue counter (`2/4` with 24px bar), bare 16px priority slot, 20px points box (or `10 pts in 4 sub-issues` in `ink-3` on a parent), and 20px avatar (or `Add to Cycle 24` button in Backlog). Selected row gets `selected` background and a 3px `link` left bar.
- **Group header**: sticky 32px row on `sidebar` ground with collapse chevron (`aria-expanded`), status track glyph, group name, issue count, and right-aligned points sum.
- **Priority signal**: drawn for Shunt from the railway it is named after, a 6 x 14px rounded post (1px `ink-3` outline) with two 4px lamps stacked in a 16px slot. Urgent lights both lamps `ink`; High lights the top lamp and leaves the bottom one a 1px `ink-3` ring; Medium, Low and No priority draw nothing, so the eye only stops on the two levels that change a plan. The slot is `role="img"` named "Priority urgent" or "Priority high", and the detail pane's Priority property shows the signal beside the word.
- **Points box**: 20 x 20px square with 1px `line-strong` border, 4px radius, tabular lone number. Never rendered on a parent issue.
- **Detail pane sections**: 44px header (mono id, team/project breadcrumb, Copy link, Close), 20px title, status trigger button, conditional At risk banner (`risk-tint`), followed by six static-headed sections: `Properties` (two-column grid with Assignee trigger, Estimate, Priority, Labels, Project, Cycle, and full-width Branch with Copy button), `Description`, `Sub-issues`, `Relations`, `Source control` (`1 linked change, in review` in plain words), and `Activity` (model history, comments, session moves, and comment composer).
- **Status menu**: 240px floating popover with `Move to` heading, the four cycle statuses with track glyphs, current checkmark, and mono key hints (`1` to `4`). For a parent issue, all options render disabled with the note `Status follows its 4 sub-issues`.
- **Board card**: white surface, 1px `line` border, 8px radius, 12px padding, mono id, priority signal, `Move` trigger button (with a mouse it appears on hover or focus and while its menu is open, and stays in the tab order; on touch it is always shown), two-line clamped title, optional tags, bottom row with avatar and points box (or parent estimate note). With a mouse or pen a card drags to another column: the card follows the pointer with the float shadow, its slot stays as a dashed `sidebar` placeholder, the column under the pointer gets a 2px dashed `ink` outline, and dropping calls `Shunt.move`. Touch scrolls the columns and moves through `Move`. A parent card is not draggable and says "Status follows its 4 sub-issues" on hover and in its menu.
- **Timeline bar**: 22px tall bar spanning project start to target with 1px `line-strong` outline, filled left-to-right in `ink` by `projectProgress().percent`, with `done of total pts` beside it. Expanding a project lists every issue in that project including Backlog items.
- **Workload bar**: horizontal stacked segments in three treatments that stay apart without hue: In progress solid `ink`, In review solid `line-strong`, Todo an outline only (`ground` fill, 1px `status-todo` inset edge). Segments sit 2px apart, the legend shows the same three swatches, and the bar is aligned against a 1px `ink-3` vertical capacity line at 6 pts, with `N of 6 pts` and an `Over by N` chip when open points exceed capacity.
- **New issue dialog**: 480px panel (a bottom sheet under 900px) with Title (required; empty shows "Give the issue a title" in `risk` and marks the field invalid), Team, Status (Todo or In progress), Estimate (1, 2, 3, 5, 8) and Assignee, and a line naming the id it will get (APP-242, RTE-153, FEED-138). Creating adds a cycle issue on day 8 through the same history as a move, so scope, Added and At risk change and Undo takes it out again. Focus is trapped inside; Escape and Cancel return focus to `New issue`.
- **Assignee menu**: the detail pane's Assignee button opens a 240px menu (Unassigned, then the nine people) with the current one checked; choosing one moves its open points between rows on Workload and writes "Kinga Sowa assigned this to Ewa Kamińska, 10:20" in Activity.
- **Comment composer**: a textarea and a `Comment` button that stays disabled while the field is empty; posting appends a comment by Kinga Sowa stamped "9 Dec, 10:20" (Cmd or Ctrl and Enter also post).
- **Toast**: floating `ink` bar at bottom center displaying the latest move, add, new issue or reassignment and an underlined `Undo` button for 6 seconds.

## The data model (`SHUNT` and `Shunt`)

Every figure on the page is computed directly from `state.history.issues` using `Shunt.*`. No count, point total, or percentage is hardcoded in the markup, and the clock never calls `new Date()` (fixed to `SHUNT.now` and `SHUNT.cycle.today`).

Invariants that hold across every state transition:

1. **Group counts and points reconcile with scope**: the four cycle groups (`In progress`, `In review`, `Todo`, `Done`) sum to `summary.scopeCount` and `summary.scopePoints`.
2. **Burn-up agrees with completed and scope**: day 8's completed value equals `summary.donePoints` and its scope value equals `summary.scopePoints`.
3. **Workload agrees with open points**: the sum of open points across all people plus Unassigned equals `summary.openPoints` (the `Left` figure in the strip).
4. **Parent issues never double-count**: a parent carries `points: null`, adds 0 directly to scope, renders no points box, displays its children's sum via `Shunt.estimate`, cannot be moved manually (`Shunt.movable` returns `[]`), and automatically updates its status via `Shunt.parentStatus` whenever a child moves.
5. **At risk is purely computed**: an issue is at risk when it is open in the active cycle and either blocked by an open issue (`RTE-142` blocked by `FEED-131`) or still in `Todo` with 5 points or more and 3 working days or fewer left (`APP-234`).
6. **Undo restores the previous array**: the page keeps `state.history` (`{ issues, previous, event }`, starting from `SHUNT.issues`). Every change is `state.history = Shunt.commit(state.history, result)` and Undo is `state.history = Shunt.undo(state.history)`; it never calls `Shunt.move` in reverse, which would stamp a restored Done issue with today. Moving `RTE-149` (done on day 3) out of Done and undoing brings back the burn-up exactly, days 3 to 8 included, and `invariants.cjs` proves it after every one of the 105 possible changes.

## Responsive behaviour

The list pane never shrinks below `440px` on desktop; the detail pane yields first.

- **1280px and wider** (1440 x 900 target): 216px sidebar, flexible list (>= 440px), docked 520px detail pane open on `RTE-142`, 220px burn-up. Zero page scroll.
- **1100px to 1279px**: sidebar collapses to a 56px icon rail with tooltips and accessible names; detail pane docks at 420px.
- **900px to 1099px** (1024 x 768 target): 56px icon rail stays; detail pane undocks and starts closed (opens as a 420px overlay sheet over a 30% ink scrim when a row is opened); cycle strip keeps all figures with a 160px burn-up.
- **Under 900px**: the top bar is one row (a borderless 48px menu button, the view title, a borderless `All teams` and `New issue` as a 48px ink square with a plus, its words kept as the accessible name) with the tabs below it; the menu opens the sidebar again as a 300px sheet from the left with full labels and 48px rows; tabs scroll horizontally; the cycle strip becomes a 2 x 2 grid of Day, Done, Left and At risk (the top bar already says Cycle 24, and Added rides under Done as "56%, 3 issues added since the start") with a full-width 48px burn-up below; every touch target is at least 48px; detail pane opens full-screen with `Back to list` on one line beside the id (the project crumb is left to Properties), and the risk banner centres its flag on the 48px line the blocker link makes; board columns scroll horizontally with snap at `85vw`; timeline keeps a 128px sticky column with wrapping project names, sticky child rows and the weeks scrolled to Cycle 24; workload stacks figures under each bar. Zero horizontal overflow down to 360px.

## Accessibility

- Single `<h1>` (`Shunt, Cycle 24 for Przesiadka`, visually hidden), skip link to `#main-content`, `<aside>`, `<nav>`, `<header>`, and `<main>` landmarks, `lang="en"`.
- Full keyboard operation: ARIA tabs (ArrowLeft, ArrowRight, Home, End), listbox rows (ArrowUp, ArrowDown, J, K, Enter, S for status menu), board cards (Enter, S), status and assignee menus (1 to 4 on the status menu, ArrowUp, ArrowDown, Home, End, Escape), the New issue dialog (focus trapped, Escape), and Escape returning focus to the opener or list.
- Visible 2px `ink` focus ring with 2px offset on every interactive control (`on-ink` ring inside the dark toast).
- One `aria-live="polite"` region announces every status move, cycle addition, copy action, and undo with updated completed points and at-risk count.
- Colour is never the sole indicator: status track glyphs vary by cell fill count and pair with text labels; workload bar segments are separated by 2px white gaps and described in row accessible text; burn-up days have focusable controls and a full text alternative.

## Do and don't

- **Do** keep every figure computed from `state.history.issues` through `Shunt.*`. **Don't** type counts, point totals, or percentages into static markup.
- **Do** reserve `#0B6BCB` strictly for links and the selected row's 3px left bar. **Don't** colour buttons, active tabs, focus rings, or chart lines blue.
- **Do** keep status colours inside the four-cell track glyph and set status words in `ink-2`. **Don't** add green, grey, or purple status pills.
- **Do** name integrations by their job (`Source control`, `1 linked change, in review`). **Don't** add code host, chat, cloud, or real company names or logos.
- **Do** keep surfaces flat with hairline borders. **Don't** add dark mode by default, violet, gradients, glass blur, glow, emoji, photographs, or KPI card rows.

## Tells

| The generated version would have | Shunt has instead, and why |
|---|---|
| Dark graphite with a violet accent | White and ink, no brand hue; one blue for links, because the work is the colour |
| A glowing kanban as the first view | A grouped list with the issue open beside it: this is how a lead reads a cycle on day 8 |
| Four KPI cards (Open, In progress, Done, Velocity) | One strip that reads as a sentence: Day 8 of 10, Done 57 of 101 pts, Left 44 pts, Added 3 issues since the start, At risk 2, a small burn-up |
| Exclamation marks or signal bars for priority | A railway signal post with two lamps, lit only for Urgent and High |
| "Fix bug", "Update UI" | "Timetable import drops trips that cross midnight", with a description that says 24:10 |
| Every status a coloured pill | A four-cell track glyph and the word in ink-2 |
| A cycle that is on track | Two issues at risk with their reasons, one carried over, one blocked by another team, one person over capacity |
| Sub-issues as a checklist that adds points twice | A parent whose estimate and status come from its children |
| Integrations shown as a row of logos | "Source control" and "1 linked change, in review" in words |
