---
version: alpha
name: Bellows
description: "A CRM pipeline board where attention is heat. Deals touched today glow ember, neglected ones cool to slate until someone warms them again."

colors:
  ground: "#151210"
  on-ground: "#F4EDE4"
  panel: "#1C1815"
  on-panel: "#F4EDE4"
  raised: "#27211C"
  on-raised: "#F4EDE4"
  muted: "#B3A79A"
  faint: "#8F8478"
  hairline: "#3A312A"
  control-border: "#7A6D62"
  ember: "#FF7A2F"
  on-ember: "#1E0E04"
  ember-hover: "#FF9152"
  heat-hot: "#3A2418"
  on-heat-hot: "#F4EDE4"
  heat-warm: "#30231A"
  on-heat-warm: "#F4EDE4"
  heat-tepid: "#262019"
  on-heat-tepid: "#E6DED4"
  heat-cool: "#1F1E20"
  on-heat-cool: "#D5D3D6"
  heat-cold: "#1A1B1F"
  on-heat-cold: "#B9BCC6"
  bar-hot: "#FF7A2F"
  bar-warm: "#F2A65A"
  bar-tepid: "#B9AA98"
  bar-cool: "#8FA3BF"
  bar-cold: "#7F9BD1"
  muted-on-heat-hot: "#D3BBAA"
  muted-on-heat-warm: "#C9B6A5"
  muted-on-heat-tepid: "#B5AA9D"
  muted-on-heat-cool: "#A6A7AE"
  muted-on-heat-cold: "#9195A1"
  won: "#7FD6A2"
  lost: "#F08A7B"

typography:
  forecast:
    fontFamily: "\"Bricolage Grotesque\", \"Arial Narrow\", sans-serif"
    fontSize: 44px
    fontWeight: 800
    lineHeight: 1
    letterSpacing: -0.01em
  title:
    fontFamily: "\"Bricolage Grotesque\", \"Arial Narrow\", sans-serif"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.01em
  drawer-title:
    fontFamily: "\"Bricolage Grotesque\", \"Arial Narrow\", sans-serif"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: 0em
  heading:
    fontFamily: "\"Bricolage Grotesque\", \"Arial Narrow\", sans-serif"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0em
  column-sum:
    fontFamily: "\"Bricolage Grotesque\", \"Arial Narrow\", sans-serif"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0em
  amount:
    fontFamily: "\"Bricolage Grotesque\", \"Arial Narrow\", sans-serif"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: 0em
  card-title:
    fontFamily: "Figtree, \"Segoe UI\", sans-serif"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0em
  body:
    fontFamily: "Figtree, \"Segoe UI\", sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0em
  scope:
    fontFamily: "Figtree, \"Segoe UI\", sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0em
  chip:
    fontFamily: "Figtree, \"Segoe UI\", sans-serif"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: 0em
  initials:
    fontFamily: "Figtree, \"Segoe UI\", sans-serif"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: 0.02em

rounded:
  card: 14px
  column: 20px
  pill: 999px
  inner: 10px
  seg: 4px
  tick: 3px

spacing:
  card-gap: 12px
  gutter: 16px
  panel-pad: 24px
  sp-1: 4px
  sp-2: 8px
  sp-3: 12px
  sp-4: 16px
  sp-5: 20px
  sp-6: 24px
  sp-8: 32px

layout:
  rail: 56px
  side-panel: 320px
  drawer: 440px
  new-deal-sheet: 364px
  topbar: 56px
  control: 40px
  chip: 32px
  forecast-bar: 24px
  heat-bar: 4px
  tab-bar: 60px
  table-row: 52px
  table-min: 860px
  snap-column: "min(86vw, 300px)"
  breakpoint-owners-wrap: 1360px
  breakpoint-side-below: 1280px
  breakpoint-board-scroller: 1024px
  breakpoint-mobile: 720px

motion:
  quick: 200ms
  soft: 300ms
  warm: 900ms
  easing: "cubic-bezier(0.2, 0.7, 0.2, 1)"
  reduced: 0ms

elevation:
  glow-hot: "0 0 30px -4px rgba(255, 122, 47, 0.6)"
  glow-bar: "0 0 10px rgba(255, 122, 47, 0.7)"
  glow-flare: "0 0 44px -2px rgba(255, 122, 47, 0.8)"
  shadow-float: "0 20px 44px -14px rgba(0, 0, 0, 0.75), 0 3px 8px rgba(0, 0, 0, 0.45)"
  backdrop: "rgba(12, 9, 7, 0.64)"

components:
  button-primary:
    backgroundColor: "{colors.ember}"
    textColor: "{colors.on-ember}"
    typography: "{typography.body}"
    fontWeight: 600
    rounded: "{rounded.pill}"
    height: 40px
    paddingInline: "{spacing.sp-5}"
  button-primary-hover:
    backgroundColor: "{colors.ember-hover}"
  button-quiet:
    backgroundColor: transparent
    textColor: "{colors.on-panel}"
    borderColor: "{colors.control-border}"
    rounded: "{rounded.pill}"
    height: 40px
  button-touch:
    backgroundColor: transparent
    textColor: "{colors.ember}"
    borderColor: "{colors.ember}"
    typography: "{typography.scope}"
    fontWeight: 600
    rounded: "{rounded.pill}"
    height: 32px
  button-touch-hover:
    backgroundColor: "{colors.ember}"
    textColor: "{colors.on-ember}"
  owner-chip:
    textColor: "{colors.muted}"
    borderColor: "{colors.control-border}"
    typography: "{typography.scope}"
    rounded: "{rounded.pill}"
    height: 32px
  owner-chip-selected:
    backgroundColor: "{colors.hairline}"
    textColor: "{colors.on-ground}"
    borderColor: "{colors.on-ground}"
  view-switch:
    borderColor: "{colors.control-border}"
    rounded: "{rounded.pill}"
    height: 40px
  view-switch-tab-selected:
    backgroundColor: "{colors.hairline}"
    textColor: "{colors.on-ground}"
  column:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.on-panel}"
    rounded: "{rounded.column}"
    padding: "{spacing.sp-2}"
    gap: "{spacing.card-gap}"
  deal-card-hot:
    backgroundColor: "{colors.heat-hot}"
    textColor: "{colors.on-heat-hot}"
    quietTextColor: "{colors.muted-on-heat-hot}"
    barColor: "{colors.bar-hot}"
    barLevel: "100%"
    edge: "rgba(255, 122, 47, 0.62)"
    glow: "{elevation.glow-hot}"
    rounded: "{rounded.card}"
    padding: "{spacing.sp-3}"
  deal-card-warm:
    backgroundColor: "{colors.heat-warm}"
    textColor: "{colors.on-heat-warm}"
    quietTextColor: "{colors.muted-on-heat-warm}"
    barColor: "{colors.bar-warm}"
    barLevel: "80%"
    edge: "rgba(242, 166, 90, 0.26)"
  deal-card-tepid:
    backgroundColor: "{colors.heat-tepid}"
    textColor: "{colors.on-heat-tepid}"
    quietTextColor: "{colors.muted-on-heat-tepid}"
    barColor: "{colors.bar-tepid}"
    barLevel: "60%"
    edge: "rgba(185, 170, 152, 0.14)"
  deal-card-cool:
    backgroundColor: "{colors.heat-cool}"
    textColor: "{colors.on-heat-cool}"
    quietTextColor: "{colors.muted-on-heat-cool}"
    barColor: "{colors.bar-cool}"
    barLevel: "40%"
    edge: "rgba(143, 163, 191, 0.16)"
  deal-card-cold:
    backgroundColor: "{colors.heat-cold}"
    textColor: "{colors.on-heat-cold}"
    quietTextColor: "{colors.muted-on-heat-cold}"
    barColor: "{colors.bar-cold}"
    barLevel: "20%"
    edge: "rgba(127, 155, 209, 0.3)"
  touch-stamp-hot:
    backgroundColor: "{colors.ember}"
    textColor: "{colors.on-ember}"
    typography: "{typography.chip}"
    fontWeight: 600
    rounded: "{rounded.pill}"
  forecast-bar:
    wonFill: "{colors.ember}"
    weightedFill: "ember hatch on rgba(255, 122, 47, 0.2)"
    gapBorder: "{colors.control-border}"
    height: 24px
    rounded: "{rounded.pill}"
    segmentRounded: "{rounded.seg}"
  won-pill:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.muted}"
    borderColor: "{colors.control-border}"
    dotColor: "{colors.won}"
    rounded: "{rounded.pill}"
    height: 32px
  move-menu:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.on-raised}"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.card}"
    itemRounded: "{rounded.inner}"
    itemHeight: 36px
    shadow: "{elevation.shadow-float}"
  drawer:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.on-panel}"
    rounded: "{rounded.column}"
    width: 440px
    padding: "{spacing.panel-pad}"
    shadow: "{elevation.shadow-float}"
  input-field:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.on-ground}"
    borderColor: "{colors.control-border}"
    placeholderColor: "{colors.faint}"
    typography: "{typography.body}"
    rounded: "{rounded.card}"
    height: 40px
  input-field-error:
    borderColor: "{colors.lost}"
    messageColor: "{colors.lost}"
  focus-ring:
    color: "{colors.ember}"
    width: 2px
    offset: 2px
---

# design.md: Bellows

> This file is the source of truth for the theme. The tokens above are normative and equal the CSS custom
> properties on `:root` in `index.html`. The prose explains why the values exist, so the idea survives when
> the screen is rebuilt in another stack.

How token names map to CSS: a colour token has the same name as its custom property (`ember` is `--ember`,
`on-heat-cold` is `--on-heat-cold`). A `typography` entry sets its size in `--fs-<name>` (`--fs-forecast`).
A `rounded` entry is `--r-<name>` (`--r-card`). `spacing`, `motion` and `elevation` entries keep their names
(`--card-gap`, `--sp-3`, `--dur-warm`, `--glow-hot`).

## Overview

Bellows is a CRM for a small sales team. The screen is the pipeline of Wrenfield Telemetry, a company that
sells cold-chain sensors, on Thursday 3 December 2026, week 10 of 13 in the fourth quarter.

The idea is one sentence: **attention is heat**. A deal someone touched today glows ember. A deal nobody has
touched cools, step by step, to a dark slate. Logging a call, an email or a note warms it again. The board
does not need a "stale deals" report, because staleness is the first thing the eye sees.

Two rules carry the whole design:

1. **Stage is position.** The five columns are Discovery, Site survey, Pilot, Proposal and Negotiation. A
   card's column says where the deal is, so stage never gets a colour.
2. **Heat is colour, and nothing else gets a colour.** Surface, left bar and time stamp all run on one scale
   from ember to slate. The only other hues are green for won and coral for lost or overdue, and both are
   outcomes, not decoration.

**Personality**: warm, attentive, unhurried, a little physical. It should feel like a room with a stove in
it, not a control room.

**It is not**: a blue-black or violet dark mode, neon, glass, a board with rainbow column headers, a
dashboard of KPI cards. Cold is slate blue, never red.

### Who uses it and what they ask

Account executives and a sales lead. They open it several times a day and ask, in this order:

1. What is alive right now? (the ember cards)
2. What is going dark? (the one slate card, and the "Going cold" panel)
3. Will we make the quarter? (the forecast strip)
4. What do I owe someone today? (tasks due)

### Heat model

Heat is derived from the hours since the last touch. It is never stored.

| Level | Rule | Surface | Bar | Bar fill | Stamp example |
|---|---|---|---|---|---|
| Hot | touched today | `heat-hot` | `bar-hot` | 100% | "40m ago" |
| Warm | 1 day | `heat-warm` | `bar-warm` | 80% | "1d ago" |
| Tepid | 2 to 3 days | `heat-tepid` | `bar-tepid` | 60% | "2d ago" |
| Cool | 4 to 6 days | `heat-cool` | `bar-cool` | 40% | "4d ago" |
| Cold | 7 days or more | `heat-cold` | `bar-cold` | 20% | "9d ago" |

The team's limit is 7 days. A deal past it says so in words ("2d over limit"). The "Going cold" panel lists
every cool and cold deal, coldest first.

A touch is a call, an email or a note. Moving a deal to another stage also counts as a touch, because a
stage change is attention paid: the card warms to hot and the timeline records the move. Reordering a card
inside its own column is housekeeping and does not warm it.

## Colors

All pairs below were measured (WCAG 2 contrast ratio).

### Ground and structure

| Token | Hex | Use | Measured |
|---|---|---|---|
| `ground` | `#151210` | page, rail, input fields | |
| `on-ground` | `#F4EDE4` | text on the ground | 16.1:1 |
| `panel` | `#1C1815` | columns, forecast strip, side panel, drawer | |
| `on-panel` | `#F4EDE4` | text on panels | 15.2:1 |
| `raised` | `#27211C` | menu, hover fill, timeline icon discs | |
| `on-raised` | `#F4EDE4` | text on raised surfaces | 13.7:1 |
| `muted` | `#B3A79A` | secondary text | 7.9:1 on ground, 7.5:1 on panel, 6.8:1 on raised |
| `faint` | `#8F8478` | time stamps, footnotes, placeholders | 5.1:1 on ground, 4.8:1 on panel |
| `hairline` | `#3A312A` | dividers, and the fill of a selected chip | decorative; `on-ground` on it is 10.9:1 |
| `control-border` | `#7A6D62` | borders of inputs, chips and pills | 3.7:1 on ground, 3.5:1 on panel, 3.2:1 on raised |

`faint` is 4.35:1 on `raised`, so it is never used there, and never on a heat surface.

### Ember

| Token | Hex | Use | Measured |
|---|---|---|---|
| `ember` | `#FF7A2F` | primary button, focus ring, hot | 7.2:1 on ground, 6.8:1 on panel |
| `on-ember` | `#1E0E04` | text on ember | 7.2:1 |
| `ember-hover` | `#FF9152` | hover of the primary button | `on-ember` on it is 8.4:1 |

Ember is the one accent. It means "act here" (the primary button) and "alive" (hot). Those are the same
message on this screen: the thing to do is to keep deals warm.

Two translucent ember tints exist as custom properties and are not in the token sheet because they are not
solid colours: `--ember-wash` (`rgba(255, 122, 47, 0.2)`, behind the hatch of the weighted forecast segment)
and `--ember-haze` (`rgba(255, 122, 47, 0.22)`, the radial warmth inside a hot card). `--track`
(`rgba(244, 237, 228, 0.1)`) is the empty part of a heat bar and the fill of initials pills.

### The heat scale

| Level | Surface | Text (`on-`) | Quiet text (`muted-on-`) | Bar | Edge line |
|---|---|---|---|---|---|
| Hot | `#3A2418` | `#F4EDE4` 12.5:1 | `#D3BBAA` 7.9:1 | `#FF7A2F` 5.6:1 | `rgba(255, 122, 47, 0.62)` |
| Warm | `#30231A` | `#F4EDE4` 13.1:1 | `#C9B6A5` 7.8:1 | `#F2A65A` 7.5:1 | `rgba(242, 166, 90, 0.26)` |
| Tepid | `#262019` | `#E6DED4` 12.1:1 | `#B5AA9D` 7.1:1 | `#B9AA98` 7.1:1 | `rgba(185, 170, 152, 0.14)` |
| Cool | `#1F1E20` | `#D5D3D6` 11.2:1 | `#A6A7AE` 6.9:1 | `#8FA3BF` 6.5:1 | `rgba(143, 163, 191, 0.16)` |
| Cold | `#1A1B1F` | `#B9BCC6` 9.1:1 | `#9195A1` 5.8:1 | `#7F9BD1` 6.2:1 | `rgba(127, 155, 209, 0.3)` |

Notes on the scale:

- The surface loses warmth and light together, and the text dims with it. A cold card is not only bluer, it
  is quieter. That is what lets a hot and a cold card be told apart in a 300px thumbnail.
- The bar colour is also the colour of the time stamp on warm to cold cards, so it has to pass as text. Each
  bar is 5.5:1 or more on its own surface.
- On a hot card the stamp is a solid ember pill with `on-ember` text (7.2:1). It is the only filled chip on
  the board.
- The edge lines are `--edge-hot` to `--edge-cold`. The cold edge is stronger than the cool one on purpose:
  a cold card should look outlined in frost, not merely faded.
- `control-border` is under 3:1 on the hot surface (2.9:1). Controls that sit on a heat surface take the
  surface's quiet text colour as their border and icon colour instead.
- The focus ring (ember) is 5.6:1 to 6.6:1 on the five heat surfaces.

### Outcomes

| Token | Hex | Use | Measured |
|---|---|---|---|
| `won` | `#7FD6A2` | the dot on the won pill, won amounts, "over target" | 10.1:1 on panel |
| `lost` | `#F08A7B` | overdue tasks, form errors, lost deals | 7.2:1 on panel, 6.5:1 on raised |

Green appears only where money has landed. The won segment of the forecast bar stays ember, because the bar
is one object in one family (solid for won, hatched for weighted, dashed outline for the gap). The figure
turns green only when the forecast passes the target.

## Typography

Two families, one Google Fonts request, `display=swap`:

`family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,300..800&family=Figtree:wght@400..700`

- **Bricolage Grotesque** (variable: optical size, width 75 to 100, weight) for titles and money. Fallback
  `"Arial Narrow", sans-serif`, which keeps the condensed figures narrow if the font is blocked.
- **Figtree** for everything else. Fallback `"Segoe UI", sans-serif`.

| Entry | Face | Size / line | Weight | Width | Used for |
|---|---|---|---|---|---|
| `forecast` | Bricolage | 44 / 1 | 800 | 80% | the forecast figure |
| `title` | Bricolage | 28 / 1.1 | 700 | 92% | "Pipeline"; the drawer amount uses this size at 80% width |
| `drawer-title` | Bricolage | 22 / 1.15 | 700 | 92% | company name in the drawer |
| `heading` | Bricolage | 18 / 1.2 | 600 | 92% | "Going cold", "Tasks due", heat state |
| `column-sum` | Bricolage | 18 / 1.2 | 600 | 85% | column sums |
| `amount` | Bricolage | 18 / 1 | 600 | 85% | card amounts, forecast parts |
| `card-title` | Figtree | 15 / 1.3 | 600 | | company on a card |
| `body` | Figtree | 14 / 1.45 | 400 | | body, buttons at 600, column names at 600 |
| `scope` | Figtree | 13 / 1.4 | 400 | | deal scope, chips at 500, table cells |
| `chip` | Figtree | 12 / 1.2 | 500 | | stamps at 600, close dates, legends, footnotes |
| `initials` | Figtree | 11 / 1 | 600 | | initials in pills |

Width is set with `font-stretch` from three tokens: `--wdth-forecast: 80%`, `--wdth-money: 85%` and
`--wdth-title: 92%`.

**The gesture: money.** Every amount is condensed Bricolage with the currency sign at 60% of the size and
raised to the cap height (`font-size: 0.6em; vertical-align: 0.5em`). It makes a column of sums read as
figures first and as dollars second, and it is the one typographic habit that should survive any rebuild.

Tabular figures are used only in the table view, where digits stack in columns. Figures on cards, in column
heads and in the forecast strip stay proportional.

There are no uppercase tracked labels anywhere. Small headings ("Stage", "Details", "Activity") are 13px
Figtree at 600 in `muted`.

## Layout

```
+----+----------------------------------------------------------------+
|rail| top bar: Bellows | Wrenfield Telemetry        date, week ticks  |
| 56 | Pipeline + summary | owner chips | Board/Table | + Deal         |
|    | forecast strip: figure | won ... weighted ... gap               |
|    | heat legend                       won pill                     |
|    | +------+------+------+------+------+  +----------------------+ |
|    | | Disc | Site | Pilot| Prop | Nego |  | Going cold       320 | |
|    | | cards| cards| cards| cards| cards|  | Tasks due            | |
|    | +------+------+------+------+------+  +----------------------+ |
+----+----------------------------------------------------------------+
```

- **Rail**, 56px, sticky, full height: brand mark, Home, Deals (current), Contacts, Tasks, Reports, and the
  signed-in rep's initials at the foot. Only Deals is built; the others are plain links.
- **Page padding** is `panel-pad` (24px), dropping to `gutter` (16px) under 720px.
- **Top bar**, 56px: wordmark, workspace, and the date line. The date line ends in 13 ticks, 10 filled, one
  per week of the quarter. It is the only place the calendar is drawn.
- **Title bar**: the H1 with a one-line summary (open deals, total, weighted), the owner chips, the view
  switch and the primary action.
- **Forecast strip**: one panel. The figure sits left, the bar takes the rest. Each part label sits directly
  above its own segment because labels and segments share the same flex ratios.
- **Board**: five equal columns with `gutter` (16px) between them and `card-gap` (12px) between cards. A
  column has 8px of padding, so a card sits 8px inside a 20px radius. Columns run to the bottom of the
  viewport, so an empty stage still reads as a place to drop into.
- **Side panel**, 320px: "Going cold" and then "Tasks due".

Spacing is an 8px grid with a 4px half step (`sp-1` to `sp-8`). Three spacings are named by use because
they define the board's rhythm: `card-gap`, `gutter`, `panel-pad`.

Running text (timeline notes) is capped at 60 characters a line.

## Elevation & Depth

Depth comes from three stacked tones, not from shadows: `ground`, then `panel`, then a heat surface or
`raised`. Nothing that rests on the page casts a shadow.

- **Glow is reserved for hot.** A hot card has a 1px ember inner line (`--edge-hot`), a radial ember haze
  inside it (`--ember-haze`) and a faint outer bloom (`glow-hot`). Its bar has its own small glow
  (`glow-bar`). The glow is still. Nothing pulses.
- **A shadow means "this floats".** Only the move menu, the drawer, the new-deal sheet and a card being
  dragged use `shadow-float`. The dragged card also tilts 2 degrees.
- **The backdrop** behind the drawer and sheet is `backdrop`, a warm near-black at 64%. There is no blur.

## Shapes

| Token | Value | Used for |
|---|---|---|
| `column` | 20px | columns, forecast strip, side panel, table panel, drawer, sheet |
| `card` | 14px | deal cards, table rows, cold items, won tiles, menu, inputs |
| `inner` | 10px | items inside the menu |
| `pill` | 999px | buttons, chips, switch, stamps, initials, heat bars, forecast bar ends |
| `seg` | 4px | the inner joints of the forecast bar |
| `tick` | 3px | sparkline bar tops, the 3px inset of the switch |

The radii nest: 20px outside, 14px inside it, 10px inside that. Everything that can be pressed and is not a
card is a pill. Inputs are the exception: they take the card radius so a form does not look like a row of
buttons.

## Motion

Warm and soft. Three durations and one curve:

| Token | Value | Used for |
|---|---|---|
| `--dur-quick` | 200ms | hover, press, chip and switch state, menu and sheet entry, a card landing |
| `--dur-soft` | 300ms | the drawer sliding in, forecast segments resizing, a new card arriving |
| `--dur-warm` | 900ms | a card changing heat |
| `--ease-out` | `cubic-bezier(0.2, 0.7, 0.2, 1)` | everything |

**Warming** is the one long animation, and it is the point of the product. Each heat value (surface, bar,
text, quiet text, edge, bar fill, glow amount) is a registered custom property (`@property`), and
`[data-heat]` sets all seven. When a touch changes `data-heat`, the browser interpolates every one of them
over 900ms: the surface warms, the bar rises to full and turns ember, the stamp fills, and the bloom flares
once (`glow-flare` at 35% of the way) before settling to the still glow. The same properties drive table
rows, cold-list items and the heat block in the drawer, so every view of a deal warms together.

Two details matter when rebuilding this:

- A registered custom property never falls back: `var(--c-muted, x)` will not use `x`. Components that also
  live outside a heat surface need their own base colour.
- After a touch the table re-sorts by last touch, and a cold-list item leaves. Both wait until the warm
  transition has finished, so the change is seen before the thing moves.

The page loads in its finished state. Nothing animates on load, nothing loops.

**Reduced motion.** Under `prefers-reduced-motion: reduce` the three duration tokens become `0ms` and all
keyframe animations are off. A touched card is hot at once, the drawer appears without sliding, a dragged
card lands without easing. No information depends on the motion: the stamp and the heat word change too.

## Components

### Deal card

Anatomy, top to bottom: company (the card's one button, it opens the drawer) and a "more" button; scope;
amount with the expected close date at the right; the last-touch stamp with the owner's initials at the
right. A 4px heat bar runs down the left inside the card. Its fill height is the heat level (100% hot to
20% cold) over a faint track, so heat is carried by colour, by bar height and by the words of the stamp.

States:

- **Heat**: five, as in the scale above. Hot adds the edge line, haze, bloom and the filled stamp with a
  flame. Cold adds a snowflake to the stamp.
- **Hover**: the whole card brightens by 8%. The cursor is a grab hand.
- **Focus**: the ring is drawn around the whole card although the focused element is the company button,
  because the card is the target.
- **Dragging**: the original leaves a dashed slot (`control-border`); a tilted clone follows the pointer with
  `shadow-float`. The column under the pointer shows an inset line.
- **Warming**: see Motion.
- **New**: arrives in Discovery as hot, sliding down 8px while the bloom flares once.

### Move menu

Opened by the card's "more" button, by click or keyboard. A `role="menu"` holding five `menuitemradio`
stages (the current one checked, each with its win probability) and, under a divider, "Log a touch" in
ember. Arrow keys move, Home and End jump, Enter chooses, Escape closes and returns focus to the button
that opened it. It is the keyboard and touch route for moving a deal. Dragging is an extra for a mouse or
pen, never the only way.

### Column

Head: stage name, a count pill, the sum, then "weighted at N%". The sum and the weighted sum recalculate on
every move. An empty column shows a dashed slot with a sentence ("No deals in Proposal. Drop one here." or, under
a filter, "Nothing here for Priya.") and still accepts a drop.

### Forecast strip

The figure is won plus the weighted value of open deals expected to close by 31 December. The bar has three
segments in the ember family: solid (won), hatched over a wash (weighted), dashed outline (gap to target).
Flex ratios equal the amounts, so the bar is a true proportion. When the forecast passes the target the gap
segment disappears, the label becomes "Over target" and the amount turns `won` green. The strip always
shows the whole team; owner chips do not filter it, and its heading says "whole team".

### Owner chips

Toggle buttons with `aria-pressed`. "Everyone" plus one per rep, each with initials and a deal count. One
is active at a time; pressing the active rep returns to Everyone. The filter applies to the board, the
table, the cold list and the summary line. Selected state is quiet: a `hairline` fill with an `on-ground`
border and text. It must not compete with the primary button.

### View switch

A two-tab `tablist` (Board, Table) with arrow-key movement. The table lists the same deals, most recently
touched first, as rounded rows on the same heat surfaces with the same bar and stamp, and a totals row.

### Going cold

Cool and cold deals as compact heat items: company, scope, amount and owner, the stamp, and a "Log touch"
button outlined in ember. Logging a touch warms the item in place, then it leaves the list. When the list
is empty it says so: "Nothing is going cold. Every deal in view was touched in the last 3 days."

### Tasks due

Round checkboxes. A checked task is struck through and the count drops. An overdue task shows a warning
icon and its date in `lost`.

### Won pill

"Won this quarter: 4, $182,000" with a green dot. It is a disclosure button; open, it shows the four won
deals as quiet tiles. Won deals are not cards and are not on the board.

### Deal drawer

A native `<dialog>` opened with `showModal()`, 440px, inset 12px from the right, top and bottom. Contents:
breadcrumb and close button; company, scope, amount and weighted value; the **heat block**; the stage path;
details; the activity timeline.

- **Heat block**: a large version of the card's heat surface. It names the state in the bar colour ("Cold"),
  says why ("Last touch 9d ago, 2 days past the 7-day limit"), draws a 12-week sparkline of touches with
  this week's bar in the heat colour, and holds the touch controls: Call, Email or Note as radio pills, and
  a full-width primary "Log a touch". Logging warms the block and the card behind it together and adds a
  line to the timeline.
- **Stage path**: the five stages as radios in one joined track, so position reads here too. Choosing one
  moves the deal.

Escape or the close button closes it and returns focus to the card or row that opened it.

### New deal sheet

A small `<dialog>` anchored under the "+ Deal" button: company, scope, amount, owner, expected close. Errors
appear inline under the field in `lost` with an icon, the field gets `aria-invalid`, and focus moves to the
first invalid field. On save the card arrives at the top of Discovery as hot and takes focus.

### Buttons

- **Primary**: ember fill, `on-ember` text, pill, 40px. One per view: "+ Deal" on the page, "Log a touch" in
  the drawer, "Add to Discovery" in the sheet.
- **Touch**: ember outline and text, 32px, fills with ember on hover. Used on cold items.
- **Quiet**: `control-border` outline, 40px. Cancel.
- **Icon button**: 28px round, no border, a faint fill on hover.

All buttons press to 97% scale.

## Do's and Don'ts

Do:

- Let position carry stage and colour carry heat. If a new attribute needs showing, give it words or
  position, not a new hue.
- Print the last touch on every card. Heat is never colour alone.
- Keep one ember-filled thing per region: the primary button, or the hot stamps.
- Keep cold blue-grey and quiet. The contrast between alive and dark is the product.
- Recalculate sums in place. Every number on the screen is derived from the deal list.

Don't:

- Don't colour columns, stage names or owners.
- Don't use red for cold. Coral is for lost and overdue only.
- Don't make hot cards pulse or shimmer. The glow is still, and it flares only once, when a touch lands.
- Don't add KPI cards, donuts or a smoothed area chart. The forecast bar and the sparkline are the only
  charts.
- Don't add confetti or any celebration to a win.
- Don't use photos for people. They are initials in pills.
- Don't blur the backdrop or make panels translucent.
- Don't make dragging the only way to move a deal.

## Iconography

Phosphor Icons, regular weight (MIT, Copyright (c) 2023 Phosphor Icons), inlined as an SVG sprite and drawn
in `currentColor`. Sixteen are used: house, kanban, users, check-square, chart-bar (rail), plus, x,
caret-down, dots-three, check (controls), fire, snowflake (heat), phone, envelope-simple, note-pencil
(touch kinds), warning-circle (overdue and errors). Sizes are 20px and 14px. The brand mark is a small
original drawing of three bars and an ember dot.

Icons never stand alone as the only label: icon-only buttons carry an accessible name, and the flame and
snowflake always sit next to the time in words.

## Tone & Voice

Short and plain, in the words a rep would use: "Log a touch", "Going cold", "Move to", "2d over limit".
Times are relative on the board ("40m ago", "1d ago") and absolute where a date is the point ("19 Dec",
"Overdue since Wed 2 Dec"). Empty states say what is true and nothing more. No exclamation marks.

## Responsive Behavior

| Width | Change |
|---|---|
| under 1360px | Owner chips move to their own row under the title and scroll sideways if they do not fit. |
| under 1280px | The side panel moves below the board and splits into two columns (Going cold, Tasks due). |
| under 1024px | The board becomes a horizontal snap scroller. Each column is `min(86vw, 300px)`, so the next column always shows its edge. Stage tabs appear above it; each tab carries one pip per deal in that deal's heat colour, so heat is visible for columns that are off screen. The forecast strip stacks the figure above the bar. |
| under 720px | The rail becomes a bottom tab bar with labels. The title bar becomes a grid: H1, view switch and a round icon-only "+" (its label stays for screen readers). The forecast bar comes first and its three numbers stack as rows. The heat legend and the won pill move below the board so the board starts higher. The drawer becomes a full sheet, the stage path becomes wrapping pills, and the new-deal sheet rises from the bottom. |

The signature survives at 360px: the first screen shows the forecast bar, the stage tabs with their heat
pips, and the top of a hot card.

Touch devices do not drag. Dragging inside a sideways scroller fights the scroll, so touch and keyboard use
the "Move to" menu, which is one tap away on every card.

## Accessibility

- Landmarks: skip link, `nav` (rail), `header`, `main`, `aside`. One `h1`.
- Every control is reachable and operable by keyboard. Moving a deal: Tab to the card, Tab to "more", Enter,
  arrows, Enter. Focus returns to the same card's button in its new column.
- Focus ring: 2px `ember`, offset 2px, 5.6:1 or better on every surface it can land on.
- The view switch is a `tablist`; the move menu is a `menu` with `menuitemradio`; owner chips use
  `aria-pressed`; the won pill uses `aria-expanded`; the stage path and touch kinds are real radio groups.
- The drawer and sheet are native dialogs, so focus is trapped, Escape closes, and focus returns to the
  opener.
- A polite live region announces every change in words: "Saltmarsh Pharmacy Group moved to Proposal.
  Proposal now holds $150,200. Forecast $375,000." or "Fennick Meal Kits warmed from cold to hot. Last
  touch just now."
- Heat is never colour alone. Every heat surface prints the last touch, the legend names the five levels
  with their rules, the bar height changes with the level, and the drawer names the state as a word.
- Text pairs meet AA (4.5:1) on the surface they sit on; control borders, icons and focus rings meet 3:1.
  The measured values are in the Colors section.
- Reduced motion is honoured through the duration tokens (see Motion).

## Adaptation boundaries

Safe to change: the brand name and mark, the data, the names of the stages and their number (the board
grid is `repeat(5, ...)` and the stage list is one array in the script), the win probabilities, the 7-day limit and the heat thresholds, the body typeface.

Change with care: the ember hue. Any warm, saturated hue can replace it if it keeps 4.5:1 against
`on-ember` and against the hot surface, and if cold stays on the opposite, cooler side of the wheel.

Do not change: the rule that stage is position and heat is the only colour; the five-step scale that loses
warmth and light together; the last touch printed on every card; a keyboard route for every move.
