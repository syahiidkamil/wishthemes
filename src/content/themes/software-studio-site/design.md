---
version: alpha
name: "Brownfield"
description: "Marketing site for a software studio that takes over existing code. A statement over a ruled record of projects, white ground, near black ink and one red for action."
colors:
  background: "#FFFFFF"
  on-background: "#17161A"
  muted: "#5E5C66"
  on-muted: "#FFFFFF"
  soft: "#F7F4F4"
  on-soft: "#17161A"
  line: "#E7E2E2"
  edge: "#8C8690"
  accent: "#C0162B"
  on-accent: "#FFFFFF"
  accent-hover: "#9E1023"
  on-accent-hover: "#FFFFFF"
typography:
  statement:
    fontFamily: "Sarabun, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: 68px
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: -0.028em
  section:
    fontFamily: "Sarabun, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: 40px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.022em
  week-title:
    fontFamily: "Sarabun, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: 19px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0em
  body:
    fontFamily: "Sarabun, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
    fontVariantNumeric: "tabular-nums lining-nums"
  table:
    fontFamily: "Sarabun, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0em
  stack:
    fontFamily: "Fragment Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0em
  small:
    fontFamily: "Sarabun, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em

rounded:
  control: 8px
  panel: 12px

spacing:
  page-side: 48px
  page-side-mobile: 20px
  section: 96px
  section-mobile: 64px
  record-row: 58px

layout:
  maxWidth: 1240px
  shell: "header, statement, record table inside the first view, ruled sections, form"
  recordStacks: "below 1000px each row is a stacked block"

components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.control}"
    height: 44px
  button-outline:
    backgroundColor: "{colors.background}"
    textColor: "{colors.on-background}"
    borderColor: "{colors.on-background}"
    rounded: "{rounded.control}"
    height: 40px
  filter-tab:
    textColor: "{colors.muted}"
    pressed: "ink text, weight 600, 2px ink underline"
  record-row:
    borderColor: "{colors.line}"
    openBackgroundColor: "{colors.soft}"
  row-thirteen:
    borderColor: "{colors.edge}"
    borderStyle: "2px dashed"
  panel:
    borderColor: "{colors.line}"
    rounded: "{rounded.panel}"
---

# Brownfield

## Intent

The buyer has an app nobody looks after and a date it has to work by. They want to know whether
this studio has taken over something like theirs, what happens first and what it costs. So the page
proves it with a list, not with pictures: one record table, visible inside the first view, then the
first six weeks, the people, the price and a short form.

The one distinctive decision: the enquiry is row 13 of the record. Its fields are the table's
columns, and the row fills in as the visitor types.

## Colour

White ground, near black ink, one warm grey panel (`#F7F4F4`) for open rows and two sections. Red
(`#C0162B`, 6.2 on white) is for action and availability only: the primary button, the free squad,
the row 13 link, focus rings, required marks. It never marks a project status, because red in a
table reads as failure.

| Pair | Ratio |
|---|---|
| Ink on white | 18.0 |
| Muted on white / on soft | 6.6 / 6.0 |
| White on accent / on hover | 6.2 / 8.2 |
| Accent on white / on soft | 6.2 / 5.7 |
| Input edge on white / on soft | 3.5 / 3.2 (non text) |

## Type

Sarabun for everything that is read, Fragment Mono for the stack and weeks columns and the week
labels only. Sarabun's bold digits are wider than its regular ones, so money, totals and counts
stay at weight 400 with tabular figures. Fragment Mono has one weight: never let the browser fake
a bold (`font-synthesis: none`).

## Layout

One column of up to 1240px. The order is header, statement, record, what we do, first six weeks,
one quote, squads, rate, form, footer. Sections are separated by space and hairlines, not by
cards. Above 1336px the record uses fixed column widths; from 1000px to there the browser sizes
them; below 1000px every row becomes a stacked block and the header row is kept for screen
readers only.

## Elevation and shape

Flat. No shadows. Hairlines at `#E7E2E2`, one ink rule under each table header. 8px on controls,
12px on the three panels (current work, rate, row preview).

## Motion

Only colour changes of 120 to 160ms and the row chevron turning. Smooth scroll for in page links,
off under `prefers-reduced-motion`.

## Imagery

None. There are no photographs, illustrations or logos: the record and the squads' initials are
the evidence. If a buyer adds photographs, keep them out of the first view and use the studio's own
desks and people, not stock.

## Components

- **Record table**: year, client and city, what it is, stack in words, team, weeks, where it is
  now. A row opens "What we found in week one" (three findings) and "What we did first". One row
  is open at a time; the first is open on load.
- **Filters**: kind and stack, each recounted for the other. Buttons are updated in place so
  keyboard focus does not move.
- **Row 13**: always present under any filter.
- **Week steps**: six columns on desktop, three under 1100px, one under 720px. Rows line up with
  CSS subgrid.
- **Squads**: size, members, running projects and free people, all computed.
- **Form**: three required fields with inline messages, a success panel, and a live copy of row 13.

## Data

One array of 12 projects and 3 squads at the top of the script. Counts, weeks (calendar weeks from
start to end, or to the "as of" date), status text, free people, the availability line, the rate
table and row 13 come from it. Rules to keep when you edit it:

- A running project has `end: null`.
- At no date may a squad's running projects need more people than it has.
- The squad offered for new work is the first with three or more free.
- Squads sum to the headcount the page states.

Some sentences are typed, not computed, and must be edited with the data: the lede ("Fourteen
people"), the meta description, the quote and its client, the six week plan and "before March".
The HTML also carries the computed lines as static text, which the script overwrites on load.

## Responsive behaviour

360px to 1920px without page overflow. Under 900px the nav moves into a menu that closes on
Escape or on a link. Touch targets are 44px on phones.

## Accessibility

One `h1`, landmarks, a skip link, a captioned table with column headers, buttons with
`aria-expanded` for rows and `aria-pressed` for filters, a polite live line for filter results,
labelled fields with inline errors, visible focus in red.

## Do and don't

- Do write the stack in words a client would use. Don't add technology logos.
- Do say how a project ended, including "we told them to buy". Don't list only happy endings.
- Do keep numbers small and checkable. Don't add headline statistics.
- Don't turn the record into cards: comparing weeks, team and stack is the point of the columns.
- Don't use red for a status.
