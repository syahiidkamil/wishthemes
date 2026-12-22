---
version: alpha
name: "Velonda Help"
description: "Help centre of an invented Valencia bike share: a large search over a plain two-column text index ordered by the life of a ride, articles at their own address and a form that already knows the ride."
colors:
  ground: "#FFFFFF"
  on-ground: "#1C1A17"
  soft: "#F7F5F1"
  on-soft: "#1C1A17"
  tint: "#FFF1E6"
  on-tint: "#1C1A17"
  ink: "#1C1A17"
  muted: "#625D55"
  accent: "#B8480A"
  accent-strong: "#963A06"
  on-accent: "#FFFFFF"
  line: "#E7E2DA"
  field: "#8A8378"
  underline: "#D9CFC4"
  tint-line: "#F3DCC8"
typography:
  family: "Signika, 'Trebuchet MS', system-ui, sans-serif"
  body: { fontFamily: "Signika, 'Trebuchet MS', system-ui, sans-serif", size: "17px", weight: 400, lineHeight: 1.55 }
  h1: { fontFamily: "Signika, 'Trebuchet MS', system-ui, sans-serif", size: "40px", weight: 600, lineHeight: 1.1, letterSpacing: "-0.01em" }
  h2: { fontFamily: "Signika, 'Trebuchet MS', system-ui, sans-serif", size: "22px", weight: 600, lineHeight: 1.25 }
  h3: { fontFamily: "Signika, 'Trebuchet MS', system-ui, sans-serif", size: "19px", weight: 600, lineHeight: 1.3 }
  small: { fontFamily: "Signika, 'Trebuchet MS', system-ui, sans-serif", size: "14px", weight: 400, lineHeight: 1.45 }
rounded:
  field: "8px"
  panel: "10px"
spacing:
  side: "24px"
  side-phone: "16px"
  column-gap: "48px"
  section: "56px"
layout:
  content: "1080px"
  article-column: "660px"
  rail: "260px"
  header: "64px"
  phone-breakpoint: "720px"
components:
  desk: "a soft full-width band holding search, the most asked panel and the status line"
  search: "56px field with a list of up to six suggestions, driven by the keyboard"
  status-line: "one tinted band, one sentence, one link"
  topic: "heading with its article count, then every article on a hairline"
  ride-line: "5px accent line with four 16px stops beside the four ride topics"
  did-this-solve-it: "Yes and No; No opens the prefilled form"
---

## Intent

A rider arrives with one problem, often on a phone at a kerb. The page has to get them to the answer
and, if the answer fails, to a person without asking again for what the app already knows. So it is a
text index and a search, not a marketing page.

The layout follows GOV.UK browse pages (most viewed, then plain link lists) and the two-column link
lists of Transport for London. The order of the topics is its own: the four stages of a ride on the
left, the three subjects that can happen at any time on the right.

## Colour

White ground, near-black ink, one warm grey. Orange is the only accent and it is spent on five
things: the ride line, the status icon, step numbers, the focus ring and primary buttons. Links are
ink with a quiet underline so that thirty-four of them do not turn the page orange.

Measured contrast (WCAG ratio):

| Pair | Ratio |
|---|---|
| ink on ground | 17.36 |
| ink on tint | 15.69 |
| ink on soft | 15.95 |
| muted on ground | 6.53 |
| muted on tint | 5.90 |
| muted on soft | 6.00 |
| accent on ground | 5.29 |
| accent on tint | 4.78 |
| accent on soft | 4.86 |
| on-accent on accent | 5.29 |
| on-accent on accent-strong | 7.23 |
| field border on ground | 3.75 |
| field border on soft | 3.44 |

## Type

Signika, one family at 400, 500, 600 and 700. It was drawn for wayfinding, stays open at small
sizes and its figures are tabular as served by Google Fonts, with the same width in bold.

## Layout

One 1080px column. Home opens on a soft band: heading and search on the left, a white panel with the
five articles asked most on the right, one status line under both. The index follows on white, then
the contact block on the same two columns. Article: a 660px column with a 260px rail holding the
sibling articles and the desk hours. Contact: the form, with the open ride beside it. Below 900px the
band stacks as search, status, most asked; below 720px each topic becomes a disclosure that shows
its count while closed.

## Elevation and shape

Flat. Separation is space, hairlines and one change of ground between the desk band and the index.
The one shadow is under the suggestion list because it floats over the page. Fields and buttons have an 8px radius, panels 10px.

## Motion

None beyond state changes. Route changes swap the view and move focus to the heading.

## Imagery

No photographs, no illustrations. The only graphics are the wordmark, the ride line and line icons
(Lucide, ISC licence).

## Components

- Search: combobox with a list box under it. Up and down move, Enter opens, Escape closes, "/"
  focuses it from anywhere outside a field. Words such as how, my and the are ignored, "won't" and
  "cannot" are read as riders type them, and results rank by how many words match, with the title
  and keywords above the topic name. No match offers the form.
- Status line: at most one. Closures and works only.
- Topic: the count is the number of articles in the data array with that topic.
- Article: breadcrumb, title, updated date, steps, then "Did this solve it?".
- Open ride panel and price table: both call the same charge function.
- Form: topic, station and bike arrive filled. The reply time is computed from the desk hours and
  the current wait.

## Data rules

- 30 minutes are included in every pass, then 0.60 euros for each started block of 10 minutes.
- Counts equal articles. A station number means the same station on every screen.
- The desk answers 07:00 to 22:00. A message sent too late in the evening is answered the next
  morning.
- The demo clock is fixed at Wednesday 16 December 2026, 08:20.

## Responsive behaviour

360 to 1920px with no sideways scroll. The rider's name leaves the header on phones, the rail moves
under the article, tables stay inside the column.

## Accessibility

Skip link, one h1 per view, visible focus, a combobox pattern for search, live regions for the
suggestion count and for confirmations, and errors tied to their field.

## Do and do not

Do keep every article reachable by its own address. Do compute figures from the data. Do not add a
tile grid, a photo header, a chat bubble or a second status line. Do not restate a price in prose
where the function can print it.
