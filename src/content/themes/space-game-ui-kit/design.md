---
version: alpha
name: Space Game UI Kit
description: Six interface screens for Long Sounding, an invented and calm single-player survey game set around the ringed giant Hesper. Title menu, system map, loadout, flight HUD, pause and settings, and results, all on one 1600 by 900 stage driven by arrow keys, Enter and Escape. Deep space ground, cool white type, one ice-teal for friendly and selected, warm orange only for warnings, thin precise lines and nothing that glows, over real NASA imagery.

colors:
  page: "#02050A"
  space-0: "#05090F"
  on-space-0: "#E7EDF1"
  space-1: "#0A1018"
  on-space-1: "#E7EDF1"
  panel: "rgba(6, 10, 16, 0.84)"
  on-panel: "#E7EDF1"
  hud-box: "rgba(5, 9, 15, 0.86)"
  on-hud-box: "#E7EDF1"
  line: "rgba(200, 222, 238, 0.14)"
  line-2: "rgba(200, 222, 238, 0.30)"
  ink: "#E7EDF1"
  ink-2: "#A9B6C0"
  ink-3: "#8794A0"
  friendly: "#82DBD2"
  on-friendly: "#03201D"
  friendly-hover: "#A4E8E1"
  friendly-fill: "rgba(130, 219, 210, 0.12)"
  warning: "#F2A15B"
  on-warning: "#251203"
  warning-fill: "rgba(242, 161, 91, 0.12)"
  neutral: "#C6D2DA"
  redgreen-friendly: "#7DB8FF"
  on-redgreen-friendly: "#04152B"
  redgreen-warning: "#F2D15C"
  on-redgreen-warning: "#231C02"
  blueyellow-friendly: "#5DDCEB"
  on-blueyellow-friendly: "#032027"
  blueyellow-warning: "#FF7F8C"
  on-blueyellow-warning: "#2A0509"

typography:
  wordmark:
    fontFamily: "Barlow, Helvetica Neue, Arial, sans-serif"
    fontSize: 58px
    fontWeight: 300
    lineHeight: 58px
    letterSpacing: 0.34em
  screen-title:
    fontFamily: "Barlow, Helvetica Neue, Arial, sans-serif"
    fontSize: 30px
    fontWeight: 500
    lineHeight: 33px
  result-title:
    fontFamily: "Barlow, Helvetica Neue, Arial, sans-serif"
    fontSize: 40px
    fontWeight: 500
    lineHeight: 44px
  menu-item:
    fontFamily: "Barlow, Helvetica Neue, Arial, sans-serif"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 26px
  body:
    fontFamily: "Barlow, Helvetica Neue, Arial, sans-serif"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 25px
  button:
    fontFamily: "Barlow, Helvetica Neue, Arial, sans-serif"
    fontSize: 17px
    fontWeight: 600
    lineHeight: 17px
  label:
    fontFamily: "Barlow Semi Condensed, Barlow, Arial Narrow, sans-serif"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.12em
    textTransform: uppercase
  readout:
    fontFamily: "Barlow Semi Condensed, Barlow, Arial Narrow, sans-serif"
    fontSize: 40px
    fontWeight: 500
    lineHeight: 40px
    fontFeature: tabular-nums
  data:
    fontFamily: "Barlow Semi Condensed, Barlow, Arial Narrow, sans-serif"
    fontSize: 17px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.02em
    fontFeature: tabular-nums
  key-cap:
    fontFamily: "Barlow Semi Condensed, Barlow, Arial Narrow, sans-serif"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 12px
    letterSpacing: 0.06em
    textTransform: uppercase

rounded:
  hud: 2px
  chip: 3px
  panel: 4px
  key: 4px
  toggle: 13px

spacing:
  design-resolution: 1600x900
  title-safe-x: 80px
  title-safe-y: 48px
  action-safe-x: 56px
  action-safe-y: 32px
  content-top: 152px
  content-bottom: 128px
  gutter: 32px
  row-min: 54px

layout:
  stage: "16:9, designed at 1600 x 900, scaled uniformly with transform: scale(var(--s))"
  columns: "80 px margins; list 440 to 500, centre 516 to 640, side panel 380 to 420"
  narrow: "below 768 px wide each screen becomes its own labelled 16:9 frame, stacked"

motion:
  ease: "cubic-bezier(0.2, 0.7, 0.2, 1)"
  fast: 140ms
  medium: 220ms
  scan: 1300ms
  toast: 3200ms

components:
  menu-item:
    textColor: "{colors.ink-2}"
    focus: "ink text, 2 px friendly rule on the left, friendly-fill gradient, chevron"
    height: 54px
  button-primary:
    backgroundColor: "{colors.friendly}"
    textColor: "{colors.on-friendly}"
    rounded: "{rounded.panel}"
    height: 48px
  button-blocked:
    backgroundColor: "transparent"
    textColor: "{colors.ink-3}"
    focus: "1 px warning ring, the reason shown in a note beside it"
  key-cap:
    border: "1 px line-2, 2 px bottom"
    rounded: "{rounded.key}"
    height: 26px
  site-row:
    height: 78px
    selected: "friendly-fill and a 2 px friendly rule"
    focus: "1 px friendly inset outline"
  slot:
    backgroundColor: "{colors.space-1}"
    focus: "friendly border and friendly-fill"
  hud-box:
    backgroundColor: "{colors.hud-box}"
    rounded: "{rounded.hud}"
    corners: "8 px ink-2 brackets top left and bottom right"
  hazard-chip:
    low: "line-2 outline, ink-2 text"
    moderate: "warning outline and text, alert icon"
    high: "warning fill, on-warning text, alert icon"
---

# design.md: Long Sounding, space game UI kit

## Intent

A game interface kit for a quiet single-player game about surveying moons: fly out from a station, scan a handful of points, come home with data and a grade. It is built the way game menus are actually built, not as a web page dressed up as one. One fixed 16:9 stage designed at 1600 by 900, scaled as a whole; focus moved by arrow keys with one item always selected; Enter confirms and Escape goes back; every screen carries key-cap hints for what the keys do there. The mouse works too, and hovering moves the selection the way a game menu does.

The mood is the long, patient middle of a space game, not the dogfight. So: a deep blue-black ground, cool white type, one ice-teal colour that means friendly, selected and progress, and a warm orange that means only one thing, a warning. Lines are thin and exact. Nothing glows, pulses or bevels.

The six screens share one data model (`SITES`, `PARTS`, `plan()` and `result()` in the script), so a number shown on one screen agrees with every other: the mass and power on the loadout, the fuel gauge and quality in the HUD, the pause summary, and the ledger on results all come from the same functions.

## Colour

| Role | Token | Value | Used for |
|---|---|---|---|
| Page | `--page` | #02050A | Outside the stage |
| Ground | `--space-0` | #05090F | Screens without a photograph |
| Raised | `--space-1` | #0A1018 | Slots, dialogs, toasts |
| Panel | `--panel` | rgba(6, 10, 16, 0.84) | Side panels over photographs |
| HUD box | `.hud-box` | rgba(5, 9, 15, 0.86) | Every HUD module |
| Line | `--line`, `--line-2` | 14% and 30% of a cool white | Rules, borders, key caps |
| Ink | `--ink`, `--ink-2`, `--ink-3` | #E7EDF1, #A9B6C0, #8794A0 | Primary, secondary, tertiary text |
| Friendly | `--friendly` | #82DBD2 | Focus, selection, progress, objectives done |
| Warning | `--warning` | #F2A15B | Hazards, budgets exceeded, fuel low. Nothing else |
| Neutral | `--neutral` | #C6D2DA | Neutral contacts (buoys, the station) |

Colour never carries meaning alone. Hazards carry an alert icon and a word (Low, Moderate, High); budgets say "Over the mass limit by 0.2 t"; contacts differ by shape as well as colour (filled square for the next point, diamond for a hazard, circle for neutral); the optional hazard stripes add a texture to every warning.

### Colour-blind palettes

The Accessibility tab switches `data-palette` on the stage, which swaps only the role tokens. Every screen, the HUD included, follows at once.

| Palette | Friendly | On friendly | Warning | On warning |
|---|---|---|---|---|
| Standard | #82DBD2 | #03201D | #F2A15B | #251203 |
| Red-green safe | #7DB8FF | #04152B | #F2D15C | #231C02 |
| Blue-yellow safe | #5DDCEB | #032027 | #FF7F8C | #2A0509 |

### Measured contrast

Token pairs (WCAG 2): ink on space-0 16.90, ink-2 9.63, ink-3 6.44 (6.16 on space-1); friendly on space-0 12.36, warning 9.53; on-friendly on friendly 10.59, on-warning on warning 8.59; red-green friendly 9.67 and warning 13.35 on space-0, blue-yellow 12.26 and 8.23.

Text over photographs was measured on the rendered page: for each text element the script hides the text, screenshots the box, and compares the text colour with the brightest 2% of the pixels behind it (the darkest 2% for dark text). 140 measurements over all six screens, the HUD over all five site photographs and in all three palettes; the lowest is 4.98 (completed objective text over the brightest part of Lisle), and every one is at least 4.5. The script is `misc/screenshots/themes/space-game-ui-kit/contrast.mjs` in the source repository.

## Typography

Barlow for text and Barlow Semi Condensed for labels and every number, both from Google Fonts under the SIL Open Font Licence. Barlow is a slightly rounded grotesk drawn from highway signage, so it reads at a distance and at small sizes without looking like a sci-fi costume; the semi condensed cut fits long readouts into narrow HUD modules. Every number on the stage is tabular (`font-variant-numeric: tabular-nums` on `.screen`), measured to hold: "1111" and "0000" are the same width in both faces, so values do not shift as they count.

Sizes are design pixels at 1600 by 900: wordmark 58 light with 0.34 em tracking, screen title 30, menu item 22, body 17, data 17 to 19, label 13 caps with 0.12 em, readouts 40, key caps 12.

## Layout

Every screen is a 1600 by 900 box scaled with one CSS transform, so its proportions never change. Head bar and foot bar sit inside the title-safe area (80 px in, 48 px down and up). Content runs from 152 to 772. The working screens use three columns: a list or slots on the left, the subject in the middle, a panel with the decision and its consequences on the right, ending in the primary action. The HUD keeps the centre clear for the reticle and puts modules in the corners and along the bottom edge.

## Elevation and shape

No shadows. Elevation is one step of ground (space-0 to space-1) or a scrim over a photograph, with a 1 px line. Corners are 2 px on HUD modules, 3 px on chips, 4 px on panels and buttons. HUD modules mark two corners with 8 px brackets, the only ornament in the kit.

## Motion

Screen changes cross-fade in 220 ms; focus and hover changes take 140 ms; toasts slide 6 px in 220 ms and stay 3.2 s; a scan takes 1.3 s and turns the heading to the point as it runs. Reduce motion (the setting, or the system preference) removes all of it.

## Imagery

One photograph per screen at most, all public-domain NASA spacecraft imagery standing in for the invented places. Full list with sources in `PHOTOS.md`.

| Screen | Photograph | Treatment |
|---|---|---|
| Title | Pluto's haze ring from behind | Shifted right so the menu sits in empty sky; left gradient |
| System map | Saturn from above the pole | Masked to a circle as the planet Hesper in the orbit diagram |
| Loadout | None | Solid ground; the decision needs no picture |
| Flight HUD | The chosen site: Europa, Ganymede, Enceladus (two), Mercury | Top and bottom vignette; every module on a 0.86 scrim |
| Pause | None | Solid ground; the game behind is stopped |
| Results | Saturn from inside its shadow | Right half; left and top scrims for the ledger and status |

All photographs share one CSS grade (`--grade: saturate(0.78) contrast(1.05)`), so the warm Saturn and the cold Europa feel like one game. To replace them, keep the file names or edit the `img` field of each site; use 16:9 landscape art at least 1600 px wide with a quiet left third for the title.

## Components

- **Menu item**: 54 px tall, ink-2 at rest; on focus ink, a 2 px teal rule, a soft teal gradient and a chevron. An item can carry a meta line (the save on Continue).
- **Buttons**: primary teal with dark text and its key cap inside; secondary outline. A blocked primary stays focusable, turns to an outline in ink-3, shows a warning ring on focus, and the reason is printed beside it. Pressing it raises a warning toast.
- **Key caps**: drawn as generic keys, 26 px tall with a heavier bottom edge. Arrows are icons, other keys are words (Enter, Esc, Space, Q, E, R). No platform or controller marks.
- **Tabs**: Q and E caps either side; selected tab has a 2 px teal underline.
- **Setting rows**: slider, toggle and segmented choice, each a 62 px row that takes focus as a whole. Left and right adjust, Enter flips or cycles, R resets the tab. The help panel follows focus and shows the default value; a live HUD preview shows the scale, opacity and palette.
- **Site rows**: name and region, distance, hazard chip, reward. Selected keeps a teal rule, focus adds a teal outline.
- **Inventory slots and options**: four slots with drawn glyphs; left and right cycle the part in place, Enter opens its options. Options show mass, power and their own figures, and mark the fitted one.
- **Stat bars**: 6 px bars; over budget they turn warning (and striped if stripes are on). The fuel gauge carries a white mark for the fuel needed to get home.
- **HUD modules**: survey objectives, heading tape with a target bug, contacts table, speed and altitude readouts, fuel, power and data gauges, scan progress with one pip per point, comms subtitle line, fitted parts with the HUD's key hints, a target bracket with its label.
- **Toasts and dialog**: toasts top right, at most three, 3.2 s. Dialogs dim the screen, trap focus, default to the safe choice, and return focus to the item that opened them.

## Porting to an engine

The page is a working spec. The numbers below are the ones the page uses; take them as the starting values for an engine build.

### Design resolution and scaling

Author at 1600 by 900 and scale uniformly to the output, letterboxing other aspect ratios rather than stretching. At 1920 by 1080 every value in this file multiplies by 1.2; at 2560 by 1440 by 1.6; at 3840 by 2160 by 2.4. Keep HUD modules anchored to their corners so wider screens push them outward instead of stretching them, and give the player the HUD scale setting (80 to 120%, each module scaling from its own corner).

### Safe areas

| Area | At 1600 x 900 | At 1920 x 1080 | Share |
|---|---|---|---|
| Title-safe (all text and controls) | 80 x 48 | 96 x 58 | 5% x 5.3% |
| Action-safe (nothing essential) | 56 x 32 | 67 x 38 | 3.5% |

Photographs and vignettes run to the edge. Consoles and TVs may overscan; expose a safe-area adjustment if the platform asks for one.

### Type scale at 1080p

| Role | Design px | At 1080p |
|---|---|---|
| Wordmark | 58 | 70 |
| Result title | 40 | 48 |
| Readout | 40 | 48 |
| Screen title | 30 | 36 |
| Menu item | 22 | 26 |
| Comms subtitle (medium) | 19 | 23 |
| Body and buttons | 17 | 20 |
| Hints | 15 | 18 |
| Label | 13 | 16 |
| Small labels, key caps | 12 | 14 |

The kit is sized for a desk monitor at arm's length. For a TV at couch distance, raise the smallest sizes; console platform guidelines set larger minimums than these, so check the current requirement for your platform and use the HUD scale and subtitle size settings to meet it.

### Colour roles

Port the role tokens, not the hex values: `friendly`, `on-friendly`, `warning`, `on-warning`, `neutral`, three inks, two lines, two grounds, the panel and HUD scrims. The palette setting swaps only the role values, so a palette is one small table per role (see Colour). Never colour-code without a second cue.

### Focus model

- Exactly one item is focused on each screen; entering a screen focuses its default item, or the item last used there.
- Directional navigation is spatial: from the focused item, pick the nearest item in the pressed direction, weighting off-axis distance at 2.2 times on-axis distance.
- Left and right on an adjustable item (slider, toggle, segmented choice, inventory slot) change its value instead of moving focus.
- Enter (or the confirm button) activates; Escape (or the cancel button) goes back one level: close the dialog, leave the settings list for the pause menu, then leave the screen.
- A dialog takes focus scope until closed and returns focus to its opener.
- Pointer hover moves focus, so mouse and keys never disagree about what is selected.
- In flight, the directional input steers and climbs, confirm scans, and cancel pauses.

### Control states

| State | Treatment |
|---|---|
| Rest | ink-2 text, no fill |
| Focus (and hover) | ink text, friendly rule or outline, friendly-fill |
| Selected, not focused | friendly rule kept, fill kept |
| Pressed or fitted | friendly border at 50% and a "Fitted" tag |
| Blocked | ink-3 text, outline only; warning ring on focus; reason printed |
| Warning | warning text or fill, alert icon, optional stripes |

### Motion timings

Fast 140 ms (focus, hover, toggles), medium 220 ms (screen cross-fade, toasts, bar fills), scan 1.3 s, toast life 3.2 s, all on `cubic-bezier(0.2, 0.7, 0.2, 1)`. Reduce motion sets every one to zero.

### Mapping

| Kit | Unity UI Toolkit | Unreal UMG | Godot 4 |
|---|---|---|---|
| Stage scaling | Panel Settings: Scale With Screen Size, reference 1600 x 900 | DPI scaling rule in the project's User Interface settings, curve set so 900 px is scale 1.0 | Window stretch mode `canvas_items`, base size 1600 x 900, aspect `keep` |
| Tokens | USS custom properties (`--friendly`) on the root | A style data asset or Common UI styles referenced by widgets | A `Theme` resource with colour and constant entries |
| Palette switch | Swap a USS class on the root that redefines the role variables | Swap the style asset and refresh widgets | Swap the `Theme` or its colour entries at runtime |
| Menu item, button | `Button` with `:focus` and `:hover` USS rules | Button widget (Common UI button base) with focused style | `Button` with a `StyleBoxFlat` for `focus` and `hover` |
| Spatial focus | Built-in navigation events (move, submit, cancel) | Widget navigation rules (explicit or by direction) | `focus_neighbor_*` and `ui_up`, `ui_accept`, `ui_cancel` actions |
| Slider, toggle, segmented | `Slider`, `Toggle`, `RadioButtonGroup` | Slider, CheckBox, a row of buttons | `HSlider`, `CheckButton`, `ButtonGroup` |
| Tabs with Q and E | `TabView` or buttons plus input actions | Common UI tab list bound to previous and next tab input | `TabBar` plus two input actions |
| HUD module | `VisualElement` with a background colour and border | Border or Overlay widget with a brush | `PanelContainer` with a `StyleBoxFlat` |
| Toasts, dialog | Absolute-positioned container; modal by blocking picking | Common UI activatable widget stack | `CanvasLayer` with a modal `Control` |

## Responsive behaviour

At 768 px and wider the six screens share one stage, switched with the tabs above it or by playing the flow. Below 768 px each screen becomes its own labelled 16:9 frame, stacked and scaled to the column, so the whole kit can be read on a phone; there is no horizontal overflow at 360. The components sheet reflows from three columns to one.

## Accessibility

Keyboard first, with a visible focus state on everything. Colour-blind palettes and hazard stripes, subtitle size, HUD scale and opacity, brightness that leaves the interface untouched, and reduce motion (on by default when the system asks for it). Dialogs are modal with labelled titles; the selected site, settings help and screen changes are announced through live regions. Settings rows expose slider, switch and radio-group roles with their values.

## Do and don't

- Do keep orange for warnings only; a reward or a highlight in orange teaches the player to ignore it.
- Do put every HUD number on its scrim, even when the photograph behind it happens to be dark.
- Do keep one item focused at all times, and show the key that acts on it.
- Don't add glow, bloom, scan lines or chromatic aberration to the interface.
- Don't draw a platform's controller buttons or logos; keep the generic key caps or use the platform's own glyph set under its licence.
- Don't let a blocked action fail silently; say what blocks it, in numbers.
