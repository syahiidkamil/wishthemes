---
version: alpha
name: HRIS Admin Dashboard
description: Teasel, the HR workspace of Pennock Instruments, an invented 64 person instrument maker in Bristol. A warm white ground, white cards, a light sidebar that folds to an icon rail, Rethink Sans with tabular figures, and one deep plum accent kept for the current place, the primary action and data. Overview, directory, org chart, leave calendar and a payroll run that all read from one data set, so every figure agrees.

colors:
  bg: "#F6F3EF"
  on-bg: "#231B1E"
  sidebar: "#FCFBF9"
  surface: "#FFFFFF"
  on-surface: "#231B1E"
  surface-2: "#FBF9F7"
  surface-3: "#F1ECE7"
  line: "#E9E3DD"
  line-strong: "#D9D1C9"
  line-control: "#968B85"
  ink: "#231B1E"
  ink-2: "#594F52"
  ink-3: "#6F6467"
  accent: "#7A2E4A"
  on-accent: "#FFFFFF"
  accent-hover: "#682640"
  accent-soft: "#F5E9EE"
  on-accent-soft: "#6A2741"
  accent-ink: "#7A2E4A"
  accent-tint: "#FBF4F7"
  series-2: "#CFC5BD"
  pos: "#2E6A4E"
  pos-soft: "#E6F1EA"
  on-pos-soft: "#285E45"
  warn: "#8A5A12"
  warn-soft: "#FAEFDB"
  on-warn-soft: "#7D5110"
  neg: "#A8392B"
  neg-soft: "#FAE9E6"
  on-neg-soft: "#973326"
  info: "#3D5C80"
  info-soft: "#E7EDF5"
  on-info-soft: "#375373"
  leave-annual: "#EBD5DE"
  leave-annual-edge: "#7A2E4A"
  on-leave-annual: "#5E2238"
  leave-sick: "#F1E3CD"
  leave-sick-edge: "#A8742A"
  on-leave-sick: "#6B4610"
  leave-parental: "#DDE8E3"
  leave-parental-edge: "#4C7A69"
  on-leave-parental: "#2C4F42"
  leave-other: "#E8E3DE"
  leave-other-edge: "#8A7F79"
  on-leave-other: "#4A4144"
  weekend: "#F7F4F0"
  holiday: "#F3ECE4"
  avatar-1: "#EFE4DA"
  on-avatar-1: "#6A4B33"
  avatar-2: "#E2EAE4"
  on-avatar-2: "#3E5A48"
  avatar-3: "#E8E2EC"
  on-avatar-3: "#574A60"
  avatar-4: "#F0E0E4"
  on-avatar-4: "#6E3A4A"
  avatar-5: "#E3E7EE"
  on-avatar-5: "#44526A"
  toast: "#231B1E"
  on-toast: "#F7F2F3"
  toast-muted: "#C3B7BA"

typography:
  figure:
    fontFamily: "Rethink Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 30px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.025em
  run-net:
    fontFamily: "Rethink Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 34px
    fontWeight: 600
    lineHeight: 40px
    letterSpacing: -0.03em
  page-title:
    fontFamily: "Rethink Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.02em
  run-figure:
    fontFamily: "Rethink Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.015em
  card-title:
    fontFamily: "Rethink Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: -0.005em
  body:
    fontFamily: "Rethink Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0
  button:
    fontFamily: "Rethink Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 13.5px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0
  body-sm:
    fontFamily: "Rethink Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0
  table-head:
    fontFamily: "Rethink Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 12.5px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0
  nav-label:
    fontFamily: "Rethink Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0
  badge:
    fontFamily: "Rethink Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0

rounded:
  xs: 4px
  sm: 6px
  md: 8px
  lg: 10px
  card: 12px
  pill: 999px

spacing:
  gutter: 32px
  gutter-mobile: 16px
  gap: 16px
  gap-mobile: 12px
  card-pad: 20px
  card-pad-mobile: 16px

layout:
  sidebar-width: 264px
  sidebar-rail: 68px
  topbar-height: 60px
  page-max: 1680px
  grid: 12 columns, cards span 3, 4, 5, 7, 8 or 12
  breakpoints: 1279px (KPI pairs), 1100px (secondary table columns go), 1023px (sidebar becomes a drawer), 767px (single column), 480px (phone tightening)

components:
  sidebar:
    background: "{colors.sidebar}"
    border: "1px solid {colors.line}"
    width: 264px
    rail-width: 68px
    nav-link-height: 34px
    nav-link-active-background: "{colors.accent-soft}"
    nav-link-active-text: "{colors.on-accent-soft}"
    nav-link-active-icon: "{colors.accent}"
    badge-background: "{colors.accent}"
    badge-text: "{colors.on-accent}"
  card:
    background: "{colors.surface}"
    border: "1px solid {colors.line}"
    radius: "{rounded.card}"
    padding: 20px
  button-primary:
    background: "{colors.accent}"
    text: "{colors.on-accent}"
    hover: "{colors.accent-hover}"
    height: 36px
    radius: "{rounded.md}"
  button:
    background: "{colors.surface}"
    text: "{colors.ink}"
    border: "1px solid {colors.line-strong}"
    height: 36px
    radius: "{rounded.md}"
  button-approve:
    background: "{colors.accent-soft}"
    text: "{colors.on-accent-soft}"
    height: 30px
  badge:
    height: 22px
    radius: "{rounded.pill}"
    active: "{colors.pos-soft} / {colors.on-pos-soft}"
    probation: "{colors.warn-soft} / {colors.on-warn-soft}"
    on-leave: "{colors.info-soft} / {colors.on-info-soft}"
    notice: "{colors.neg-soft} / {colors.on-neg-soft}"
    starting: "{colors.accent-soft} / {colors.on-accent-soft}"
  table:
    head-background: "{colors.surface-2}"
    head-text: "{colors.ink-3}"
    row-height: 60px
    selected-row: "{colors.accent-tint}"
  leave-bar:
    annual: "{colors.leave-annual} with a 3px {colors.leave-annual-edge} left edge"
    pending: "stripes of {colors.leave-annual} and {colors.surface}, dashed edge"
  toast:
    background: "{colors.toast}"
    text: "{colors.on-toast}"
  avatar:
    size: 32px
    initials: "five quiet pairs, avatar-1 to avatar-5"
---

# Teasel: HRIS Admin Dashboard

Teasel is the HR workspace of Pennock Instruments, an invented company of 64 people who design and build test instruments in Bristol and Avonmouth. Freya Strandberg, the Head of People, is signed in on Thursday 3 December 2026. Every name, email address, phone number and figure is invented. Emails use the reserved `pennock.example` domain and phone numbers sit in the UK drama range (0117 496 0xxx).

## Character

A people tool should feel calm and warm without being soft. The ground is a warm white, the cards are plain white with a hairline, the sidebar is a lighter warm white so it reads as part of the page rather than a dark frame. One deep plum, `#7A2E4A`, marks the current place, the primary action, the count that needs Freya, and the data in charts. Status colours (green for active and approved, amber for probation and pending, blue for leave, brick for notice) are muted and never share a hue with the accent.

## Type

Rethink Sans, one family at 400, 500, 600 and 700. It has true tabular figures, which every money column, count and date uses, so £311,655.11 and £20,100.01 line up digit for digit. Headings are 600 with slight negative tracking; body copy is 14px on 20px. Pence are set smaller and lighter in the two hero figures, never elsewhere.

## Layout

A 264px sidebar and a sticky 60px top bar, then a 12 column grid with 16px gaps and a 32px gutter. Overview reads in three bands: four KPI cards, then the department chart beside the approvals queue, then three lists (away this week, joiners and leavers, anniversaries and probation reviews). Medium density: table rows are 60px, cards pad 20px, radius 8 for controls and 12 for cards.

## The sidebar

Brand, a company switcher (a second company opens a designed "not in this demo" page), three labelled groups with icons, a count badge on Time off that follows the approvals queue, and a Payroll group that expands and collapses. Reports, Settings and the signed in user sit at the foot, and the user opens a menu. The button in the top bar or the `[` key folds it to a 68px rail with tooltips; the badge becomes a dot and Payroll opens a flyout. Below 1024px it becomes a drawer over a scrim with focus trapped, Escape to close, and focus returned to the menu button. No state is stored: the theme follows the system until you press the light and dark button in the top bar, and then it stays on your choice, and the rail resets on reload.

## Views

- **Overview:** headcount with its 30 day change, who is away today, open roles, next payroll, headcount by department against 30 days, 90 days or 12 months ago, the approvals queue (Approve and Decline update the counts, the sidebar badge, the calendar and balances, with Undo), and three short lists.
- **Employees:** a directory of 65 (64 plus a starter) with search, department filter, status tabs, sort on every column, pagination, row selection with a bulk bar, and a profile drawer with contact, manager, leave balance, recent time off and documents.
- **Org chart:** a real reporting tree in Miller columns with drawn connectors. Arrow keys move through it, Right opens a team.
- **Time off:** a month timeline with weekends, bank holidays and today marked, pending leave striped, a requests list with tabs, and annual leave balances.
- **Pay runs:** the December run (gross, tax, NI and pension, net, cost to Pennock), a department table whose rows add up to the totals, the changes since November that add up to the difference, and six months of history.

## Numbers that agree

Payroll is computed per person each month with simplified UK rules (personal allowance, 20, 40 and 45 percent bands, employee NI at 8 and 2 percent, 5 percent employee and 3 percent employer pension, employer NI at 15 percent above the secondary threshold), rounded per payslip and then summed. Department rows sum to the run totals; the Overview "Next payroll" is the same number as Pay runs; joiners are paid pro rata by calendar day. Leave days count working days only, skipping weekends and the bank holidays of England.

## Imagery

Twelve stock portraits from StockSnap, all CC0, cropped square to head and shoulders on plain or soft backgrounds and shipped as 256px WebP (about 5 KB each). They are a mix of ages and backgrounds. Everyone else shows initials on one of five quiet tints, which is honest for an HR tool: most people never upload a photo. No text is ever set on a photograph. See `PHOTOS.md` for sources and licences, which are not covered by the MIT licence.

## Dark mode

The same structure on a near black warm ground (`#131011`) with surfaces one step lighter. The accent lifts to a dusty rose `#DE9AB2` with near black text on it (7.9:1). Toasts invert to a light chip.

## Accessibility

All text pairs measure at least 4.5:1 in both themes (lowest: ink-3 on surface-3, 4.84:1 light); control borders are at least 3:1. Every control works by keyboard: menus move with arrow keys, tabs with arrow keys, the palette with arrow keys and Enter, and Escape closes the top layer and returns focus. Route changes move focus to the page title. Motion is reduced when the system asks.

## Do and don't

- Do keep plum for the current place, the primary action, the count that needs Freya and chart data. Don't add a second accent or let a status colour share its hue.
- Do compute every figure per person and sum it, so department rows add to the run and Overview's "Next payroll" equals Pay runs. Don't type a total into the markup.
- Do set every money column, count and date in tabular figures. Don't shrink pence anywhere but the two hero figures.
- Do show a portrait only where a person would have uploaded one, and initials on a quiet tint everywhere else. Don't set text on a photograph.
- Do stay with Rethink Sans at 400 to 700. Don't add a display face or a fourth status colour.

## Adaptation boundaries

Five views are built: Overview, Employees, Org chart, Time off and Pay runs. Attendance, Payslips, Pensions and tax, Benefits, Open roles, Candidates, Reports, Settings, Help centre, the second company and Add a company open a designed "not in this demo" page; build those in the same card and table language before linking them. There is no sign-in or backend: people, leave and pay are seeded in the page script, and approvals reset on reload. Pay uses simplified UK rules for the demo, not a payroll engine.
