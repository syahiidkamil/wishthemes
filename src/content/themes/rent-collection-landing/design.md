---
version: alpha
name: "Rent collection landing / Narration"
description: "Landing page for Narration, invented software that matches mobile money rent to flats and follows it to the owner. White and warm pale ground, near-black ink, amber used only as a fill and a mark, Petrona headings over Anuphan text, and one payment's route drawn as open linework."

colors:
  ground: "#FFFFFF"
  on-ground: "#16130D"
  soft: "#FAF7EF"
  on-soft: "#16130D"
  ink: "#16130D"
  muted: "#5F5A4E"
  amber: "#EDB200"
  on-amber: "#16130D"
  amber-ink: "#7A5500"
  line: "rgba(22, 19, 13, .13)"
  field-line: "#8A8475"

typography:
  h1:
    fontFamily: "Petrona, Georgia, serif"
    fontSize: 58px
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: -0.01em
  h1-mobile:
    fontFamily: "Petrona, Georgia, serif"
    fontSize: 36px
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: -0.01em
  h2:
    fontFamily: "Petrona, Georgia, serif"
    fontSize: 38px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.01em
  h3:
    fontFamily: "Petrona, Georgia, serif"
    fontSize: 21px
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: 0em
  body:
    fontFamily: "Anuphan, system-ui, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: 0em
    fontVariantNumeric: "tabular-nums lining-nums"
  route-figure:
    fontFamily: "Anuphan, system-ui, sans-serif"
    fontSize: 23px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.01em
    fontVariantNumeric: "tabular-nums lining-nums"
  label:
    fontFamily: "Anuphan, system-ui, sans-serif"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0em

rounded:
  square: 3px
  control: 6px
  block: 10px

spacing:
  base: 4px
  s-1: 4px
  s-2: 8px
  s-3: 12px
  s-4: 16px
  s-6: 24px
  s-8: 32px
  section: 104px
  section-mobile: 64px

layout:
  maxWidth: 1200px
  gutter: 24px
  gutterMobile: 16px
  headerHeight: 68px
  breakpoints:
    routeVertical: 900px
    navMenu: 980px
    tables: 720px
    phone: 640px

components:
  button-primary:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.on-amber}"
    rounded: "{rounded.control}"
    padding: 9px 16px
  button-line:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
  input:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
  result-panel:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.block}"
---

## Overview and intent

A product page for someone who collects rent for other people. The reader is a property manager who has
opened the paybill statement on a Tuesday and found payments she cannot place. The page answers two
questions, in this order: whose rent is it, and where is the money now.

The statement runs across the top. Under it, one real-looking payment is followed from the tenant's phone
to the owner's bank in four stops. Nothing is boxed: the route is drawn on the page itself.

## Colour

Amber is a fill and a mark, never text. It sits under ink (primary button, pressed example), inside an ink
ring (route stops, held squares) or as a short underline beside something a payer typed. Amber text uses
the darker `#7A5500`. There is no second hue. Status is told by shape and word: solid square for matched,
amber with an ink edge for held, empty for unpaid.

| Pair | Ratio |
|---|---|
| ink on ground | 18.53 |
| ink on soft | 17.31 |
| muted on ground | 6.86 |
| muted on soft | 6.41 |
| amber-ink on ground | 6.72 |
| amber-ink on soft | 6.27 |
| ink on amber | 9.68 |
| field-line on ground (input edge, dashed line) | 3.72 |
| field-line on soft | 3.48 |

Amber on white is 1.9. It never carries meaning alone.

## Typography

Petrona 500 for headings, stop names and the three rate examples. Anuphan 400, 500 and 600 for everything
else, with tabular lining figures (measured: digits are 60 units wide at regular and bold). Sentence case
throughout. No uppercase labels.

## Layout

One 1200px column. White and soft sections alternate, separated by 104px of space and no boxes. The first
view holds the header, the headline, one row with the sentence and two actions, and the whole route, at
1440 by 900.

Order: route, matcher, this morning's rent roll and held payments, who can move money, pricing, questions,
walk-through form, footer.

## Elevation and borders

Hairlines at 13% ink. One soft shadow, under the phone menu. The matcher result has a hairline border
because it is the answer to what was typed.

## Shape

3px on roll squares, 6px on controls, 10px on the result and confirmation blocks. Route stops are circles
with a 2px ink ring.

## Motion

Colour transitions of 140ms on controls and smooth scrolling to a section. Both stop under
`prefers-reduced-motion`. Nothing animates on its own.

## Imagery

No photographs and no illustrations. The pictures are the data: a timed route and a 214 unit rent roll.
If you want photography for your own product, put it below the route, not behind it, and keep the route on
a plain ground so the figures stay readable.

## Components

- **Route stop**: dot, the elapsed time over the segment to the next stop, name, time, one sentence, then
  the amount with the place it sits under it. A fee is a child row, and a short spur leaves the line.
- **Segment**: solid while money is moving or being worked, dashed while it waits, with the reason written
  under it.
- **Matcher**: two fields, four examples, one result with a status, the rule that fired and the candidates
  when more than one flat fits. The rule list beside it marks the active rule.
- **Rent roll**: one square per flat, one row per block, counts at the end.
- **Held payments**: received, what was typed, amount, why, and a button that loads it into the matcher.
- **Roles table, audit log, rate table**: plain tables and lists, no cards.

## The data model

One script holds the flats (six blocks, 214), the 176 matched payments, the 9 held payments and the 34 unpaid
flats. `match(reference, amount)` returns one of five rules:

1. **Exact**: the flat code as printed and the amount equals its rent.
2. **Tidied**: the code after removing spaces and punctuation, dropping a leading Flat, House or No, or adding
   the prefix, amount equal.
3. **Right flat, wrong amount**: held.
4. **Could be more than one flat**: a number with no block letter. The amount narrows it, never decides it.
5. **No such flat**: suspense.

The fee is 0.8% rounded to the shilling, at least Ksh 15, at most Ksh 180. Every total on the page is
computed from the arrays. Rules that must stay true if you edit the data: matched + held + unpaid equals
the number of flats; every matched payment passes rule 1 or 2; no held payment does; at every route stop
the listed amounts add up to the payment; and matched rent, unpaid rent and the rent of the flats with a
held payment add up to the rent due. A held payment marks a flat as held only under rule 3, where the
flat is known. A payment held under rule 4 or 5 names no flat: it is totalled on its own and the
sender's flat stays unpaid until a person places it.

The route's four timestamps are written in the script and in the markup. Change both together.

## Responsive behaviour

Under 900px the route turns vertical and the elapsed time moves between stops. Under 980px the navigation
becomes a menu. Under 720px the held table becomes three-line rows, the rate table keeps rent, matched and
fees, and the roles table keeps four short columns. No horizontal scrolling down to 360px.

## Accessibility

Skip link, one `h1`, labelled fields with inline errors and focus on the first one, a polite live region on
the matcher result, a menu button with `aria-expanded` that closes on Escape. Roll squares are hidden from
screen readers, which get the held and unpaid flat codes per block as a sentence instead.

## Do and don't

- Do keep the route open. A box around it turns it into a product screenshot it is not.
- Do write what the waiting is for. An unexplained dashed line reads as a mistake.
- Do not add a second accent or use amber for text.
- Do not add KPI tiles, trust badges or a licence claim the product cannot support.
- Do not name a real mobile money service or use its colour.
- Do not let the manager's money appear to pass through the software vendor unless it really does.

## Tells table

| A generated version would | This one |
|---|---|
| Float a dashboard beside the headline | Follows one payment in four stops |
| Show round totals | Computes every figure from 214 flats |
| Hide failures | Lists nine payments it could not place, with why |
| Claim instant settlement | Draws the weekend wait and says how long it was |
| Use icon feature cards | Gives a field to type into |
