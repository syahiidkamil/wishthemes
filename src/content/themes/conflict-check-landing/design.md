---
version: alpha
name: "Conflict check landing / Armslength"
description: "Landing page for Armslength, invented conflict-check software for a Lagos litigation firm. Pale buff ground, warm ink, one moss green, EB Garamond throughout. A wide name search sits above a table of hits, each with the path that connects it and the firm's default: stop, ask consent or note."

colors:
  ground: "#F5EEDC"
  on-ground: "#1A1712"
  band: "#EDE4CC"
  on-band: "#1A1712"
  panel: "#FFFDF8"
  on-panel: "#1A1712"
  ink: "#1A1712"
  muted: "#5A5044"
  line: "#DDD2B7"
  field-line: "#8A7E68"
  accent: "#3B5323"
  on-accent: "#FFFFFF"
  accent-deep: "#2A3B18"
  accent-tint: "#E4E9D6"
  on-accent-tint: "#2A3B18"
  stop: "#8C1D18"
  stop-tint: "#F8E2DC"
  on-stop-tint: "#8C1D18"
  ask: "#6E4400"
  ask-tint: "#F7E7BF"
  on-ask-tint: "#6E4400"
  note-tint: "#EEE7D4"
  on-note-tint: "#5A5044"

typography:
  h1:
    fontFamily: "EB Garamond, Iowan Old Style, Palatino Linotype, Georgia, serif"
    fontSize: 60px
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: -0.016em
  h2:
    fontFamily: "EB Garamond, Georgia, serif"
    fontSize: 42px
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: -0.01em
  price:
    fontFamily: "EB Garamond, Georgia, serif"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.16
    fontVariantNumeric: "tabular-nums lining-nums"
  query:
    fontFamily: "EB Garamond, Georgia, serif"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 1.2
  h3:
    fontFamily: "EB Garamond, Georgia, serif"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 1.15
  verdict:
    fontFamily: "EB Garamond, Georgia, serif"
    fontSize: 21px
    fontWeight: 400
    lineHeight: 1.3
  body:
    fontFamily: "EB Garamond, Georgia, serif"
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.5
    fontVariantNumeric: "tabular-nums lining-nums"
  row:
    fontFamily: "EB Garamond, Georgia, serif"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.3
    fontVariantNumeric: "tabular-nums lining-nums"
  row-sub:
    fontFamily: "EB Garamond, Georgia, serif"
    fontSize: 16.5px
    fontWeight: 400
    lineHeight: 1.3
  label:
    fontFamily: "EB Garamond, Georgia, serif"
    fontSize: 17px
    fontWeight: 500
    lineHeight: 1.3
    fontVariantCaps: "all-small-caps"
    letterSpacing: 0.07em

rounded:
  grade: 5px
  control: 8px
  panel: 14px

spacing:
  base: 4px
  s-2: 8px
  s-3: 12px
  s-4: 16px
  s-6: 24px
  section: 88px
  section-mobile: 56px

layout:
  maxWidth: 1216px
  gutter: 32px
  gutterMobile: 18px
  headerHeight: 68px

components:
  button:
    background: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.control}"
    height: 44px
  button-disabled:
    background: "transparent"
    textColor: "{colors.muted}"
    border: "1px dashed {colors.field-line}"
  search-field:
    background: "{colors.panel}"
    border: "1.5px solid {colors.field-line}"
    rounded: "{rounded.panel}"
  grade-stop:
    background: "{colors.stop-tint}"
    textColor: "{colors.stop}"
  grade-ask:
    background: "{colors.ask-tint}"
    textColor: "{colors.ask}"
  grade-note:
    background: "{colors.note-tint}"
    textColor: "{colors.muted}"
  grade-check:
    background: "{colors.panel}"
    textColor: "{colors.ask}"
    border: "1.5px solid {colors.ask}"
  grade-none:
    background: "{colors.panel}"
    textColor: "{colors.ink}"
    border: "1px solid {colors.field-line}"
  row-shown:
    background: "{colors.accent-tint}"
    textColor: "{colors.ink}"
  dialog:
    background: "{colors.panel}"
    rounded: "{rounded.panel}"
---

# Armslength: conflict check landing page

## Intent

A litigation partner has a caller on the line who wants to sue a haulage company. The question is not
"which clients do we have" but "where has this name, its directors or its companies touched us". The
page answers it above the fold with a working search, then shows the evidence: one matter's record,
this week's court diary, how a walled file behaves, one price sentence and a demo form.

The product is the hero. There are no photographs, no illustration, no testimonials and no FAQ: a
tool for conflict checks has nothing to photograph, and the table is what a buyer judges.

## Colour

- Pale buff ground `#F5EEDC` with warm white panels. Paper, not cream-and-navy legal cliché.
- One moss green `#3B5323` for actions, links, the price figures, the connecting arrows and the shown row.
  It is never on a grade label: a green label would read as "cleared", and a name search clears nothing.
- The three grades are semantic, always with a word: stop `#8C1D18`, ask consent `#6E4400`, note in
  muted ink. "Possible match, check" is an amber outline and "No record" a plain outline. Colour never
  carries the grade alone.
- Measured: every text pair is 6.2:1 or better; field borders are 3.15:1 or better on ground, band
  and panel. The green is 7.4:1 on the ground and 8.6:1 under white. Card hairlines `#DDD2B7` are decorative.

## Type

EB Garamond for everything, headings and table alike, so the page reads as one office document. Its
x-height is small: keep body at 19px, table rows at 18px and second lines at 16.5px or above. Figures
are lining and tabular. Bold digits are wider in this family, so totals stay in the regular or medium
weight. Small caps are used only for column heads and short labels.

## Layout

- One 1216px column, sticky 68px header, no sidebar. Shell: name search and hits.
- First view: a small caps line, one headline with a dateline beside it, a full-width search field,
  the spellings tried, the verdict bar with the note button, the table, the firm's defaults.
- Sections are separated by space and a hairline. Only Walled matters sits on the darker band.
- Table columns: firm's rule 11%, relationship 13%, name and connection 33%, matter 33%, year and
  initials 10%.

## Elevation and shape

Flat. Hairline borders, 14px radius on panels, 8px on controls, 5px on grade labels. No shadows.
The only dashed line marks something closed: the disabled note button and the walled stub.

## Motion

None beyond smooth scrolling to a record, which `prefers-reduced-motion` switches off.

## Imagery

None. If you add photographs, keep them out of the first view and never put a face beside a named
dispute.

## Components

Header, buttons, search field with spellings line and example names, verdict bar (five outcomes),
grade labels, hit table (card list below 760px), matter record, court diary, walled stub and access
list, price sentence, demo form, check note (dialog and print), footer. `components.html` shows
each one.

## Data and rules

One array of 40 matters plus one table of names and directorships. Everything on screen is computed
from them.

- A hit is a matter that names the searched person or company, one of its directors, a company that
  shares a director with it, or (for a person) a company they direct.
- The firm's defaults for a proposed other side: a current client, or a company tied to one, is stop;
  a former client or a witness the firm has dealt with is ask consent; an opposing party, past or
  present, is note. These are presented as the firm's settings, not as law.
- A grade applies only when the words typed are the name on file: the whole of a company's first word
  or a person's surname, with every other word typed found in the name. An extra or missing
  identifier, a one-letter slip or initials give "Possible match, check".
- Initials are matched only when the caller typed initials. Words like Ltd are never a search.
- A stop or a possible match keeps the check note switched off. Otherwise the note lists every
  spelling and hit. It never says the firm is clear to act: a partner decides.
- A walled matter is still found by name; its title is hidden from lawyers outside the wall.
- The data never has the firm acting against a client while acting for them.
- The page names Rule 17(6) of the Rules of Professional Conduct for Legal Practitioners 2023 once,
  as something to confirm in the gazette. The wording was read in an unofficial online copy. Check it
  against the official text before using this page for a real product, and replace it outside Nigeria.

## Responsive behaviour

Below 960px the record and two-column sections stack. Below 860px the navigation becomes a menu.
Below 760px hit rows become cards, the field and buttons go full width and the diary is one column.

## Accessibility

Skip link, one `h1`, landmarks, a real table with a caption, a polite live region for the verdict,
visible green focus rings, a native dialog for the note, focus moved to the record heading after
"Read record", and every grade written out as a word.

## Do and do not

- Do keep the question as the headline and the search as the first object.
- Do show how a hit connects, in words, not as a match score.
- Do keep grades as the firm's own settings, with the reason next to the verdict.
- Do not add scales, gavels, stamps, navy and gold, or a confidence percentage.
- Do not let a wall read as a cure for a conflict.
- Do not add a feature grid or a FAQ to pad the page.
