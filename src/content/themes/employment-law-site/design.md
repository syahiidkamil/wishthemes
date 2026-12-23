---
version: alpha
name: "Sithebe & Abrahams"
description: "Employment attorneys who act only for employees: one line about the 30-day clock, four equal lawyer columns, a last-day calculator drawn as two month calendars, what to bring, a fee table that says who may speak at each step, and a request form."
colors:
  paper: "#FFFFFF"
  on-paper: "#141B1B"
  ink: "#141B1B"
  muted: "#56605F"
  tint: "#F3F6F5"
  on-tint: "#141B1B"
  teal: "#0F5E5A"
  on-teal: "#FFFFFF"
  teal-deep: "#0A4744"
  on-teal-deep: "#FFFFFF"
  line: "#DCE4E2"
  edge: "#7C8886"
  chip-edge: "#BFCBC9"
  alert: "#8A3A0C"
  alert-tint: "#FBF0E8"
  on-alert-tint: "#8A3A0C"
typography:
  h1:
    fontFamily: "Libre Caslon Text"
    fontSize: "clamp(38px, 5.15vw, 70px)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.017em"
  h2:
    fontFamily: "Libre Caslon Text"
    fontSize: "clamp(30px, 3.2vw, 42px)"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  answer-date:
    fontFamily: "Libre Caslon Text"
    fontSize: "clamp(29px, 3.1vw, 42px)"
    fontWeight: 400
    lineHeight: 1.12
  name:
    fontFamily: "Libre Caslon Text"
    fontSize: "22px"
    fontWeight: 400
    lineHeight: 1.15
  body:
    fontFamily: "Libre Caslon Text"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Libre Caslon Text"
    fontSize: "14px"
    fontStyle: "italic"
    fontWeight: 400
    lineHeight: 1.45
  chip:
    fontFamily: "Libre Caslon Text"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.25
rounded:
  day: "4px"
  control: "6px"
  panel: "10px"
spacing:
  gutter: "clamp(20px, 5vw, 72px)"
  column: "24px"
  section: "clamp(56px, 7vw, 96px)"
layout:
  wrap: "1248px"
  partners: "four equal columns, two below 1024px, stacked rows below 641px"
components:
  button:
    height: "42px"
    background: "#0F5E5A"
    text: "#FFFFFF"
    radius: "6px"
  chip:
    border: "#BFCBC9"
    selected-background: "#0F5E5A"
    selected-text: "#FFFFFF"
  field:
    height: "44px"
    border: "#7C8886"
  calendar-day:
    size: "34px"
    send: "solid teal"
    statutory: "2px ink ring"
    off: "hatched"
---

# Sithebe & Abrahams

## Intent

A person who has just lost a job wants one fact, who can help and the date. The page gives them in that
order: the clock in one line, the four people with what each takes, then the last working day to send the
referral. It is calm on purpose. No gavels, scales, navy and gold, win rates or fighting words.

The quiet decision is the calendar: the answer is drawn on the two months that hold the count, with
weekends and public holidays hatched, the day to send filled and day 30 or 90 ringed.

## Colour

White ground, ink for text, one teal for every action and for the day to send. The tint separates the
calculator and the fees from the white sections around them. Rust (`alert`) is used only when a limit is
late or lands today, and it always comes with words.

Measured contrast (WCAG ratio): ink on paper 17.5, muted on paper 6.5, muted on tint 6.0, teal on paper
7.6, teal on tint 7.0, white on teal 7.6, white on teal-deep 10.5, alert on alert-tint 7.0, muted on a
hatched day 5.0 or more, edge on paper 3.7 (input borders need 3).

## Type

Libre Caslon Text for everything, 400, 700 and italic. Italic marks labels where another theme would use
small capitals. Lining tabular figures are set on the body, so dates and rand amounts line up; the
family's digits keep their width in bold.

## Layout

Header 68px. The headline is one line at desktop. The four columns share rows (CSS subgrid) so names,
chips, languages and times line up across them. Below the fold: the calculator (340px of inputs and the
answer), what to bring as ruled rows, the fee table, the form.

## Elevation and shape

No shadows. Hairlines and the tint do the separating. Radius 6px on controls, 10px on the answer panel,
4px on calendar days.

## Motion

Only smooth scrolling from a chip to the calculator, off under `prefers-reduced-motion`.

## Imagery

Four portraits, one per lawyer, as one set: a plain pale grey-green wall, soft window light from the left,
85mm at eye level, chest up, frame 4:5, shown with one light shared grade (`saturate(.9)`). They were
generated with OpenAI's image tool through Codex on 23 December 2026, show no real person and are not the
invented lawyers' real likeness, as there are none. Clothes are smart but never suit and tie; no hands, desk,
books or legal props. To replace them: photograph your own four people the same way and keep the file names
and the 800 x 1000 frame.

## Components

Button (solid and outline), matter chip (off and selected), lawyer column, select and date fields with a
hint, answer panel (open, today, late, still on notice), month calendar with key, numbered steps, ruled
checklist, fee row, request form with inline errors and a confirmation.

## Responsive

Four columns, then two below 1024px, then one below 641px where each lawyer becomes a row with a small
portrait. The fee table turns into labelled blocks below 641px. The navigation folds behind "Menu" below
861px.

## Accessibility

One `h1`, a skip link, labelled fields, chips are buttons with `aria-pressed`, the answer is a live region,
the calendar has a text label and the same facts are written under it. Focus is a 2px teal ring. Errors are
tied to their fields.

## The legal rules the page computes

Read in December 2026. Check them again before using this for a real firm.

| Rule | Value | Source |
|---|---|---|
| Dismissal referral | 30 days from the date of dismissal | Labour Relations Act 66 of 1995, s 191(1)(b)(i) |
| Unfair labour practice | 90 days from the act, or from knowing of it if later | s 191(1)(b)(ii) |
| Discrimination | 6 months from the act or omission | Employment Equity Act 55 of 1998, s 10(2) |
| Date of dismissal | earlier of contract end and leaving work | Act 66 of 1995, s 190(1) |
| Fixed term not renewed | the day the employee was told | s 190(2)(a) |
| Not let back to work | the day of the first refusal | s 190(2)(b) |
| Counting a statutory limit in days | first day excluded, last included; a last day on a Sunday or public holiday runs on, a Saturday does not | Interpretation Act 33 of 1957, s 4, quoted in the note to rule 3 |
| Periods set by the Rules themselves | a last day on a Saturday, Sunday or holiday moves to the next working day; not for statutory limits | rule 3(1), 3(2) and its note |
| Office hours | Monday to Friday, 08:30 to 16:30, unless the Commission decides otherwise | rule 2 |
| Proof of service | registered post proof, signed receipt or statement, fax report, sent email | rules 6 and 10(2)(a) |
| Email and online platforms | a referral may be filed at any time on any day | rule 7(1)(f) |
| Posting | presumed received 7 days after posting, until the contrary is proved; filed when received or presumed received | rules 8 and 7(2)(b) |
| Late referral | condonation: lateness, reasons, prospects, prejudice, other factors | rule 9(3) |
| Lawyer at conciliation | not allowed | rule 25(1)(a) |
| Lawyer at arbitration, conduct or capacity dismissal | only with consent of all, or if it is unreasonable to manage without | rule 25(1)(c) |

**What was read.** The amended CCMA Rules, General Notice 4208, Government Gazette 55620 of 23 October
2026, which replaced the Rules of April 2023. The copy is a scan of the Gazette pages hosted by
A scan of the Gazette pages (Notice 4208, Government Gazette 55620), not compared with an official-host copy. Read from it: rules 2, 3 and
its note, 5 to 10, 25, and the instructions on LRA Form 7.11.

**Not verified.** The scan was not compared with a copy from an official host (ccma.org.za refuses
automated fetches and was left alone), and no later correction notice was looked for. The sections of the
Labour Relations Act and the Employment Equity Act above, and the 90 days after a certificate, were not
read again after the new Rules; the Interpretation Act was read only as the Rules quote it. No bargaining
council's rules were read. No rule was found that moves a six-month limit off a weekend, so the page
claims none.

The page's own choices are the cautious ones: six months is counted to the day before the matching date,
and the day to send is the last working day on or before day 30 or 90, never after it, even where the
limit itself runs on. The latest day to post is seven days before that. Weekends and public holidays for
2026 and 2027 are listed in the script; a new year needs the list extended.

## Do and don't

- Do say a date is the one to send by, and say what the statutory day is.
- Do say when something needs confirming.
- Do not move the send-by date later for a weekend, holiday or recess, even where the limit itself runs on.
- Do not offer a matter to a lawyer who does not take it.
- Do keep the warning that a dismissal has its own 30 days under the 90-day and 6-month answers.
- Do not imply a lawyer can sit in at conciliation.
- Do not add price cards, testimonials, win rates or a FAQ.
