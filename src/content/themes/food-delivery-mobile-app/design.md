---
version: alpha
name: Food Delivery Mobile App (Haybox)
description: A native app template for ordering from local restaurants in one city. White ground, near-black ink, one saffron yellow used only as a fill with black text on it, and the system font. Daylight food photographs do the colour work. Eight screens with a working prototype, light and dark.

colors:
  ground: "#FFFFFF"
  on-ground: "#151515"
  surface: "#F3F3F0"
  on-surface: "#151515"
  surface-strong: "#E5E4DF"
  raised: "#FFFFFF"
  ink: "#151515"
  on-ink: "#FFFFFF"
  muted: "#5C5C57"
  field: "#8C8B85"
  hairline: "rgb(21 21 21 / .09)"
  rule: "rgb(21 21 21 / .16)"
  accent: "#F4C430"
  on-accent: "#151515"
  accent-press: "#E3B31F"
  accent-tint: "#FFF3CC"
  danger: "#B42318"
  focus: "#151515"
  scrim: "rgb(12 12 12 / .44)"
  photo-bg: "#ECEAE5"
  switch-off: "#E5E4DF"
  board: "#EDECE8"
  board-ink: "#151515"
  board-muted: "#595853"
  board-line: "rgb(21 21 21 / .12)"
  board-seg: "#E0DFDA"
  board-raise: "#FFFFFF"
  bezel: "#161616"
  bezel-edge: "#3B3B3B"
  map-block: "#E8E6E0"
  map-street: "#FFFFFF"
  map-water: "#C7D9E4"
  map-park: "#D6E3CC"
  map-label: "#575752"
  map-route: "#151515"
  map-done: "#A3A29C"

colors-dark:
  ground: "#0E0E0F"
  on-ground: "#F2F2EF"
  surface: "#1C1C1E"
  on-surface: "#F2F2EF"
  surface-strong: "#2C2C2F"
  raised: "#18181A"
  ink: "#F2F2EF"
  on-ink: "#0E0E0F"
  muted: "#A4A49E"
  field: "#7A7A76"
  hairline: "rgb(242 242 239 / .1)"
  rule: "rgb(242 242 239 / .2)"
  accent-press: "#FFD24F"
  accent-tint: "#2E2715"
  danger: "#FF8F85"
  focus: "#F2F2EF"
  scrim: "rgb(0 0 0 / .62)"
  photo-bg: "#222224"
  switch-off: "#39393C"
  board: "#18181A"
  board-ink: "#F2F2EF"
  board-muted: "#A4A49E"
  board-line: "rgb(242 242 239 / .12)"
  board-seg: "#26262A"
  board-raise: "#3A3A3E"
  bezel: "#050505"
  bezel-edge: "#3A3A3D"
  map-block: "#1E2023"
  map-street: "#33363B"
  map-water: "#1A2A36"
  map-park: "#1C2A1E"
  map-label: "#A8A8A2"
  map-route: "#F2F2EF"
  map-done: "#5C5C58"

typography:
  large-title:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, SF Pro, system-ui, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: 34px
    fontWeight: 700
    lineHeight: 41px
    letterSpacing: -0.012em
  title1:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, SF Pro, system-ui, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.018em
  title2:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, SF Pro, system-ui, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.012em
  title3:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, SF Pro, system-ui, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 25px
    letterSpacing: -0.01em
  headline:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, SF Pro, system-ui, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: 17px
    fontWeight: 600
    lineHeight: 22px
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, SF Pro, system-ui, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 22px
  callout:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, SF Pro, system-ui, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 21px
  subhead:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, SF Pro, system-ui, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 20px
  footnote:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, SF Pro, system-ui, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
  caption1:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, SF Pro, system-ui, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
  caption2:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, SF Pro, system-ui, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 13px
  numbers:
    fontFeature: "tnum"

rounded:
  xs: 6px
  sm: 10px
  md: 12px
  lg: 16px
  pill: 999px
  device: 60px
  screen: 48px

spacing:
  base: 4px
  s1: 4px
  s2: 8px
  s3: 12px
  s4: 16px
  s5: 20px
  s6: 24px
  s7: 32px
  s8: 40px
  screen-margin: 16px

layout:
  screen-width: 390px
  screen-height: 844px
  status-bar: 47px
  nav-bar: 52px
  tab-bar: 50px
  home-indicator: 34px
  button-height: 52px
  row-min-height: 56px
  dish-row-photo: 100px
  touch-target: 44px
  device-width: 414px
  device-height: 868px
  board-max-width: 1344px
  breakpoint-two-columns: 1180px
  breakpoint-stack: 900px
  breakpoint-app: 480px

elevation:
  card: "0 1px 2px rgb(0 0 0 / .06), 0 8px 20px -14px rgb(0 0 0 / .3)"
  sheet: "0 -10px 36px rgb(0 0 0 / .2)"
  track-panel: "0 -8px 28px rgb(0 0 0 / .14)"
  toast: "0 10px 30px -10px rgb(0 0 0 / .5)"
  chip-on-photo: "0 1px 3px rgb(0 0 0 / .18)"

motion:
  ease: "cubic-bezier(.32,.72,0,1)"
  ease-out: "cubic-bezier(.4,0,1,1)"
  t-push: 340ms
  t-sheet: 360ms
  t-fade: 180ms
  grade: "saturate(.94) contrast(1.03)"
  grade-dark: "saturate(.92) contrast(1.02) brightness(.94)"

components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.headline}"
    rounded: "{rounded.md}"
    height: "{layout.button-height}"
  button-primary-pressed:
    backgroundColor: "{colors.accent-press}"
  button-primary-disabled:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: "{layout.button-height}"
  button-small:
    borderColor: "{colors.rule}"
    rounded: "{rounded.pill}"
    height: 36px
    hitArea: 44px
  basket-bar:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    countBackground: "{colors.on-accent}"
    countText: "{colors.accent}"
    height: "{layout.button-height}"
  chip:
    borderColor: "{colors.rule}"
    rounded: "{rounded.pill}"
    height: 36px
  chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
  list-row:
    backgroundColor: "{colors.surface}"
    minHeight: "{layout.row-min-height}"
    rounded: "{rounded.md}"
    dividerColor: "{colors.hairline}"
  restaurant-card:
    photoRatio: "2 / 1"
    rounded: "{rounded.md}"
    titleTypography: "{typography.headline}"
  dish-row:
    photoSize: "{layout.dish-row-photo}"
    photoRounded: "{rounded.sm}"
    minHeight: 112px
  tab-bar:
    backgroundColor: "{colors.ground}"
    activeColor: "{colors.ink}"
    inactiveColor: "{colors.muted}"
    labelTypography: "{typography.caption2}"
    height: "{layout.tab-bar}"
    badgeBackground: "{colors.accent}"
  nav-bar:
    backgroundColor: "{colors.ground}"
    titleTypography: "{typography.headline}"
    height: "{layout.nav-bar}"
  sheet:
    backgroundColor: "{colors.ground}"
    rounded: "{rounded.lg}"
    grabber: "36 x 5, {colors.rule}"
    scrim: "{colors.scrim}"
  input:
    borderColor: "{colors.field}"
    rounded: "{rounded.md}"
    minHeight: "{layout.touch-target}"
  stepper:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    height: 44px
  progress:
    done: "{colors.ink}"
    current: "{colors.accent}"
    todo: "{colors.surface-strong}"
  toast:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    rounded: "{rounded.md}"
---

# Haybox

## Intent

Haybox is a food delivery app for one invented city, Wenlow. A person opens it hungry, picks a restaurant from a few good ones nearby, chooses a size and an extra, pays, and watches a courier cross the river. The template is for teams building that kind of app natively: every screen is a reference they can port, with the tokens, measurements and navigation spelled out below.

The design leans on platform convention rather than brand gesture. Large titles on tab roots, a plain nav bar on pushed screens, sheets with grabbers, a four-item tab bar. What makes it Haybox is restraint: white, ink, one saffron fill, and photographs that look like they came from one daylight shoot.

## Colour

- White ground, near-black ink (`#151515`), two warm greys for grouped surfaces (`surface`, `surface-strong`).
- Saffron `#F4C430` is the only colour in the interface. It is always a fill with ink on it, never text on white (it would fail contrast). Uses: the primary button, the basket bar, the promo chip on a photo, the current progress segment and step, the home pin and courier ring on the map, the tab badge, the profile avatar.
- `accent-tint` is a pale saffron for notice banners (closed restaurant, minimum order, free delivery threshold).
- Selection is ink, not colour: selected chips, the chosen tip, the current menu section and checked controls are ink with white.
- Dark mode is designed, not inverted. Ground goes to `#0E0E0F`, ink to warm white, greys step up, `danger` lightens to `#FF8F85`, and the saffron stays the same so the basket bar is recognisable in both. Photos get a slightly lower brightness grade in dark.
- Measured contrast (WCAG 2.2), from `contrast.mjs` against the shipped CSS: ink on saffron 11.12:1; muted on white 6.72:1, on surface 6.05:1; muted in dark 7.70:1 on ground; danger 6.57:1 light, 8.75:1 dark; field borders 3.42:1 light, 4.48:1 dark (3:1 needed); map labels 5.82:1 light, 6.83:1 dark; white status bar over the restaurant photo scrim, worst case on a white photo, 5.33:1. Every pair meets its target.

## Type

The system stack: SF Pro on iOS and macOS, Roboto on Android and ChromeOS, Segoe UI on Windows. A native app should not ship a web font for its interface, and none of the other themes use the system face, so it also reads as its own.

Sizes follow the iOS text styles at the default Dynamic Type size, written in px that equal pt: Large Title 34/41, Title 1 28/34, Title 2 22/28, Title 3 20/25, Headline 17/22 semibold, Body 17/22, Callout 16/21, Subhead 15/20, Footnote 13/18, Caption 12/16, Caption 2 11/13 for tab labels. Prices, times and counts use tabular figures so totals line up when they change.

## Layout

- The phone screen is 390 x 844 with a 47 pt status bar and a 34 pt home indicator. Screen margin is 16 pt; spacing steps 4, 8, 12, 16, 20, 24, 32, 40.
- Tab roots (Home, Search, Orders, Account) carry the tab bar. Pushed screens (Restaurant, Basket, Tracking) hide it, as both iOS and Android apps do in checkout flows.
- The primary action sits at the bottom edge in the thumb zone: the basket bar on Home and Restaurant, Place order on Basket, Add to basket in the dish sheet.
- Board mode (wider than 900 px): a slim header, the live phone sticky on the left, eight static frames in a three-column grid (two below 1180 px), and a card that explains how the screens connect. Frames are labelled with number, name and how they are reached (Tab, Pushed, Sheet).
- App mode (480 px and below): the page is the app. The live device fills the viewport with no bezel, the drawn status bar is hidden and real safe areas come from `env(safe-area-inset-*)`.

## Elevation

Flat by default. Grouped rows sit on `surface` with hairline dividers, not shadows. Shadow appears only where something floats: the active order card (soft), sheets and the tracking panel (lifted from below), the toast, and the round buttons over photographs so they read on any image.

## Shape

Rounded but not bubbly: 12 pt for cards, buttons and fields, 10 pt for dish and line photos, 16 pt for sheet tops, pills only for chips, steppers and small buttons. The device frame is generic: a 60 pt outer radius, a 12 pt bezel and no camera cut-out, brand marks or store badges.

## Motion

- Push and pop: 340 ms, `cubic-bezier(.32,.72,0,1)`. The new screen slides in from the right while the old one moves 30% left; pop reverses it.
- Sheets: 360 ms up with the same curve, 260 ms down with `cubic-bezier(.4,0,1,1)`; the scrim fades in 240 ms.
- Small state changes (nav bar going solid, chips, switches): 180 ms.
- `prefers-reduced-motion: reduce` turns every transition and animation to zero; navigation still works and focus still moves.

## Imagery

All photographs are CC0 and listed in `PHOTOS.md`. They were chosen to look like one shoot: daylight, three-quarter view, dishes on warm wood or white tables, no hands, no text. Most come from one rawpixel studio series. A light grade (`saturate(.94) contrast(1.03)`) evens them out.

Shot list:

| Slot | File | Shows |
| --- | --- | --- |
| Restaurant header | photo-interior.webp | A daylight dining room, oak tables |
| Forno Vela card, signature dish | photo-pizza.webp | Pizza with rocket on a wooden peel |
| Pasta dish | photo-pasta.webp | Tagliatelle with mushrooms |
| Small plate | photo-bruschetta.webp | Tomato bruschetta on a board |
| Dessert | photo-tiramisu.webp | A slice of tiramisu |
| Kiri card, ramen | photo-ramen.webp | Shio ramen in a white bowl |
| Baan Saeng card, curry | photo-curry.webp | Green curry in a blue bowl |
| Kefi card, salad | photo-salad.webp | Village salad with feta |
| Yat card, wonton soup | photo-wonton.webp | Wonton noodle soup |
| Lumbre card, tacos | photo-tacos.webp | Two tacos with avocado |
| Rye & Patty card, burger | photo-burger.webp | Mushroom burger on rye |
| Courier | photo-courier.webp | An adult courier, head and shoulders |

To replace them: keep the file names, export WebP at 900 to 1000 px wide (240 px square for the courier), stay under 220 KB each, and keep one light direction across the set. Restaurant cards crop to 2:1, Your usual cards to 3:2, dish rows to a square, so keep the dish centred. The same dish photo may appear on different screens (card, row, sheet, basket line), as it does in real apps, but never twice on one screen.

## Components

See `components.html` for each one standalone at 390 pt.

- **Primary button**: saffron, ink label, 52 pt, full width, 12 pt radius. When it carries a price, label left and price right. Disabled is surface with muted text and an explanation nearby ("Add £3.50 more").
- **Basket bar**: the primary button with an ink count badge on the left and the subtotal on the right. Present on Home and Restaurant whenever the basket is not empty.
- **Chips**: 36 pt pills with a 44 pt hit area. Outline at rest, ink when selected.
- **Restaurant card**: 2:1 photo, name in Headline, muted meta (time, delivery fee, distance), a rating pill, a save button on the photo and an optional saffron promo chip.
- **Dish row**: name, two-line description, price ("From" when options change it). A 100 pt photo with an add button when there is a photo; a plain outlined add button when not. A count badge shows how many are in the basket.
- **Dish sheet**: photo, name, description, required single choice, limited multiple choice (the fourth extra disables at the limit), a kitchen note, and a footer with a stepper and the add button showing the live price.
- **Basket lines**: photo, name, chosen options, line price, a small stepper whose minus becomes a bin at one.
- **Grouped rows**: icon, title, subtitle, trailing chevron, switch or disclosure.
- **Tracking**: map in the top half, a panel that scrolls over it with the arrival time, a four-segment progress bar, the courier card (call and message; numbers are masked), timed steps, and a collapsible receipt.
- **Empty and loading states**: an icon in a circle, one sentence about what happened, one way forward. Loading uses skeleton blocks in the shape of the content.

## Responsive

- 1440: header, sticky live phone at up to 1x scale (scaled to fit the viewport height), three frame columns.
- 1024: two frame columns beside the live phone.
- 768: one column; the intro, then the live phone at full size, then frames two across.
- 360 to 480: the app itself, full bleed, fixed tab bar, safe areas respected.
- Without JavaScript the board shows every screen as a static frame, snapshotted from the same templates.
- No horizontal overflow at 360, 768, 1024 or 1440 (measured).

## Accessibility

- Every touch target is at least 44 x 44 pt. Chips and small buttons extend their hit area with a pseudo-element.
- Sheets are modal dialogs: focus moves in, Tab is trapped, Escape closes the top sheet only, the scrim and a visible close button also close it, and focus returns to the control that opened it.
- The screen behind a sheet is inert. Pushed screens move focus to their back button; the tab bar uses `aria-current="page"`.
- Prices and counts are announced as text (for example "View basket, 3 items, £18.50"); decorative icons are hidden.
- Status bar text over the restaurant photo sits on a scrim measured at 5.33:1 worst case.
- Board frames are pictures of the app: inert and hidden from assistive technology when the live phone is present.

## Do and don't

- Do keep saffron as a fill with ink on it. Don't set saffron text on white.
- Do keep one saffron control per screen as the primary action. Don't add a second saffron button.
- Do use ink for selection. Don't colour selected chips or tips.
- Do keep photographs in one daylight direction. Don't mix in dark, moody or stock-lit shots.
- Do keep totals coming from one pricing function. Don't hard-code a total in a template.
- Don't add brand marks, camera cut-outs or store badges to the device frame.

## Porting to native

### Tokens

px in this file equal pt on iOS and dp on Android.

| Token | Light | Dark | SwiftUI | Compose |
| --- | --- | --- | --- | --- |
| ground | #FFFFFF | #0E0E0F | `Color("Ground")` asset with appearances | `MaterialTheme.colorScheme.background` |
| surface | #F3F3F0 | #1C1C1E | `Color("Surface")` | `surfaceContainer` |
| ink | #151515 | #F2F2EF | `Color("Ink")` | `onBackground` |
| muted | #5C5C57 | #A4A49E | `Color("Muted")` | `onSurfaceVariant` |
| accent | #F4C430 | #F4C430 | `Color("Accent")` | `primary` |
| on-accent | #151515 | #151515 | `Color("OnAccent")` | `onPrimary` |
| danger | #B42318 | #FF8F85 | `Color("Danger")` | `error` |

Spacing scale 4, 8, 12, 16, 20, 24, 32, 40. Radius scale 6, 10, 12, 16, pill.

### Type scale and platform equivalents

| Style | Size/line | iOS | Android (Material 3) |
| --- | --- | --- | --- |
| Large title | 34/41 bold | `.largeTitle` | `headlineLarge` (32) bold |
| Title 1 | 28/34 bold | `.title` | `headlineMedium` |
| Title 2 | 22/28 bold | `.title2` | `titleLarge` |
| Title 3 | 20/25 bold | `.title3` | `titleLarge` (22) |
| Headline | 17/22 semibold | `.headline` | `titleMedium` |
| Body | 17/22 | `.body` | `bodyLarge` (16) |
| Callout | 16/21 | `.callout` | `bodyLarge` |
| Subhead | 15/20 | `.subheadline` | `bodyMedium` (14) |
| Footnote | 13/18 | `.footnote` | `bodySmall` (12) |
| Caption 2 | 11/13 | `.caption2` | `labelSmall` |

Use the platform text style so Dynamic Type and font scaling work; the sizes above are the default size category.

### Bars, safe areas, sheets, motion

- Status bar 47 pt (iPhone 14 to 16 class); use the safe area, not the number.
- Nav bar 44 pt content (52 pt here including the round button's padding); Android top app bar 64 dp.
- Tab bar 49 pt plus the home indicator inset (34 pt); Android navigation bar 80 dp.
- Sheets: the dish sheet opens at the large detent (`.presentationDetents([.large])`; Compose `ModalBottomSheet` with `skipPartiallyExpanded = true`). Confirm and choice sheets fit their content (`.presentationDetents([.height(...)])` or `.medium`). All show a drag indicator.
- Push 340 ms with `cubic-bezier(.32,.72,0,1)`: on iOS use the system push; on Android, Material shared axis X at about 300 ms. Sheet in 360 ms, out 260 ms. Respect Reduce Motion and Remove animations.

### Framework mapping

| Part | SwiftUI | Jetpack Compose | Flutter | React Native |
| --- | --- | --- | --- | --- |
| Tabs | `TabView` | `NavigationBar` + `NavHost` | `NavigationBar` / `CupertinoTabScaffold` | `@react-navigation/bottom-tabs` |
| Push | `NavigationStack` | `NavHost` route | `Navigator.push` / go_router | native-stack |
| Large title | `.navigationBarTitleDisplayMode(.large)` | `LargeTopAppBar` | `CupertinoSliverNavigationBar` / `SliverAppBar.large` | `headerLargeTitle: true` |
| Dish sheet | `.sheet` + detents | `ModalBottomSheet` | `showModalBottomSheet(isScrollControlled: true)` | `@gorhom/bottom-sheet` or `presentation: "formSheet"` |
| Restaurant header | `ScrollView` + toolbar background on scroll | `LargeTopAppBar` with scroll behaviour | `SliverAppBar` with `flexibleSpace` | Animated header on scroll |
| Grouped rows | `List` `.insetGrouped` | `ListItem` in a rounded `Surface` | `CupertinoListSection.insetGrouped` | `SectionList` rows |
| Stepper | custom `HStack` with two buttons | `Row` with two `IconButton`s | `Row` with two `IconButton`s | `Pressable` pair |
| Map | MapKit `Map` with a `MapPolyline` | Maps Compose `Polyline` | `google_maps_flutter` / `flutter_map` | `react-native-maps` |
| Toast | overlay with `.transition(.move(edge: .bottom))` | `SnackbarHost` | `ScaffoldMessenger.showSnackBar` | a toast library or an Animated view |

The drawn map here is a placeholder for a real map SDK; keep the pin colours (restaurant ink, home saffron, courier ringed in saffron) and the route in ink.

### Screens and navigation

| Screen | Reached by | Type |
| --- | --- | --- |
| 01 Home | Tab | Tab root |
| 08 Search | Tab, or the Home search field | Tab root |
| 06 Orders | Tab | Tab root |
| 07 Account | Tab, or the Home avatar | Tab root |
| 02 Restaurant | Home card, search result | Pushed |
| 03 Dish sheet | Dish row, Your usual card, dish result | Sheet (large) |
| 04 Basket and checkout | Basket bar, Reorder | Pushed |
| 05 Order tracking | Place order (replaces the stack over the Orders tab), the order in progress | Pushed |
| Confirm and choice sheets | New basket, replace basket, address, payment, sign out | Sheet (fit) |
