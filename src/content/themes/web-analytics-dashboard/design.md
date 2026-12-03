---
version: alpha
name: Web Analytics Dashboard
description: The overview screen of Plover, a privacy-first web analytics product, measuring mapleshift.example, a shift scheduling app for restaurants and cafes. Dark first, near-black with a blue cast, one amber accent for data and selection, a grey comparison period, and figures that reconcile across every card.

colors:
  bg: "#0A0D13"
  on-bg: "#E7EBF1"
  surface: "#10141C"
  on-surface: "#E7EBF1"
  surface-2: "#141924"
  on-surface-2: "#E7EBF1"
  surface-3: "#1A2030"
  on-surface-3: "#A7B0BF"
  line: "#1E2531"
  line-strong: "#2A3342"
  ink: "#E7EBF1"
  ink-2: "#A7B0BF"
  ink-3: "#828DA0"
  accent: "#F2B33D"
  accent-ink: "#F4BF5E"
  accent-soft: "#2A2212"
  on-accent-soft: "#F4BF5E"
  accent-fill: "#F2B33D"
  on-accent-fill: "#191104"
  series-2: "#5F6A7D"
  cat-2: "#A27A35"
  pos: "#4CC38A"
  pos-soft: "#0F251B"
  on-pos-soft: "#5BD198"
  neg: "#F2776C"
  neg-soft: "#2C1618"
  on-neg-soft: "#F58A80"

typography:
  page-title:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.012em
  kpi-value:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 32px
    letterSpacing: -0.02em
    fontFeature: tabular-nums
  figure:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 28px
    letterSpacing: -0.015em
    fontFeature: tabular-nums
  realtime-number:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.01em
  card-title:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0
  body:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0
  small:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0
  caption:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0
  label:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.06em
    textTransform: uppercase
  path:
    fontFamily: "IBM Plex Mono, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0
  keycap:
    fontFamily: "IBM Plex Mono, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 11px
    letterSpacing: 0
  axis:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 14px
    letterSpacing: 0
    fontFeature: tabular-nums

rounded:
  xs: 4px
  sm: 6px
  md: 8px
  card: 12px
  pill: 999px

spacing:
  gutter: 28px
  gap: 16px
  card-pad: 20px
  cell-pad: 12px
  mobile-gutter: 16px
  mobile-gap: 12px
  mobile-card-pad: 16px

layout:
  sidebar-w: 252px
  sidebar-rail: 68px
  topbar-h: 60px
  canvas-max: 1680px
  drawer-w: 520px
  chart-h: 300px
  sidebar-drawer-below: 1024px
  single-column-below: 768px
  kpi-two-up-below: 640px

components:
  button-primary:
    backgroundColor: "{colors.accent-fill}"
    textColor: "{colors.on-accent-fill}"
    typography: "{typography.small}"
    rounded: "{rounded.md}"
    height: 34px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.line-strong}"
    rounded: "{rounded.md}"
    height: 34px
  card:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.line}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-pad}"
  kpi-tab-selected:
    backgroundColor: "{colors.surface-2}"
    topRule: "{colors.accent}"
    sparkline: "{colors.accent}"
  kpi-tab:
    backgroundColor: "{colors.surface}"
    sparkline: "{colors.series-2}"
  delta-good:
    backgroundColor: "{colors.pos-soft}"
    textColor: "{colors.on-pos-soft}"
    rounded: "{rounded.pill}"
    height: 20px
  delta-bad:
    backgroundColor: "{colors.neg-soft}"
    textColor: "{colors.on-neg-soft}"
    rounded: "{rounded.pill}"
    height: 20px
  rank-bar:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    rowHeight: 32px
  nav-item-current:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink}"
    iconColor: "{colors.accent}"
    borderColor: "{colors.line}"
    rounded: "{rounded.md}"
    height: 34px
  table-row:
    backgroundColor: "{colors.surface}"
    hoverBackground: "{colors.surface-2}"
    dividerColor: "{colors.line}"
    rowHeight: 48px
  chart-line-current:
    stroke: "{colors.accent}"
    width: 2px
  chart-line-previous:
    stroke: "{colors.series-2}"
    width: 1.5px
    dash: 4 4
  note-pin:
    size: 26px
    ring: "{colors.line-strong}"
    activeRing: "{colors.accent}"
  menu:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.line-strong}"
    rounded: 10px
  drawer:
    backgroundColor: "{colors.surface}"
    width: "{layout.drawer-w}"
  focus-ring:
    color: "{colors.accent}"
    width: 2px
    offset: 2px
---

# design.md: Plover, web analytics overview

This file explains the analytics dashboard theme: what it is for, why its values are what they are, and how to change it without losing what makes it work. `index.html` is the whole product in one file; `components.html` shows every component on one sheet with the same tokens and class names. The front matter above is normative and equals the CSS custom properties in `index.html` for dark mode, which is the default. The light values are in the colour section.

## Intent

Plover is a cookieless analytics product for a content and SaaS team. The screen answers the three questions a growth lead asks every morning: is traffic up against last period, where did it come from, and did it turn into signups. Everything on the overview is a view of one data set, so the visitors in the KPI strip equal the first funnel step, the channel rows add up to the visits total, and the page rows add up to the pageviews total. Nothing is decoration.

The measured site is Mapleshift, an invented shift scheduling app for restaurants and cafes, with a marketing site and a journal. A second site in the switcher, the help center, has its own funnel (searches to support chats), so a buyer can see the theme hold a different story.

What makes this theme its own:

- Team notes are pinned to the timeline under the main chart as small portraits. Hover or focus one and the tooltip carries the note: "Shift swaps launch", "Thanksgiving, nothing is broken". Analytics without context is where most dashboards stop.
- A live presence stack in the top bar ("2 viewing") and a realtime strip that ticks every five seconds make the page feel shared and current without any network.
- Bounce rate is lower-is-better and moves in points, not percent, and its chip turns red when it rises.

## Colour

Dark first: a near-black ground with a blue cast (`bg` #0A0D13) and three raised surfaces, each a small step apart, so cards read by tone and a 1px inset line rather than by shadow. Ink comes in three weights; even the faintest, `ink-3`, measures 4.85:1 on `surface-3`, the worst surface it sits on.

One accent, amber. It marks data (this period's line, bars, the funnel fill, ranked bars at low strength) and state (the selected KPI, the current nav icon, the focus ring). The only amber fill is the primary button, `accent-fill` with very dark `on-accent-fill` text (10.05:1). Everything else that is clickable stays neutral, so amber never has to compete with itself. The comparison period is always `series-2`, a mid grey, dashed in lines and pale in bars.

`pos` and `neg` appear only in the change chips, on their soft grounds. Device segments use `accent`, `cat-2` and `series-2`, each with a text label and value beside it, so the colours never carry meaning alone.

Light mode, applied with `data-theme="light"` on the root:

| Token | Light | Notes |
|---|---|---|
| bg | "#F3F5F8" | |
| surface | "#FFFFFF" | |
| surface-2 | "#F8F9FB" | |
| surface-3 | "#EDF0F4" | |
| line | "#E2E6EC" | |
| line-strong | "#CFD5DE" | |
| ink | "#111620" | |
| ink-2 | "#475264" | |
| ink-3 | "#5C6779" | 5.00:1 on surface-3 |
| accent | "#B56A00" | darker amber so the line and focus ring keep 4.18:1 on white |
| accent-ink | "#8F5300" | |
| accent-soft | "#FCF0DB" | |
| on-accent-soft | "#7F4900" | |
| accent-fill | "#F2B33D" | the button keeps the same amber in both modes |
| on-accent-fill | "#191104" | |
| series-2 | "#858FA0" | 3.26:1 on white |
| cat-2 | "#6B4410" | |
| pos | "#15794A" | |
| pos-soft | "#E5F4EC" | |
| on-pos-soft | "#13693F" | |
| neg | "#BF2D22" | |
| neg-soft | "#FCEBE9" | |
| on-neg-soft | "#AE281E" | |

Measured contrast, rendered page, every visible text element on all four views: dark lowest 4.77:1 (a share figure on a ranked bar), light lowest 5.00:1. Chart marks against the card: this period line 9.91:1 dark and 4.18:1 light, previous period line 3.38:1 and 3.26:1, axis text 5.50:1 and 5.72:1.

## Typography

IBM Plex Sans in 400, 500 and 600 for everything people read. It is a grotesque with real character in its numerals, and every number on the page uses tabular figures so columns of values line up and a ticking realtime count does not jitter. KPI values are 500, not 600: large figures in a heavy weight look shouted on a dark ground.

IBM Plex Mono in 400 and 500 is reserved for things that are literally code or keys: page paths, campaign tags, keycaps and the tracking snippet. Paths in mono make `/journal/fair-rota-guide` scannable as an address, distinct from its title above it.

Uppercase is used only for the 11px group labels (nav groups, ranked list headers, palette groups), tracked at 0.06em.

## Layout

A 252px sidebar and a 60px sticky top bar frame a canvas capped at 1680px. The overview reads top to bottom in the order of the morning questions:

1. Page head: one h1 that names the view, the period line, then Compare, Export CSV and Share view.
2. Realtime strip: visitors now, a 30 minute bar sparkline, today so far, the busiest pages right now.
3. KPI strip: six tabs. The selected one drives the main chart.
4. Main chart (8 of 12 columns) beside Sources (4).
5. Top pages table (8) beside Countries (4).
6. Signups bars, the funnel and Devices, a third each.

The sidebar has three groups, and each item does something real. Site holds Overview, Pages, Sources and Funnel; these switch in-page views by hash, with `aria-current`. Live holds Realtime, which opens a drawer. Workspace holds Team and Site settings, both drawers. The workspace header is a site switcher; the footer holds plan usage, the privacy promise and the account menu with theme choice.

## Elevation and shape

Flat. Cards are `surface` with an inset 1px `line`; there is no card shadow in either mode. Only floating layers (menus, tooltip, palette, drawer) get `shadow-pop`, a soft drop plus a 1px ring, so they read as above the page. Radii: 12px cards, 8px controls, 6px chips and bars, 4px keycaps and section tags, pills for change chips and the live count.

## Motion

Short and functional. Hover colour changes take 140ms. Drawers slide 16px and fade in 240ms. Ranked bars, funnel fills and device segments ease to their new widths in 400ms when the range changes, so the eye can follow what moved. The realtime dot pings every 2.4s. New rows in the realtime feed flash `accent-soft` once. With `prefers-reduced-motion`, every animation and transition is switched off.

## Imagery

Photographs are people only, as team avatars. They appear in the first viewport (note pins under the chart, the presence stack, the Team nav item, the account button) because the people behind the numbers are part of the story.

Shot list, if you replace them:

- Five head and shoulders portraits, one person each, looking at or near the camera.
- Neutral or softly blurred backgrounds; no props near the face.
- A mix of ages and appearances that could plausibly be one small growth team.
- Cropped square to the face with some shoulder, exported at 160 x 160 WebP. They display at 20 to 36px, so the face must fill the frame.

Never place text on a photograph in this theme. Never use a portrait for an invented customer review or testimonial.

## Data

All figures come from a seeded daily series in the page script (730 days ending yesterday, Wednesday, December 2, 2026). Each day is split into channels, campaigns, countries, devices and pages with a largest-remainder split, so breakdowns add up exactly to their totals for any range. Visitors are counted once per day because the visitor identifier rotates at midnight, so a range's visitors are the sum of daily visitors; the Pages table says why its visitors column is not summed. The funnel is visitors, then visitors of /pricing, then visitors of /signup, then signups, and never grows. The usage meter adds both sites' pageviews since the billing month began on November 19.

To use real data, replace `buildSite` with a loader that fills the same arrays (`day`, `ch`, `camp`, `geo`, `dev`, `pg`); every card reads only through `aggregate`.

## Components

- KPI tabs: a `role="tablist"` with roving tabindex; arrows, Home and End move the selection, and the chart follows. Sparklines are grey except the selected one.
- Main chart: monotone cubic area for this period, dashed grey line for the previous one, nice y ticks. It is focusable: arrows move a day (or a week on 12 months), Page Up and Page Down move seven, Home and End jump, and a polite live region reads the day, both values and the change. Pointer hover shows the same tooltip.
- Note pins: buttons with the note in their label. Pins closer than 18px stack like an avatar group.
- Sources: segmented tabs for channels and campaigns; ranked rows with a soft amber bar behind the text.
- Pages table: sortable headers with `aria-sort`, a filter field with an empty state and a clear action, and a button in each row that opens the page drawer (KPIs, a daily chart with its own keyboard tooltip, entries by channel).
- Drawer: one dialog reused for page detail, realtime, team and settings. Focus moves in, is trapped, and returns to the opener on Escape, the close button or the scrim.
- Command palette: Ctrl K or Cmd K, or `/`. Views, drawers, ranges, compare, export, share, site switch, theme and a search across pages.
- Menus: site switcher, range, theme and account, with arrow keys, Home, End, Escape and focus return.
- Toast: one polite status line for copy, export, theme and invite actions.

## Responsive behaviour

- Below 1280px: KPIs go to three columns, the main chart and the table take the full width, side cards go to half width, Devices goes full width; the breadcrumb drops its first item and the presence label hides.
- Below 1024px: the sidebar becomes an off-canvas drawer opened from the top bar, with a scrim and a focus trap; the collapse toggle gives way to a menu button.
- Below 768px: everything stacks to one column, the search button becomes an icon, the range label hides, head actions share the row, the realtime strip wraps.
- Below 640px: KPIs go two-up, the table drops bounce rate and time on page, and paths truncate.

Checked with no horizontal overflow at 360, 768, 1024, 1100, 1279, 1280 and 1440.

## Accessibility

- A skip link is the first tab stop and moves focus to `main`. There is one h1; it names the current view and takes focus on view change.
- Landmarks: `aside` for the sidebar, `header` for the top bar, two `nav` elements (primary and breadcrumb), `main`.
- Every control is reachable by keyboard with a visible 2px amber focus ring. Charts are focusable with a text summary as their label and a live region for the value under the cursor.
- Colour is never the only signal: change chips carry an arrow and screen reader text, the comparison line is dashed, device segments are labelled.
- Contrast is measured on the rendered page in both modes; see the colour section.
- The theme choice is applied before first paint from `localStorage` (`plover-theme`: light, dark or system), and System follows the operating system live.

## Do and don't

Do:

- Keep amber for data, selection and the one primary action. A second accent will flatten the hierarchy.
- Keep the comparison period grey and dashed everywhere it appears.
- Keep every figure derived from the same series so totals reconcile; a dashboard whose cards disagree loses trust at first glance.
- Write numbers with real precision (39,068, not 39k) in tables and KPIs; compact forms are for axes only.

Don't:

- Don't add glow, glass, gradients behind cards or a purple tint to the dark ground.
- Don't use the mono face for prose or headings.
- Don't put text on the portraits, or use them for anyone but the team.
- Don't hide the privacy promise; for this product it is a feature, not small print.
