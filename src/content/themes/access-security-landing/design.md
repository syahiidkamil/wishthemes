---
version: alpha
name: "Access offboarding landing / Lastday"
description: "Landing page for Lastday, invented software that closes a leaver's access. White ground, warm near-black ink, one burnt orange for what is still open, Frank Ruhl Libre over Encode Sans with Intel One Mono for identifiers. A person's record stays on the left while everything they hold is listed on the right."

colors:
  paper: "#FFFFFF"
  on-paper: "#1B1A18"
  soft: "#F6F4F0"
  on-soft: "#1B1A18"
  ink: "#1B1A18"
  muted: "#5F5B55"
  accent: "#A8460A"
  on-accent: "#FFFFFF"
  accent-hover: "#8E3A07"
  line: "#E6E2DB"
  field: "#8A857C"
  done: "#CFCAC1"

typography:
  h1:
    fontFamily: "Frank Ruhl Libre, Georgia, serif"
    fontSize: 44px
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: -0.01em
  h2:
    fontFamily: "Frank Ruhl Libre, Georgia, serif"
    fontSize: 30px
    fontWeight: 500
    lineHeight: 1.18
    letterSpacing: -0.01em
  h3:
    fontFamily: "Frank Ruhl Libre, Georgia, serif"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.25
  count:
    fontFamily: "Frank Ruhl Libre, Georgia, serif"
    fontSize: 30px
    fontWeight: 400
    lineHeight: 1.05
    fontVariantNumeric: "tabular-nums lining-nums"
  price:
    fontFamily: "Frank Ruhl Libre, Georgia, serif"
    fontSize: 30px
    fontWeight: 400
    lineHeight: 1.25
    fontVariantNumeric: "tabular-nums lining-nums"
  body:
    fontFamily: "Encode Sans, system-ui, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.55
  row:
    fontFamily: "Encode Sans, system-ui, sans-serif"
    fontSize: 13.5px
    fontWeight: 400
    lineHeight: 1.45
    fontVariantNumeric: "tabular-nums lining-nums"
  label:
    fontFamily: "Encode Sans, system-ui, sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.4
  identifier:
    fontFamily: "Intel One Mono, ui-monospace, monospace"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.5

rounded:
  cell: 2px
  control: 8px
  panel: 12px

spacing:
  base: 4px
  s-2: 8px
  s-3: 12px
  s-4: 16px
  group: 44px
  section: 96px
  section-mobile: 48px

layout:
  maxWidth: 1440px
  gutter: 48px
  gutterMobile: 16px
  columnLeft: 408px
  columnGap: 56px
  headerHeight: 64px

components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.control}"
  button-outline:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    borderColor: "{colors.field}"
    rounded: "{rounded.control}"
  record-panel:
    backgroundColor: "{colors.soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
  tally-cell-open:
    backgroundColor: "{colors.accent}"
    rounded: "{rounded.cell}"
  tally-cell-closed:
    backgroundColor: "{colors.done}"
    rounded: "{rounded.cell}"
  tally-cell-needs:
    backgroundColor: "{colors.paper}"
    borderColor: "{colors.accent}"
    rounded: "{rounded.cell}"
  state-open:
    textColor: "{colors.accent}"
  state-closed:
    textColor: "{colors.muted}"
  state-needs:
    textColor: "{colors.ink}"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    borderColor: "{colors.field}"
    rounded: "{rounded.control}"
---

## Overview and intent

A product page for software that closes a leaver's access. The reader runs IT for a firm of a few
hundred people and has just been told that someone left on Friday. The page answers in order: what can
they still open, what happens when you press the button, what the product cannot see, which documents
you can check, what it costs, and where to send a security questionnaire.

The page is the product. There is no hero picture: the first view is one person's record beside the
list of everything they hold.

## The one distinctive decision

The tally. One small cell per item, in the same order as the list, one block per group. Orange is still
open, grey is closed, an orange outline needs a person. The three counts under it and their total are
counts of those cells, so nothing can disappear between two screens.

## The demo moment and the data

"Now" is Monday 7 December 2026, 09:00. The first leaver, Horia Petcu, finished Friday 4 December;
single sign-on was turned off at 17:05. The second, Delia Marcu, finished Friday 27 November. All
people, firms, accounts and keys are invented.

One array per person in the page script holds every item: group, kind, name, identifier, last use, the
action and the closing note. Every count, group total, tally cell and summary line is computed from it.

| Rule | Horia | Delia |
|---|---|---|
| Items | 31 | 26 |
| Closed by turning off single sign-on | 14 | 15 |
| Closed by running the offboarding | 11 | 5 |
| Needs a person | 6 | 6 |
| Used after the last day | 2 | 2 |

Open + closed + needs a person = items, in every state. Anything with no API and every shared password
goes to a person. An item that a running job still depends on says so in its action.

## Colour

White ground, warm near-black ink, one muted tone, one warm panel tone, and one burnt orange. Orange
means still open (state, tally, the last-use time when it is after the last day), the one next action,
and form errors. There is no green: closed things recede to grey instead of being celebrated.

| Pair | Contrast |
|---|---|
| ink on paper | 17.39 |
| muted on paper | 6.74 |
| accent on paper | 5.92 |
| muted on soft | 6.14 |
| accent on soft | 5.39 |
| white on accent | 5.92 |
| field border on paper (control edge, needs 3) | 3.67 |
| field border on soft (control edge, needs 3) | 3.34 |

The closed cell (#CFCAC1) is 1.63 on white. It is decoration: the counts give the same facts in text,
and every row carries its state as a word and an icon.

## Type

Frank Ruhl Libre for headings, counts and the price sentence; Encode Sans for everything read; Intel
One Mono only for identifiers (keys, certificates, user names, vault paths). Encode Sans and Frank Ruhl
Libre widen bold digits, so totals stay in the regular weight.

## Layout

A 408px record column and the list, 56px apart, inside 1440px with 48px margins. The headline scrolls
away; the record, tally, counts and both steps stick 14px below the top. Lower sections reuse the same
two columns: heading left, content right, a hairline above each.

Rows have four columns: item with its identifier, held as and last used, action, state. Inside each
group, what outlives single sign-on comes first as two-line rows; what it closed follows as one quiet
line each, because those share the account named on the record.

## Elevation and shape

No shadows. Depth is one tinted panel (record, form) and hairlines between rows. Controls 8px, panels
12px, tally cells 2px.

## Motion

Only colour fades, 250ms, when a cell or row changes state. Nothing moves or loops. Transitions stop
under `prefers-reduced-motion`.

## Imagery

None, on purpose. A real access inventory has no photographs, and a stock picture of a laptop or a lock
would be decoration. No shields, locks, hoods or maps. The only drawings are the four-square mark and
Lucide icons (ISC). If a fork of this theme needs photographs, put them in a section below the list, never
behind the record.

## Components

- Segmented control: chooses the leaver; the pressed side is white on the panel tone.
- Record panel: initials, name, role, account, then four facts in a definition list.
- Tally, counts row with total, and the two steps: a checkbox for what already happened, a button for
  what happens next, and a result line with "Start over".
- Holding row: open, closed by sign-on, closed with a time, needs you with "Done by me", closed by you.
- Limits list, dated documents table, price sentence, form with inline messages.
- Phone summary bar: counts and the step button, shown under 1000px once the record has scrolled away.

## Responsive behaviour

- Under 1220px the action drops under the item; three columns remain.
- Under 1000px one column; the record stops sticking and the bottom bar takes over.
- Under 900px the navigation becomes a Menu button.
- Under 760px each row stacks: name and state, held as and last used, then the action.
- Under 600px the documents table becomes stacked rows; margins go to 16px.

## Accessibility

Skip link, one h1, landmarks, visible 2px focus outline. State is always a word plus an icon, never
colour alone. The tally is hidden from screen readers, which get the counts and a polite summary after
each change. Held as, last used and action carry hidden labels inside rows.

## Decisions and what lost

- Record beside the list. Rejected: headline over a full-width table, because the person and the counts
  scroll away from the rows they describe.
- The page opens with single sign-on already off. Rejected: opening with all 31 open, because the gap the
  product closes would not show without a click. Unticking step 1 shows Friday morning.
- A tally of cells. Rejected: three large numerals, which shout and cannot show that nothing went missing.
- No pricing cards, FAQ, logos or testimonials. One price sentence with the sum worked out.

## Do and do not

- Do write the exact next step on every row, with the server, account or person it concerns.
- Do say what the product cannot see.
- Do not add a statistic about breaches, a certification logo or a claim that cannot be checked on the page.
- Do not use orange for decoration. If something is orange, it is still open or it is the next thing to do.
- Do not sum by hand. Change the data array and let the counts follow.
