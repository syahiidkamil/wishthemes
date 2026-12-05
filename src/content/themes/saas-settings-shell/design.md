---
version: alpha
name: "SaaS Settings Shell / Wortlaut"
description: "Account and workspace settings shell for Wortlaut, an invented transcription and subtitling service used by Kaltwasser Film GmbH in Hamburg. Top bar, centred container with a sticky section list, neutral ink controls on a warm off-white ground, a role picker that explains what the chosen role can see and what it costs, and an inline prorated seat quote."

colors:
  ground: "#F6F6F4"
  on-ground: "#161616"
  surface: "#FFFFFF"
  on-surface: "#161616"
  surface-2: "#ECECE8"
  on-surface-2: "#161616"
  ink: "#161616"
  on-ink: "#FFFFFF"
  ink-2: "#404040"
  ink-3: "#606060"
  line: "#E2E2DE"
  line-strong: "#7F7F7A"
  ok: "#1A7F43"
  warn: "#8F5A00"
  warn-tint: "#FBF0DA"
  on-warn-tint: "#8F5A00"
  fail: "#C22A26"
  fail-tint: "#FBE9E8"
  on-fail-tint: "#C22A26"
  neutral: "#5E6570"

typography:
  page-title:
    fontFamily: "SUSE, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: 0
  signin-title:
    fontFamily: "SUSE, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: 0
  view-title:
    fontFamily: "SUSE, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0
  panel-title:
    fontFamily: "SUSE, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0
  body:
    fontFamily: "SUSE, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0
  table:
    fontFamily: "SUSE, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0
  button:
    fontFamily: "SUSE, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0
  label:
    fontFamily: "SUSE, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0
  caption:
    fontFamily: "SUSE, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 12.5px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0
  tag:
    fontFamily: "SUSE, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 12px
    letterSpacing: 0
  mono:
    fontFamily: "'SUSE Mono', ui-monospace, 'SF Mono', Menlo, monospace"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0

rounded:
  control: 8px
  panel: 12px
  dialog: 14px
  pill: 999px

spacing:
  space-1: 4px
  space-2: 8px
  space-3: 12px
  space-4: 16px
  space-5: 20px
  space-6: 24px
  space-8: 32px
  space-12: 48px
  space-24: 96px

layout:
  topbar-h: 60px
  container-w: 1120px
  nav-w: 208px
  layout-gap: 48px
  row-label-w: 200px
  control-h: 40px
  control-h-sm: 32px
  dialog-w: 560px
  dialog-sm-w: 460px
  signin-w: 360px

components:
  topbar:
    backgroundColor: "{colors.surface}"
    borderBottom: "1px {colors.line}"
    height: 60px
  section-link-current:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.line}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: 40px
  panel:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.line}"
    rounded: "{rounded.panel}"
    shadow: none
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    rounded: "{rounded.control}"
    height: 40px
  button-outline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.line-strong}"
    rounded: "{rounded.control}"
    height: 40px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.line-strong}"
    rounded: "{rounded.control}"
    height: 40px
  tag-quiet:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink-3}"
    rounded: "{rounded.pill}"
    height: 20px
  status-invited:
    backgroundColor: "{colors.warn-tint}"
    textColor: "{colors.warn}"
    rounded: "{rounded.pill}"
    height: 22px
  status-expired:
    backgroundColor: "{colors.fail-tint}"
    textColor: "{colors.fail}"
    rounded: "{rounded.pill}"
    height: 22px
  meter:
    trackColor: "{colors.line}"
    fillColor: "{colors.ink}"
    height: 6px
    rounded: "{rounded.pill}"
  consequence-strip:
    backgroundColor: "{colors.ground}"
    borderColor: "{colors.line}"
    rounded: "{rounded.control}"
  seat-panel:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.line-strong}"
    rounded: 10px
  dialog:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.line}"
    rounded: "{rounded.dialog}"
    width: 560px
    shadow: "0 1px 2px rgba(22, 22, 22, 0.06), 0 16px 40px -12px rgba(22, 22, 22, 0.28)"
  toast:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.line-strong}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    shadow: "0 1px 2px rgba(22, 22, 22, 0.06), 0 16px 40px -12px rgba(22, 22, 22, 0.28)"
  focus-ring:
    color: "{colors.ink}"
    width: 2px
    offset: 2px
---

# design.md: SaaS Settings Shell / Wortlaut

This document specifies the design system, interaction contracts and data invariants of `saas-settings-shell`. `index.html` is a single self-contained HTML file with inline CSS and vanilla JavaScript, zero build steps and zero external scripts.

## Overview and intent

**Wortlaut** (`wortlaut.example`) is an invented transcription and subtitling service operated by Wortlaut Software GmbH in Hamburg. The workspace shown is **Kaltwasser Film GmbH**, a nine-person video production company in Hamburg-Ottensen producing corporate and documentary films subtitled in German and English.

The signed-in user is **Sabine Köhler**, the Owner. The clock is fixed at **Saturday 5 December 2026, 09:40** (Central European Time). A freelance editor starts on Monday 7 December. Sabine wants to invite them as an Editor, and she has two practical questions before pressing a button:

1. What can this person see (and specifically, can they see billing)?
2. All 7 of 7 seats are in use. What will adding one seat cost on the next invoice?

The shell is deliberately calm and conventional in anatomy: a 60px top bar, a 1120px centred container, a 208px sticky section list on the left, and crisp unshadowed white panels on the right. There is no left application sidebar, no KPI card row, no chart, no marketing hero and no plan upgrade banner. The theme's one quiet decision is the **consequence strip** inside the role picker: it reads the permission matrix and the plan rate live and states in plain words what the selected role can see, what it cannot see, what it cannot do and whether it takes a paid seat, paired with an inline prorated seat quote when no seat is free.

## Colour

There is **no accent hue**. The neutral palette is the product's identity: near-black ink (`#161616`) buttons, focus rings, meters and ticks on white panels (`#FFFFFF`) resting on a warm off-white ground (`#F6F6F4`). A settings screen is administrative work; an accent colour adds visual competition without adding information.

Colour appears only as status and always with a glyph and a word, never colour alone:

- `--warn` (`#8F5A00`) on `--warn-tint` (`#FBF0DA`) with a clock icon for `Invited`.
- `--fail` (`#C22A26`) on `--fail-tint` (`#FBE9E8`) with an alert icon for `Expired`, and `--fail` on `--surface` for inline validation errors.
- `--ok` (`#1A7F43`) with a check-circle icon on `--surface` for saved/sent feedback. `--ok` is never set on a tint (its contrast on a green tint drops to 4.42:1 and fails AA).
- `--neutral` (`#5E6570`) for quiet status glyphs.
- `--line` (`#E2E2DE`) is decorative only (panel edges, table rules, dividers). Control boundaries (inputs, selects, outline buttons, radio rings, unchecked switches, dashed empty avatars) always use `--line-strong` (`#7F7F7A`), which clears 3:1 against both `--surface` and `--ground`.

### Measured WCAG 2 contrast

Every text pair clears 4.5:1; every control edge, focus ring and meter clears 3:1.

| Foreground | Background | Role | Measured ratio |
|---|---|---|---|
| `--ink` (`#161616`) | `--surface` (`#FFFFFF`) | Primary text, headings, ticks | 18.10 |
| `--ink` (`#161616`) | `--ground` (`#F6F6F4`) | Page headings, nav active text | 16.72 |
| `--ink` (`#161616`) | `--surface-2` (`#ECECE8`) | Initials avatars, hovered controls | 15.28 |
| `--on-ink` (`#FFFFFF`) | `--ink` (`#161616`) | Primary button text, topbar avatar | 18.10 |
| `--ink-2` (`#404040`) | `--surface` (`#FFFFFF`) | Secondary text, row labels | 10.37 |
| `--ink-2` (`#404040`) | `--ground` (`#F6F6F4`) | Section list items, descriptions | 9.58 |
| `--ink-3` (`#606060`) | `--surface` (`#FFFFFF`) | Captions, emails, muted metadata | 6.29 |
| `--ink-3` (`#606060`) | `--ground` (`#F6F6F4`) | Page subtitles, footnotes | 5.81 |
| `--ink-3` (`#606060`) | `--surface-2` (`#ECECE8`) | Quiet tags (`You`, `Seat`, `This session`) | 5.31 |
| `--line-strong` (`#7F7F7A`) | `--surface` (`#FFFFFF`) | Input, select and outline button borders | 4.02 |
| `--line-strong` (`#7F7F7A`) | `--ground` (`#F6F6F4`) | Dashed empty avatars, controls on ground | 3.72 |
| `--ok` (`#1A7F43`) | `--surface` (`#FFFFFF`) | Saved confirmation glyph | 5.05 |
| `--warn` (`#8F5A00`) | `--surface` (`#FFFFFF`) | Warning text on surface | 5.78 |
| `--warn` (`#8F5A00`) | `--warn-tint` (`#FBF0DA`) | `Invited` status tag | 5.12 |
| `--fail` (`#C22A26`) | `--surface` (`#FFFFFF`) | Inline field errors | 5.75 |
| `--fail` (`#C22A26`) | `--fail-tint` (`#FBE9E8`) | `Expired` status tag | 4.91 |
| `--fail` (`#C22A26`) | `--ground` (`#F6F6F4`) | Error text on ground | 5.31 |
| `--neutral` (`#5E6570`) | `--surface` (`#FFFFFF`) | Quiet status glyphs | 5.88 |
| `--ink` (`#161616`) | `--line` (`#E2E2DE`) | Seat and minutes meter fills | 13.93 |

## Typography

One Google Fonts stylesheet loads two paired families:

- **SUSE** (`400, 500, 600, 700`), fallback `ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif`, for all interface copy, headings and tables.
- **SUSE Mono** (`400, 500`), fallback `ui-monospace, 'SF Mono', Menlo, monospace`, for structured identifiers: invoice numbers (`WL-K0412-0006`), VAT numbers (`DE 311 487 906`), IBAN and card last four digits, SEPA mandate references (`WL-M-0412-01`), workspace addresses (`kaltwasser-film.wortlaut.example`), SSO domains and the six-digit sign-in code field.

Both SUSE and SUSE Mono have tabular figures with zero advance spread across weights 400 to 700, so bold totals align under regular rows without column drift. Every amount, count, percentage, date and relative time still sets `font-variant-numeric: tabular-nums lining-nums`. SUSE carries complete German character coverage (`ä`, `ö`, `ü`, `Ä`, `Ö`, `Ü`, `ß`, `Ø`), required for Hamburg company and staff names (Köhler, Brüggemann, Fröhlich, Meißner, Lüdemann, Schäfer).

Sentence case is used everywhere. There are no all-caps micro-labels and no letter-spacing tricks.

| Role | Family | Size / line height | Weight | Colour |
|---|---|---|---|---|
| Page title (`h1`, settings) | SUSE | 28px / 1.2 | 600 | `--ink` |
| Sign-in title (`h1`, sign-in) | SUSE | 26px / 1.25 | 600 | `--ink` |
| View heading (`h2`) | SUSE | 22px / 1.3 | 600 | `--ink` |
| Panel heading (`h3`) | SUSE | 16px / 1.4 | 600 | `--ink` |
| Base body | SUSE | 15px / 1.5 | 400 | `--ink` |
| Table and settings rows | SUSE | 14px / 1.4 | 400 | `--ink` |
| Buttons and nav items | SUSE | 14px / 1.0 | 500 | `--ink` or `--on-ink` |
| Labels and table headers | SUSE | 13px / 1.4 | 500 | `--ink-2` |
| Captions and footnotes | SUSE | 12.5px / 1.4 | 400 | `--ink-3` |
| Tags (`You`, `Seat`, status) | SUSE | 12px / 1.0 | 500 | role-dependent |
| Identifiers | SUSE Mono | 13px / 1.4 | 400 | `--ink` or `--ink-3` |

## Layout

- **Top bar:** full width, `60px` tall, `--surface`, `1px solid var(--line)` below. Its inner row aligns to the `1120px` container with `24px` side padding. Left: Wortlaut wordmark, hairline separator, workspace switcher menu button, and three product links (`Projects`, `Glossaries`, `Exports`, each a stub toast). Right: user avatar menu button (`SK` in an ink circle plus `Sabine` from `1024px` up). `Settings` is not a top link; the page heading says where you are. On `#/signin`, the top bar keeps only the wordmark.
- **Settings container:** `1120px` max width, centred, `16px` top padding, `24px` horizontal padding. The page head carries the sole `<h1>` (`Settings`) and one muted line (`Kaltwasser Film, Team plan`), then `20px` before the grid. The top is kept tight on purpose: at 1440x900 the whole first Members view, down to the amber `Invited` and red `Expired` rows, sits inside the viewport (the last row ends at 892px).
- **Two-column settings grid:** `208px` sticky section list (`top: 24px`), `48px` gap, and `minmax(0, 1fr)` content column (`864px` at 1440px). Below the five links in the section list sits nothing else.
- **Three-column settings row:** used on General, Billing details, Payment method and Security (not on Members). Label at left (`200px`, `13px`, `500`, `--ink-2`), value in the middle (`minmax(0, 1fr)`), text action button at the right (`auto`). Rows are separated by `1px solid var(--line)`.

## Elevation and borders

Panels sit flush on `--ground` with a `1px solid var(--line)` border and **no drop shadow**. Only floating layers (dialogs, floating menus and toasts) cast a shadow:

```css
--shadow-float: 0 1px 2px rgba(22, 22, 22, 0.06), 0 16px 40px -12px rgba(22, 22, 22, 0.28);
```

Menus render in a fixed top-level portal (`#menu-portal`) computed from the trigger's bounding rectangle so panels and scroll containers never clip a row menu.

## Shape

Built on a `4px` spacing grid (`4, 8, 12, 16, 20, 24, 32, 48, 96px`).

- Controls (buttons, inputs, selects, section links, consequence strip, toasts): `8px` radius.
- Panels: `12px` radius, `20px` padding, `16px 20px` row padding, `24px` between stacked panels, `32px` section gaps.
- Dialogs: `14px` radius (`14px 14px 0 0` as bottom sheets under `600px`).
- Tags, avatars, meter tracks and switch tracks: `999px` pill radius.
- Control heights: `40px` standard, `32px` compact (inline edit buttons and table row actions), `44px` minimum on narrow touch viewports (`<= 760px`).

## Motion

Subtle, functional transitions with no scroll reveals and no decorative loops:

- Dialogs and menus: fade in with a `4px` vertical rise over `120ms` (`cubic-bezier(0.2, 0, 0, 1)`).
- Seat and minutes meters: fill once on Billing mount via `scaleX(0 -> 1)` over `400ms`, then smoothly transition `width` when seats are added.
- Toasts: `8px` vertical slide over `120ms`; auto-dismiss after `5s`.
- All animations and transitions collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

## Imagery

None. A real SaaS settings shell has no photographs, illustrations or hero art. Members use `32px` initials circles on `--surface-2` (`--ink` text); pending and expired invites use an empty `32px` circle with a `1px dashed var(--line-strong)` border. The small set of interface icons are Lucide-style inline SVGs (ISC licence, `stroke-width: 1.75`). The Wortlaut mark is an original `20x20` inline SVG speech-bracket composed of two vertical bars of unequal height.

## Components

1. **Top bar:** `60px` `--surface` bar with wordmark, workspace switcher menu (current workspace checked, `Create a workspace` stub), three product stub buttons (`Projects`, `Glossaries`, `Exports`) that collapse into a `Menu` button below `800px`, and the ink avatar menu (`Settings`, `Your profile` stub, `Sign out`).
2. **Section list:** `<nav aria-label="Settings sections">` with five `40px` links (`General`, `Members`, `Roles`, `Billing`, `Security`), each with a `16px` line icon. The active link carries `aria-current="page"`, `--surface` fill, `1px --line` border and weight `600`.
3. **Panel:** `--surface` container with `1px --line` border, `12px` radius and no shadow. Optional `.panel-head` (`16px` `600` heading) and `.panel-block` sections separated by `1px --line`.
4. **Settings row:** three-column grid (`200px` label, value, right-aligned text action). Editable rows (`Workspace name`, `Billing email`, `VAT number`) swap the value in place for an inline form with `Save`, `Cancel`, `Escape` handling and inline validation.
5. **Members table:** semantic `<table>` with `56px` rows across `User`, `Role`, `Last active` and `Actions`. Sabine's own row (`S.currentUser`) shows `Just now` and a quiet `You` tag. Paid roles (`Owner`, `Admin`, `Editor`) show a quiet `Seat` tag (except expired rows). `Invited` and `Expired` tags pair status colour with a clock or alert glyph and expiry title. Expired rows sit last, dimmed by weight (`400`) and `--ink-3` rather than opacity, and appear only under `All roles`. The sole Owner's `Change role` and `Remove from workspace` menu items are `aria-disabled="true"` with the exact plain-text reason from `Wort.canRemove` displayed directly beneath them inside the menu.
6. **Role picker and consequence strip:** a bordered radio group of the five roles showing each role's name, one-line blurb and `Takes a seat` or `No seat` tag. Directly beneath sits the consequence strip computed live from `Wort.roleSentence(S, roleId)` (`see`, optional `cannot`, optional `doNot` and `seat`; a line that is `null` is not drawn). The `Cannot do` line is built from the Roles matrix through `S.actions` (upload media, edit transcripts and subtitles, approve subtitle versions, delete a project) and shown only for a role that can see projects, so Editor reads `Cannot do: Approve subtitle versions.` and Reviewer reads `Cannot do: Upload media, Edit transcripts and subtitles, Delete a project.` while Owner, Admin and Billing have no such line, updating immediately on change and scrolling into view inside the dialog body.
7. **Seat panel:** shared component embedded inside **Invite member**, **Change role** (when moving from a free role to a paid role with zero free seats) and **Add seats** (from Billing or the Members heading). Driven entirely by `Wort.quote(S, n)`: leads in `15px` `600` with the before-to-after next invoice total and delta (`Your 1 Jan invoice goes from €199.92 to €253.35 (+€53.43).`), includes a `1` to `10` seat stepper, and lists prorated rest-of-cycle net/VAT/gross, recurring monthly net/VAT/gross, minutes pool increase and the full itemised next invoice.
8. **Roles matrix:** single panel containing a horizontally scrollable semantic `<table>` (`20` tasks across `4` shaded `--surface-2` group headers, `5` role columns, `48%` ticks). Column headers show role name, a live member-count link to Members pre-filtered to that role, and seat status. The task column is sticky on the left. Hovering a cell highlights its row and column header; matrix cells are non-focusable so keyboard users do not tab through 100 read-only cells. Qualified ticks append a lettered superscript (`a`, `b`, `c`) explained in the footnotes below.
9. **Meters:** `6px` pill tracks (`--line`) with `--ink` fills (`13.93:1` contrast) and `role="progressbar"` attributes for seats in use and minutes transcribed this cycle.
10. **Invoice table:** newest-first semantic `<table>` (`Number` in mono, `Date`, right-aligned tabular `Net`, `VAT 19%`, bold `Gross`, `PDF` stub button). Multi-line invoices (`WL-K0412-0004`) provide a row expander button showing each underlying line item (`€168.00` plus `€11.20` proration).
11. **Dialog:** `560px` max width (`460px` for compact confirmations), `max-height: calc(100vh - 48px)`, fixed header and footer with a scrolling body. Implements `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, Tab focus trap, Escape to close, backdrop click to close and focus return to the opener. Destructive confirmations (`Remove`, `Cancel plan`, `Delete workspace`) name what is lost, focus `Cancel`/`Keep plan` first and use ink primary buttons rather than red boxes.
12. **Toast:** single `aria-live="polite"` region at bottom-right (`--surface`, `1px --line-strong`, `--shadow-float`) with an `--ok` check glyph or `--neutral` info glyph, auto-dismissing after 5 seconds.
13. **Sign-in form:** `360px` centred column directly on `--ground` (no card, no split layout, no quote). Two-step in-place email then six-digit mono code flow (`autocomplete="one-time-code"`, `inputmode="numeric"`), passkey outline button, single sign-on text button with work-email step naming no identity provider, and legal footer (`Terms`, `Privacy`, `Imprint`).
14. **Invoice document (components.html only):** the one part that is not interface. A white sheet with `4px` radius and a hairline: supplier block, a meta list (Rechnungsnummer, Rechnungsdatum, Kundennummer, Leistungszeitraum), the recipient, a table of lines (Leistung, Menge, Einzelpreis netto, Betrag netto), a sum block (Summe netto, Umsatzsteuer, Gesamtbetrag) and a closing line. Text and numbers are German (`1.234,56 €`, `1. Dezember 2026`). The domestic document charges 19 percent; the one to another EU state charges none, shows both VAT numbers and carries the sentence "Steuerschuldnerschaft des Leistungsempfängers" (section 14a of the Umsatzsteuergesetz) in a `--surface-2` note. Both are built from `S.billing.invoices` and `S.billing.euSample`.

## The data model

`index.html` embeds `misc/screenshots/themes/saas-settings-shell/model.js` verbatim between `/* WORTLAUT MODEL START */` and `/* WORTLAUT MODEL END */`. The page mutates only a working clone (`const S = structuredClone(WORTLAUT)`) through the functions on `Wort`, and never calls `new Date()`; the clock is always `S.now` (`2026-12-05T09:40`). Money is integer cents formatted via `Wort.money` (`€1,234.50` in the English interface).

Rules that hold on load and after every action:

- **Seats in use equal members with a paid role:** Owner, Admin and Editor take a seat (active and invited included; expired excluded). Initial state: `7 of 7 seats` in use (`0` free).
- **Role counts equal the Members table:** Owner 1, Admin 1, Editor 5 (4 active, 1 invited), Reviewer 1, Billing 1 = `9 people`. One expired invite (`t.ostermann@studio-ostermann.example`) is listed under `All roles` and excluded from every count and role filter.
- **Net plus 19% VAT equals gross to the cent:** VAT rounds half-up (`Math.floor((net * 19 + 50) / 100)`). Invoices 1 to 3: `€144.00 + €27.36 = €171.36`. Invoice 4: `€179.20 + €34.05 = €213.25`. Invoices 5 and 6: `€168.00 + €31.92 = €199.92`.
- **Invoice numbers are sequential with no gap:** `WL-K0412-0001` through `WL-K0412-0006`, dated the 1st of July through December 2026.
- **Mid-cycle seats are prorated by remaining days and billed on the next invoice:** On 5 Dec of a 31-day cycle, `27 of 31 days` remain (today counts). One added seat prorates to net `€20.90`, VAT `€3.97`, gross `€24.87` (`€24.00 + €4.56 = €28.56` every full month after). Next invoice (`1 Jan 2027`) moves from `€168.00 + €31.92 = €199.92` to `€212.90 (€192.00 + €20.90) + €40.45 = €253.35` (`+€53.43`).
- **Minutes pool follows paid seats:** `seatsBought * 600`. Initial: `1,148 of 4,200` (`27.3%`). Adding one seat raises the pool immediately to `4,800`.
- **Sole Owner protection:** The only Owner cannot be demoted or removed; `Wort.canChangeRole` and `Wort.canRemove` return `{ ok: false, reason }` and the UI surfaces that reason inline.
- **The three VAT IDs are invented and fail their check digits on purpose:** `DE 311 487 906` (supplier), `DE 289 640 175` (Kaltwasser Film) and `NL 8123 45 679 B01` (Zonnewei Studio's B.V.) have the right shape but a wrong last digit under the German and Dutch check, so none can belong to a real registrant. `invariants.cjs` check 12b enforces this and check 12a proves the German test accepts a number built to pass it.
- **Invite expiry:** Every invite expires 7 days after it is sent (`3 Dec` to `10 Dec`; `5 Dec` to `12 Dec`).

## Responsive behaviour

Designed for `1440`, `1024`, `800`, `600` and `360px` with zero horizontal page overflow:

- **1440px:** `1120px` centred container, `208px` sticky section list, `48px` gap, full tables and three-column settings rows.
- **1024px:** container fills viewport with `24px` padding, section list narrows to `192px` with `32px` gap. Below `1024px`, the user's first name beside the top-bar avatar hides.
- **Below 800px:** inline product links move into a top-bar `Menu` button; the workspace switcher truncates with an ellipsis; the section list turns into a horizontally scrolling strip (`scroll-snap-type: x proximity`) below the page head; the Roles matrix shows a muted `Scroll for more roles` hint.
- **Below 760px:** interactive controls expand to a `44px` minimum target height.
- **Below 600px (360px phone):** the Members table turns into a stacked two-line list (avatar, user and menu on line 1; role, seat tag and last active on line 2); settings rows and session rows stack vertically; invoices turn into two-line rows (number and gross over date and `net + VAT`); the Roles matrix scrolls inside its own panel with the task column sticky at `176px`; dialogs become full-width bottom sheets with stacked footer buttons.

## Accessibility

- `lang="en-DE"`, route-synced `<title>` (`Members, Settings, Wortlaut`), skip link to `#main-content`, `<header>`, `<nav>`, `<main>` and `<footer>` landmarks, and strictly one visible `<h1>` per view.
- Visible `2px solid var(--ink)` focus ring with `2px` offset (`:focus-visible`) on every interactive element.
- Route navigation moves focus to the view heading (`tabindex="-1"`).
- Real `<table>` semantics with visually hidden `<caption>` and `<th scope="col" | "row" | "colgroup">`. Matrix data cells are not focusable and provide visually hidden `Allowed` / `Not allowed` / footnote text for screen readers.
- Menu buttons (`aria-haspopup="menu"`, `aria-expanded`) support ArrowUp, ArrowDown, Home, End, Escape and Tab, keeping `aria-disabled="true"` items reachable so screen-reader users hear the disabled Owner reason.
- Dialogs trap focus, close on Escape, and return focus to their trigger even after a state mutation re-renders the view.
- The single workspace security toggle uses a real `role="switch"` with `aria-checked`.
- Status never relies on colour alone; every status badge and error message pairs colour with an icon and text.

## Do and don't

- **Do** compute every count, date, relative time, invoice total, proration quote and dialog sentence from `S` via `Wort.*`.
- **Do** keep buttons, focus rings, meters and ticks in neutral `--ink` (`#161616`) and reserve colour strictly for status with a glyph and word.
- **Do** use `--line-strong` (`#7F7F7A`) for every interactive control border and `--line` (`#E2E2DE`) only for decorative rules.
- **Do** show disabled reasons and role consequences inline in plain text rather than hiding them in tooltips.
- **Do** keep `Cancel plan` and `Delete workspace` as plain end-of-view rows with outline ink buttons and ink confirmation buttons that explain what is lost.
- **Don't** add a left application sidebar, KPI cards, charts, plan upgrade banners, gradients, glass, glows, emojis, stock photos or face avatars.
- **Don't** place `--ok` green text on a green tint (contrast falls below 4.5:1).
- **Don't** render full card numbers, full IBANs, real company/bank/card-network logos or named identity providers.
- **Don't** use em dashes anywhere in copy, toasts or documentation, and don't call `new Date()` in page logic.

## Tells

| What a generated version would have | What Wortlaut has instead, and why |
|---|---|
| A left sidebar, KPI cards and a chart on a settings screen | A top bar and a sticky list inside a centred container; the only meters live on Billing |
| Sign in split in two with a gradient and a testimonial quote | A plain `360px` centred form on the page ground: email and code, passkey, single sign-on |
| A permission matrix with nearly every cell ticked | 20 rows, 48% ticks, lettered footnotes for qualified ticks, Billing ticked for billing only |
| Stock portrait photographs as user avatars | Initials on `--surface-2`; pending and expired invites get an empty dashed circle |
| A toggle switch for every setting | One switch (require passkey or single sign-on). Everything else is a button, select or radio |
| A fake full card number that fails its check digit | Only masked endings (`IBAN ending 4821`, `Card ending 4417`) and plain-text payment labels |
| A red `Danger zone` box with a bright red button | `Delete workspace` and `Cancel plan` as plain last rows, each confirmation naming what is lost |
| `Role` as a bare five-word dropdown | A radio list with one-line blurbs, seat tags and a live consequence strip showing what the role sees, cannot do and costs |
| Round `$19/user` pricing with no tax or proration | €24.00 net, 19% VAT rounded half-up to the cent, daily proration on the next invoice, sequential German invoice numbers |
| A VAT ID copied from a real company, or one that passes its check digits by luck | Three invented IDs with a deliberately wrong check digit, so none can collide with a real registrant |
| Generic names like John Doe or Acme | A believable Hamburg production team with German umlauts: Köhler, Brüggemann, Fröhlich, Meißner, Lüdemann, Schäfer |
