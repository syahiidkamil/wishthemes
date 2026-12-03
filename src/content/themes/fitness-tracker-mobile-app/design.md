---
version: alpha
name: Workout Tracker Mobile App
description: Chalkline, an invented strength training log, as a native app template. Seven screens (Today, Plan, Session detail, Active session, Session summary, Progress, Profile) on a near-black ground with one mint accent, large white tabular numerals, the platform system font, real gym photographs from one shoot, and hand-drawn SVG charts whose numbers agree with every list. Dark first; light is designed and measured too.

colors:
  bg: "#0B0D0E"
  on-bg: "#F3F5F4"
  surface: "#15181A"
  on-surface: "#F3F5F4"
  surface-2: "#1F2326"
  on-surface-2: "#F3F5F4"
  surface-3: "#2B3034"
  on-surface-3: "#F3F5F4"
  text: "#F3F5F4"
  text-2: "#A7AFAC"
  text-3: "#89928F"
  line: "rgb(255 255 255 / 0.07)"
  line-strong: "rgb(255 255 255 / 0.13)"
  accent: "#3DE0B8"
  on-accent: "#04261D"
  accent-ink: "#3DE0B8"
  accent-soft: "rgb(61 224 184 / 0.14)"
  on-accent-soft: "#3DE0B8"
  focus: "#3DE0B8"
  scrim: "rgb(5 8 7 / 0.84)"
  on-scrim: "#FFFFFF"
  dim: "rgb(0 0 0 / 0.55)"
  board: "#121517"
  board-2: "#181C1E"
  board-text: "#E9EDEB"
  board-muted: "#9AA3A0"
  bezel-c: "#050607"
  bezel-edge: "#2C3135"

typography:
  large-title:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, SF Pro Display, Roboto, Segoe UI, Helvetica Neue, Arial, sans-serif"
    fontSize: 34px
    fontWeight: 700
    lineHeight: 41px
    letterSpacing: 0.005em
  title-1:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, SF Pro Display, Roboto, Segoe UI, Helvetica Neue, Arial, sans-serif"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.01em
  title-2:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, SF Pro Display, Roboto, Segoe UI, Helvetica Neue, Arial, sans-serif"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.01em
  title-3:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, SF Pro Display, Roboto, Segoe UI, Helvetica Neue, Arial, sans-serif"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 25px
    letterSpacing: -0.01em
  headline:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, SF Pro Display, Roboto, Segoe UI, Helvetica Neue, Arial, sans-serif"
    fontSize: 17px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: -0.01em
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, SF Pro Display, Roboto, Segoe UI, Helvetica Neue, Arial, sans-serif"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: -0.01em
    fontFeature: tabular-nums
  subhead:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, SF Pro Display, Roboto, Segoe UI, Helvetica Neue, Arial, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: -0.01em
  footnote:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, SF Pro Display, Roboto, Segoe UI, Helvetica Neue, Arial, sans-serif"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: -0.01em
  caption:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, SF Pro Display, Roboto, Segoe UI, Helvetica Neue, Arial, sans-serif"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0
  tab-label:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, SF Pro Display, Roboto, Segoe UI, Helvetica Neue, Arial, sans-serif"
    fontSize: 10.5px
    fontWeight: 600
    lineHeight: 13px
    letterSpacing: 0.01em
  numeral-xl:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, SF Pro Display, Roboto, Segoe UI, Helvetica Neue, Arial, sans-serif"
    fontSize: 54px
    fontWeight: 600
    lineHeight: 58px
    letterSpacing: -0.03em
    fontFeature: tabular-nums
  numeral-lg:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, SF Pro Display, Roboto, Segoe UI, Helvetica Neue, Arial, sans-serif"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.02em
    fontFeature: tabular-nums
  numeral:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, SF Pro Display, Roboto, Segoe UI, Helvetica Neue, Arial, sans-serif"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 31px
    letterSpacing: -0.02em
    fontFeature: tabular-nums
  axis:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, SF Pro Display, Roboto, Segoe UI, Helvetica Neue, Arial, sans-serif"
    fontSize: 10.5px
    fontWeight: 400
    lineHeight: 13px
    letterSpacing: 0
    fontFeature: tabular-nums

rounded:
  xs: 6px
  sm: 10px
  md: 14px
  lg: 18px
  xl: 22px
  sheet: 28px
  full: 999px

spacing:
  screen: 16px
  card-pad: 16px
  card-pad-tight: 14px
  gap-xs: 4px
  gap-sm: 8px
  gap-md: 12px
  gap-lg: 16px
  section-top: 28px
  section-bottom: 10px

layout:
  device-w: 390px
  device-h: 844px
  status-h: 50px
  home-h: 34px
  nav-h: 44px
  tab-h: 49px
  touch-min: 44px
  row-h: 72px
  settings-row-h: 52px
  thumb: 52px
  board-from: 900px
  app-below: 480px

components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.headline}"
    rounded: "{rounded.md}"
    height: 54px
  button-secondary:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.text}"
    typography: "{typography.headline}"
    rounded: "{rounded.md}"
    height: 44px
  button-tint:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.full}"
    height: 34px
    hitArea: 44px
  chip:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.accent-ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.full}"
    height: 24px
  card:
    backgroundColor: "{colors.surface}"
    border: "1px solid {colors.line}"
    rounded: "{rounded.lg}"
  list-row:
    height: 72px
    thumb: 52px
    thumbRounded: 12px
    divider: "{colors.line}"
  tab-bar:
    height: 49px
    items: 4
    iconSize: 25px
    activeColor: "{colors.accent-ink}"
    background: "color-mix(in srgb, {colors.bg} 86%, transparent) with 20px backdrop blur"
  nav-bar:
    height: 44px
    largeTitle: "{typography.large-title}"
  sheet:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.sheet}"
    grabber: 36px x 5px
    scrim: "{colors.dim}"
  stepper:
    buttonSize: 44px
    buttonRounded: 11px
    value: "{typography.numeral}"
    stepKg: 2.5
    stepLb: 5
  segmented:
    backgroundColor: "{colors.surface-2}"
    selected: "{colors.surface}"
    height: 42px
    rounded: 11px
  switch:
    size: 51px x 31px
    on: "{colors.accent}"
    off: "{colors.surface-3}"
  rest-ring:
    size: 180px
    stroke: 7px
    track: "{colors.surface-2}"
    progress: "{colors.accent}"
    value: "{typography.numeral-xl}"
---

# Chalkline: workout tracker mobile app

This file explains the Chalkline theme: what it is for, why its values are what they are, and how to port it. `index.html` is the design ground truth. It holds the presentation board, the working prototype and every screen, built once in plain JavaScript and drawn both in the live phone and in the static frames, so the two cannot drift. `components.html` shows each component on its own at phone width; it is generated from `index.html`'s stylesheet and from markup the app renders. The front matter above is normative and equals the CSS custom properties in `index.html` for dark mode, which is the default. The light values are in the colour section.

## Intent

A training log for people who lift barbells. It is a tool used between sets, sweaty-handed, with the phone on a bench, so every decision favours reading a number from a metre away and hitting a control without looking twice: big white tabular numerals, one accent colour that only means "progress or the next action", steppers instead of text fields, and the primary action at the bottom in the thumb zone. The tone is calm and factual. There are no streak fireworks, no confetti, no motivational copy; a personal record gets a trophy icon and a number.

## Colour

The ground is near black with a faint green cast (`bg` `#0B0D0E`). Cards step up one level (`surface`), controls inside cards step up again (`surface-2`, `surface-3`). Separation comes from these steps and 1px hairlines (`line`), not from shadows, because shadows vanish on a dark ground.

The one accent is **mint** (`accent` `#3DE0B8`). It marks progress (completed days, the e1RM line, this week's bar, the rest ring), the current tab, and the primary button. Text on the mint button uses `on-accent` `#04261D`, a deep green rather than black, so the button reads as one colour. `accent-soft` is the mint at 14 percent, used for chips and the current set row. There are no gradients except the fade under the line chart, and no second hue: past weeks in the bar chart are grey, not a second colour.

### Light mode

Light is designed, not inverted. The ground goes to a cool off-white and cards go white. The mint stays as the button fill, because dark text on mint passes at 9.65 to 1, but mint text on white would not, so every piece of accent-coloured text and every accent stroke on a light ground switches to `accent-ink`, a deep green.

| Token | Dark | Light |
|---|---|---|
| bg | `#0B0D0E` | `#F2F4F3` |
| surface | `#15181A` | `#FFFFFF` |
| surface-2 | `#1F2326` | `#E8ECEA` |
| surface-3 | `#2B3034` | `#D8DEDB` |
| line | `rgb(255 255 255 / 0.07)` | `rgb(12 20 17 / 0.08)` |
| line-strong | `rgb(255 255 255 / 0.13)` | `rgb(12 20 17 / 0.15)` |
| text | `#F3F5F4` | `#0D1311` |
| text-2 | `#A7AFAC` | `#535D59` |
| text-3 | `#89928F` | `#66716D` |
| accent | `#3DE0B8` | `#3DE0B8` |
| on-accent | `#04261D` | `#04261D` |
| accent-ink | `#3DE0B8` | `#066B52` |
| accent-soft | `rgb(61 224 184 / 0.14)` | `rgb(6 107 82 / 0.11)` |
| focus | `#3DE0B8` | `#066B52` |
| scrim | `rgb(5 8 7 / 0.84)` | `rgb(5 8 7 / 0.84)` |
| dim | `rgb(0 0 0 / 0.55)` | `rgb(10 14 12 / 0.38)` |
| board | `#121517` | `#E3E8E6` |
| board-2 | `#181C1E` | `#EBEFED` |
| board-text | `#E9EDEB` | `#121816` |
| board-muted | `#9AA3A0` | `#505A56` |

`board`, `board-2`, `board-text`, `board-muted`, `bezel-c` and `bezel-edge` belong to the presentation board and device frame only; a port drops them.

## Type

The platform system font: `-apple-system` (SF Pro) on Apple devices, Roboto on Android, Segoe UI on Windows. That is what a native app uses, it has true tabular figures on every platform, and it costs nothing to load. Every number in the app is set with `font-variant-numeric: tabular-nums` (on the app root), so weights, reps, timers and totals never jitter as they change.

The scale follows the iOS text styles because the screens follow iOS layout conventions; Material equivalents are in the porting section. Big numerals carry the screen: the rest timer at 54, headline figures at 30, tile and stepper values at 26, all with slight negative tracking. Units sit beside numbers at a smaller size in `text-2` (`120` then `kg`) so the figure reads first.

## Layout

The app is 390 by 844 points with a 50 point status area, a 34 point home indicator inset, 16 point side margins, and a 49 point tab bar. Tab roots start with a large title (34) under a small eyebrow line that gives context (the date, the training block). Cards are full width with 18 point corners; list rows are 72 points with a 52 point thumbnail; settings rows are 52.

The Active session screen is the one exception to the tab layout: it covers the tab bar, puts the rest timer at the top and the logger (weight and reps steppers, then the Log button) in a fixed panel at the bottom, so logging a set is two thumb taps at most.

### The board

At 900 pixels and wider the page is a presentation board: a slim header with the brand and a dark and light switch, the live phone on the left (scaled to fit the viewport height), and the seven screens as static frames in a four-column grid on the right, then the main screens again in the other theme. Between 480 and 900 the board stacks. At 480 and below the board disappears and the page is the app itself, full bleed, with `env(safe-area-inset-top)` and `env(safe-area-inset-bottom)` taking the place of the drawn status bar and home indicator. Without JavaScript every screen is still visible: the rendered markup is baked into the page and the frames stack in one column on a phone.

## Elevation and shape

Three surface steps and hairlines do the work. The only shadows are on the device frame, on bottom sheets (`0 -12px 40px`), and under the selected segment of a segmented control. Corners: 6 for small marks, 10 to 14 for controls and buttons, 18 for cards, 22 for the logger panel, 28 for sheets, full round for chips and the small pill buttons.

## Motion

Pushed screens slide in from the right over 320 ms; the Active session and sheets rise from the bottom over 380 ms; small state changes fade over 160 ms. All use one curve, `cubic-bezier(0.32, 0.72, 0, 1)`, a quick start with a long settle. The rest ring drains linearly, updated four times a second. `prefers-reduced-motion` turns every animation and transition off.

## Imagery

Nine photographs from one stock shoot in one bright, cool, white-walled gym (Nenad Stojkovic, CC BY 2.0; full record in `PHOTOS.md`). Two are session headers: a back squat for the leg day and a deadlift set-up for the hinge day, both 3:2. Seven are square exercise thumbnails cropped to one readable detail at 52 points (a hand on a dumbbell, feet on a leg press plate). Exercises without a photograph get a dumbbell icon tile on `surface-3`; that fallback is part of the design, not a gap.

Text on a photograph only appears on the Today header card. It sits on a bottom scrim (`scrim`, rising from 34 percent of the height) and the chip at the top left sits on its own dark plate. Measured worst case: title 8.2 to 1, meta line 8.1 to 1, chip 10.3 to 1, at 1440 and at 360.

To replace the photographs keep the shapes (3:2 headers with the subject left of centre; square thumbnails with one subject), one shoot or one gym, adults only, no brand names on clothing or kit.

## Screens and navigation

| No. | Screen | Kind | Reached from | Leaves to |
|---|---|---|---|---|
| 01 | Today | Tab | Tab bar; launch | Session detail (header card, Up next); Active session (Start session); Profile (avatar); Session summary (View summary, once today is done) |
| 02 | Plan | Tab | Tab bar | Session detail (any session row) |
| 03 | Session detail | Pushed | Today, Plan | Back to where it came from; Active session (Start session) |
| 04 | Active session | Full-screen modal | Start session on Today or Session detail | Finish sheet (Finish, or Next after the last exercise) |
| 05 | Session summary | Sheet (large) | Finish and save; View summary on Today | Done returns to Today |
| 06 | Progress | Tab | Tab bar | Lift switcher and record rows change the chart in place |
| 07 | Profile and settings | Tab | Tab bar; avatar on Today | Settings change in place |

The Finish sheet (a medium sheet over Active session) asks for confirmation and states what will be saved. Export on Profile shows a toast; it is a placeholder for the platform share sheet. Pushed screens hide the tab bar so the Start button sits in the thumb zone.

Escape closes the open sheet, or goes back from a pushed screen. It does not close Active session; leaving a session is always the explicit Finish action, so a stray key or swipe cannot throw away a workout.

## Data and how it reconciles

Today is Thursday 3 December 2026, week 5 of an 8 week block, sessions Monday, Tuesday, Thursday and Saturday. Weights are stored in kilograms. Displayed weights round to 0.5 kg or 1 lb, and every volume is the sum of displayed weight times reps in the current unit, so a total always equals its lines on screen, in either unit. The stepper moves 2.5 kg or 5 lb. Estimated one-rep max uses the Epley formula, weight times (1 + reps / 30), on each week's best set; the chart's labelled best, the Records row and the Today tile are the same number. The week's volume on Today, the Plan summary, the sum of the Plan rows and the last bar on Progress are the same number, and logging a set updates all four. The dip in every lift's line is the deload week of 26 October, which is also the short bar in weekly volume.

## Components

See `components.html`. Buttons: primary (mint, 54 high, full width), secondary (`surface-2`), tint (mint at 14 percent, used for Finish), ghost, disabled at 40 percent opacity, and a 44 point icon button with a 30 point visible disc. The small pill buttons (34), the avatar (40) and the switch (31) are drawn smaller than 44 but each carries an invisible 44 point hit area. Chips are status only, never actions. The segmented control is used for lift, units, rest default and theme. The set table tints the current set row and marks done sets with a filled mint check.

## Accessibility

Contrast measured on every text node of all seven screens in both themes (616 nodes per theme, backgrounds composited through their ancestors): dark minimum 5.58 to 1, light minimum 4.58 to 1, no pair under 4.5 for body text. Text on the mint button 9.65 to 1; light `accent-ink` on white 6.5 to 1. Focus is a 2px ring in `focus` with a 2px offset. The tab bar is a `nav` with `aria-current="page"` on the current item; segmented controls are groups of `aria-pressed` buttons; the switch is `role="switch"`; sheets are `role="dialog"` with `aria-modal` and a labelled title; the rest timer is `role="timer"`. Set logged, rest skipped and similar events are announced through a polite live region. Static frames on the board are `inert` and labelled as images so a screen reader meets the working phone once, not eight times.

## Porting to native

Treat CSS pixels as points (iOS) and dp (Android): the design is drawn at 390 by 844, a common phone size, at 1x.

**Tokens.** Each colour above becomes a named colour in the platform theme with a dark and a light value (the table in the colour section). `rgb(r g b / a)` values become a colour with alpha. Keep `accent` (fill) and `accent-ink` (text and strokes) separate; collapsing them breaks light mode contrast.

**Spacing and radius.** Spacing: 4, 8, 12, 16, 28 (section top), with 16 side margins and 16 card padding. Radius: 6, 10, 14, 18, 22, 28, full. On iOS use continuous corners (`.continuous`) for cards and sheets.

**Type scale.**

| Role | Size / line | Weight | iOS text style | Material 3 |
|---|---|---|---|---|
| large-title | 34 / 41 | Bold | Large Title | Display Small (36/44) |
| title-1 | 28 / 34 | Bold | Title 1 | Headline Medium (28/36) |
| title-2 | 22 / 28 | Bold | Title 2 | Title Large (22/28) |
| title-3 | 20 / 25 | Bold | Title 3 | Headline Small (24/32), set at 20 |
| headline | 17 / 22 | Semibold | Headline | Title Medium (16/24) |
| body | 17 / 22 | Regular | Body | Body Large (16/24) |
| subhead | 15 / 20 | Regular | Subheadline | Body Medium (14/20) |
| footnote | 13 / 18 | Medium | Footnote | Label Medium (12/16) |
| caption | 12 / 16 | Semibold | Caption 1 | Label Small (11/16) |
| tab-label | 10.5 / 13 | Semibold | Caption 2 | Label Small |
| numeral-xl, -lg, numeral | 54, 30, 26 | Semibold, Bold | Custom, `.monospacedDigit()` | Custom, `fontFeatureSettings = "tnum"` |

Map to the platform's dynamic type styles rather than fixed sizes so the text scales with the user's setting; let the big numerals scale too, capped so the logger still fits.

**Bars and safe areas.** Status area 50 and home indicator 34 on the drawn device; in a real app use the system safe areas instead. Navigation bar 44 (iOS) or 64 (Material top app bar), with a large title on tab roots. Tab bar 49 plus the bottom safe area on iOS; on Android use a Navigation Bar at 80 with the same four destinations.

**Sheets.** Two detents: medium (fits content, the Finish sheet) and large (full height minus the top safe area plus 10, the Session summary). Grabber 36 by 5, top corners 28, scrim `dim`. iOS: `.presentationDetents([.medium, .large])` with `.presentationDragIndicator(.visible)`. Android: `ModalBottomSheet`.

**Motion.** Push 320 ms, sheet 380 ms, fade 160 ms, curve `cubic-bezier(0.32, 0.72, 0, 1)`. On iOS the system push and sheet transitions are already close; keep them. On Android use the Material shared axis (X) for push.

**Per framework.**

- **SwiftUI**: an asset catalog colour set per token with Any and Dark appearances; `Font.largeTitle` and friends with `.monospacedDigit()` on numerals; `TabView` with four tabs; `NavigationStack` for Session detail; `.fullScreenCover` for Active session; `.sheet` with detents for Finish and Summary; Swift Charts `LineMark` and `BarMark` for Progress.
- **Jetpack Compose**: a `darkColorScheme` and `lightColorScheme` built from the tokens plus a small `ChalklineColors` holder for `accent-ink`, `accent-soft` and the surface steps; a `Typography` from the table; `NavigationBar` for tabs, `NavHost` for push, a full-screen dialog destination for Active session, `ModalBottomSheet` for the sheets; draw the charts with `Canvas`.
- **Flutter**: a `ThemeData` per mode with a `ColorScheme` and a `ThemeExtension<ChalklineTokens>` for the extra colours, spacing and radii; `TextTheme` from the table with `FontFeature.tabularFigures()`; `NavigationBar`, `Navigator.push` for detail, `fullscreenDialog: true` for Active session, `showModalBottomSheet` with `DraggableScrollableSheet` for the large detent; `CustomPainter` for the charts.
- **React Native**: a `tokens.ts` exporting both palettes, the spacing, radius and type scale; `useColorScheme` or an in-app setting to pick one; React Navigation bottom tabs, a native stack for detail, `presentation: "fullScreenModal"` for Active session and `"formSheet"` with `sheetAllowedDetents` (or a bottom sheet library) for the sheets; `fontVariant: ["tabular-nums"]` on numbers; `react-native-svg` to port the chart functions directly, since they already emit SVG paths.

## Do and don't

- Do keep one accent. A second highlight colour makes "progress" ambiguous.
- Do keep every number derived from the same data, in the unit the user chose. Never round a total separately from its lines.
- Do put the next action at the bottom. If a new screen needs a primary button, it goes in a dock or logger panel, not under the title.
- Don't use the mint for text on a light ground; use `accent-ink`.
- Don't put text on a photograph without the scrim or a plate, and re-measure if you change the photograph.
- Don't add free text inputs to the logging flow; steppers and taps only.
