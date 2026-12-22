---
version: alpha
name: "Digital Bank Site / Caudal"
description: "Marketing page for Caudal, an invented Colombian digital bank, built around one theft: three emergencies as tabs, a clock-time timeline, a working phone, and two lists that say what stops and what still arrives. White ground, one teal, Rosario only, no photographs."

colors:
  ground: "#FFFFFF"
  on-ground: "#101E22"
  ink: "#101E22"
  on-ink: "#FFFFFF"
  muted: "#546468"
  accent: "#0B6470"
  on-accent: "#FFFFFF"
  accent-hover: "#084E57"
  tint: "#EAF5F6"
  on-tint: "#101E22"
  line: "#DCE5E6"
  edge: "#728689"
  frame: "#101E22"

typography:
  h1:
    fontFamily: "Rosario, system-ui, -apple-system, sans-serif"
    fontSize: 68px
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: -0.02em
  h1-mobile:
    fontFamily: "Rosario, system-ui, -apple-system, sans-serif"
    fontSize: 31px
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: -0.02em
  h2:
    fontFamily: "Rosario, system-ui, -apple-system, sans-serif"
    fontSize: 40px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.015em
  h3:
    fontFamily: "Rosario, system-ui, -apple-system, sans-serif"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.01em
  status-heading:
    fontFamily: "Rosario, system-ui, -apple-system, sans-serif"
    fontSize: 24px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.01em
  tab-title:
    fontFamily: "Rosario, system-ui, -apple-system, sans-serif"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: 0em
  body:
    fontFamily: "Rosario, system-ui, -apple-system, sans-serif"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
  timeline:
    fontFamily: "Rosario, system-ui, -apple-system, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0em
    fontVariantNumeric: "tabular-nums lining-nums"
  phone:
    fontFamily: "Rosario, system-ui, -apple-system, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0em
    fontVariantNumeric: "tabular-nums lining-nums"
  phone-total:
    fontFamily: "Rosario, system-ui, -apple-system, sans-serif"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0em
    fontVariantNumeric: "tabular-nums lining-nums"
  meta:
    fontFamily: "Rosario, system-ui, -apple-system, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0em

rounded:
  control: 10px
  panel: 16px
  stage: 24px
  phone: 40px
  pill: 99px

spacing:
  base: 4px
  s-1: 4px
  s-2: 8px
  s-3: 12px
  s-4: 16px
  s-6: 24px
  s-9: 36px
  section: 112px
  section-phone: 72px

layout:
  content-max: 1216px
  page-pad: "clamp(20px, 6vw, 112px)"
  header-height: 68px
  emergency-columns: "minmax(280px, 420px) minmax(620px, 1fr)"
  phone-width: 320px
  phone-height: 580px
  breakpoint-timeline-below: 1059px
  breakpoint-accounts-stack: 899px
  breakpoint-phone: 759px

components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.control}"
    height: 44px
  button-secondary:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    borderColor: "{colors.edge}"
    rounded: "{rounded.control}"
    height: 44px
  emergency-tab-selected:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.ink}"
    borderColor: "{colors.accent}"
    height: 74px
  timeline-entry-current:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
  stage:
    backgroundColor: "{colors.tint}"
    rounded: "{rounded.stage}"
    padding: 24px
  phone-banner:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    rounded: "{rounded.control}"
---

## Intent

The page answers one question a bank customer has at the worst possible moment: my phone is gone,
what can still happen to my money? So the hero is not a promise with a picture of the product. It is
the headline, the three emergencies as tabs, and the product working.

The one quiet decision: every emergency shows **Stops** and **Still arrives** side by side. People
hesitate to freeze an account because they fear their salary will bounce, so the page answers that
before the button is pressed. A consequence that has not happened yet has a dashed circle and says
what would cause it; once it happens it turns to ink and carries the minute.

The anatomy was taken from real bank safety pages, one pattern each: an "if you have an issue" list
(Revolut), one next step per problem (bunq), the app saying whether the bank is really calling
(Monzo), lock-from-another-device instructions with plain consequences (Apple support), accounts as
columns over one row order (N26), a verb in the top bar (Nequi). None of their layouts is
reproduced.

## Colour

White ground, ink, and one teal. Teal marks the safe action, the current minute and the brand mark.
Nothing else gets a hue: a frozen card and the "not on a call" banner are ink, so that urgency reads
without red. Purple and yellow are avoided because two well-known Colombian brands own them.

| Text on ground | Ratio |
|---|---|
| ink on white | 17.06 |
| muted on white | 6.18 |
| teal on white, white on teal | 6.84 |
| ink on tint | 15.35 |
| muted on tint | 5.56 |
| teal on tint | 6.15 |
| white on ink | 17.06 |
| edge as a control border, on white and on tint | 3.83, 3.44 |

`line` is for dividers only; anything a finger has to find is bordered with `edge`.

## Type

Rosario only, 400 to 600. Its digits are tabular as served and keep their width in bold, which was
measured before it was chosen, so money columns and clock times line up with no mono face. Figures
carry `tabular-nums lining-nums`. Money is written through `Intl` with the `es-CO` grouping
(`COP 4.191.900`).

## Layout

- Header, 68px, sticky: mark, three links, one verb button (**Lock my app**).
- Emergency: a one-line headline at 1440px (two sentences on two lines on a phone), three tabs, then
  the timeline (times in their own column) beside a tinted stage holding the phone and the two lists.
  Below 1060px the timeline moves under the stage.
- Four accounts: a label column and four articles on a shared subgrid; below 900px each account
  stacks with its own labels.
- 4x1000: explanation and worked examples beside one account's exempt meter.
- Set up: three steps, two text buttons and a labelled QR placeholder on a tinted closing band.

## Elevation and shape

Flat. One soft shadow under the phone. Controls 10px, panels 16px, the stage 24px, the phone 40px.

## Motion

The phone screen fades in over 160ms when it changes, controls ease over 140ms. All of it stops
under `prefers-reduced-motion`, and so does smooth scrolling.

## Imagery

No photographs, on purpose: the phone interface, drawn in HTML from the data, is the picture, and a
stock crowd scene would bring faces and decoration. To make it yours, change the data object in
`index.html` (balances, ledger, scenario times, accounts) and every figure follows. If your brand
needs a photograph, the closing band is the place: one street-level picture of a commute in your
city, evening light, no faces in focus, no signs or logos, never behind text.

## Components

- **Emergency tab**: icon, title, day and time. Real tabs with arrow, Home and End keys.
- **Timeline entry**: a button. Pressing it shows the phone and both lists at that minute.
- **Phone**: screens for the lock page (opened with the recovery word), the two-step unfreeze (face check,
  then the recovery word), a transfer
  code that states what it would pay, and a charge with its report.
- **Stops / Still arrives**: waiting (dashed circle), stopped (barred circle and time), arriving
  (check).
- **Account column**: name, purpose, five values; the story's own accounts are labelled, none is
  ranked.
- **Exempt meter**: used against the monthly limit, with the outflows that add up to it.

## Data rules

- One data object. Balances are the opening figures plus every ledger entry up to the minute shown.
- Total = available + pockets. Locking, freezing, refused and cancelled attempts change nothing.
- 4x1000 is 0.4% of what leaves. The exempt limit is 350 UVT a month; 2026 UVT is COP 52,374, so
  COP 18,330,900. In practice one account is marked as exempt. Congress approved a tax reform on 21
  December 2026, with the president's signature pending: check the rule before publishing, and keep
  the date on the page.
- Rates, fees, limits, the dispute deadline and every person and merchant are invented.

## Responsive behaviour

From 360px. The menu collapses the three links and keeps **Lock my app** visible. Tabs stack in one
box. The stage runs edge to edge. Account rows become label and value pairs below 600px. Pressing a
timeline entry brings the phone back into view when it is off screen.

## Accessibility

One `h1`, landmarks, skip link, tabs with roving focus, timeline entries as buttons with
`aria-current="step"`, changes announced in a polite live region, keyboard focus kept after the
phone or the timeline redraws, a wrong word reported next to its field, controls at least 44px tall.
Not tested with a screen reader.

## Do and don't

- Do say what keeps working next to every switch that stops something.
- Do keep a refused charge visible and struck through.
- Don't promise a refund, a return or "your money is always safe": a charge that went through stays
  on the statement, marked disputed.
- Don't add a licence, deposit insurance or supervisor claim unless it is true for your bank.
- Don't add a second accent, a rendered card, store badges or a scannable-looking QR code.
