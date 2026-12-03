---
version: alpha
name: Halfmoon Coffee Roasters checkout
description: "A one-page cart and checkout for a small coffee roastery, where every state is designed and a packing slip beside the steps adds the order up as it changes."

colors:
  blush: "#FBE7DC"
  on-blush: "#2A1A14"
  sheet: "#FFFBF7"
  on-sheet: "#2A1A14"
  ink: "#2A1A14"
  on-ink: "#FFFBF7"
  muted: "#6E574C"
  border: "#D9BBAA"
  field-border: "#9A7B6B"
  ink-hover: "#4A3329"
  on-ink-hover: "#FFFBF7"
  blush-hover: "#F6D9C9"
  on-blush-hover: "#2A1A14"
  pay: "#1F6B4A"
  on-pay: "#FFFBF7"
  pay-hover: "#185A3D"
  on-pay-hover: "#FFFBF7"
  error: "#B3261E"
  on-error: "#FFFBF7"
  error-surface: "#FCE9E6"
  on-error-surface: "#2A1A14"
  note: "#F4D58A"
  on-note: "#2A1A14"
  bag-kiambu: "#B4492F"
  bag-huila: "#2F5D73"
  bag-label: "#FFFBF7"

typography:
  heading:
    fontFamily: "Plus Jakarta Sans, Avenir Next, Segoe UI, Helvetica Neue, Helvetica, sans-serif"
    fontSize: 52px
    fontWeight: 800
    lineHeight: 1
    letterSpacing: -0.035em
  step:
    fontFamily: "Plus Jakarta Sans, Avenir Next, Segoe UI, Helvetica Neue, Helvetica, sans-serif"
    fontSize: 22px
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: -0.015em
  body:
    fontFamily: "Plus Jakarta Sans, Avenir Next, Segoe UI, Helvetica Neue, Helvetica, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
  label:
    fontFamily: "Plus Jakarta Sans, Avenir Next, Segoe UI, Helvetica Neue, Helvetica, sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: 0em
  small:
    fontFamily: "Plus Jakarta Sans, Avenir Next, Segoe UI, Helvetica Neue, Helvetica, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0em
  total:
    fontFamily: "Plus Jakarta Sans, Avenir Next, Segoe UI, Helvetica Neue, Helvetica, sans-serif"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 1
    letterSpacing: -0.02em

rounded:
  control: 10px
  panel: 18px
  nested: 4px

spacing:
  space-hair: 2px
  inset-tight: 3px
  space-1: 4px
  label-gap: 6px
  space-2: 8px
  space-3: 12px
  input-inset: 14px
  field-gap: 16px
  panel-pad-compact: 20px
  space-5: 24px
  label-row: 26px
  gutter: 32px
  panel-pad: 32px
  space-7: 48px
  space-8: 64px

layout:
  page-max: 1240px
  slip-width: 404px
  marker: 36px
  marker-compact: 28px
  control-height: 48px
  measure: 34em
  when-col: 168px
  stroke: 1.5px
  focus-width: 2px
  focus-offset: 2px
  breakpoint-one-column: 960px
  breakpoint-compact: 640px
  container-cart-rows: 560px

motion:
  dur-fast: 150ms
  dur-step: 220ms
  dur-count: 420ms
  dur-flash: 900ms
  dur-pay: 1400ms
  dur-spin: 800ms
  ease: "cubic-bezier(.2, .7, .2, 1)"

components:
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    hoverBackground: "{colors.ink-hover}"
    typography: "{typography.body}"
    fontWeight: 600
    rounded: "{rounded.control}"
    height: 48px
    paddingInline: "{spacing.space-5}"
  button-pay:
    backgroundColor: "{colors.pay}"
    textColor: "{colors.on-pay}"
    hoverBackground: "{colors.pay-hover}"
    fontSize: 18px
    fontWeight: 800
    rounded: "{rounded.control}"
    height: 56px
    width: 100%
  button-line:
    backgroundColor: transparent
    textColor: "{colors.ink}"
    borderColor: "{colors.field-border}"
    hoverBackground: "{colors.blush-hover}"
    rounded: "{rounded.control}"
    height: 48px
  text-link-button:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    decoration: "underline, 1.5px, offset 3px"
  input-field:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.on-sheet}"
    borderColor: "{colors.field-border}"
    borderWidth: 1.5px
    errorBorderColor: "{colors.error}"
    errorBorderWidth: 2px
    rounded: "{rounded.control}"
    height: 48px
    paddingInline: "{spacing.input-inset}"
  quantity-stepper:
    borderColor: "{colors.field-border}"
    rounded: "{rounded.control}"
    height: 42px
    columns: "40px 32px 40px"
  step-marker:
    size: 36px
    rounded: "{rounded.control}"
    todo: "outline {colors.field-border}, number {colors.muted}"
    current: "fill {colors.ink}, number {colors.on-ink}"
    done: "fill {colors.sheet}, outline {colors.ink}, check icon"
    paid: "fill {colors.pay}, check icon {colors.on-pay}"
  step-panel:
    backgroundColor: "{colors.sheet}"
    borderColor: "{colors.border}"
    borderWidth: 1.5px
    rounded: "{rounded.panel}"
    padding: "{spacing.panel-pad}"
  free-delivery-strip:
    backgroundColor: "{colors.note}"
    textColor: "{colors.on-note}"
    rounded: "{rounded.control}"
    meter: "five moon phases, 22px each"
  packing-slip:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.on-sheet}"
    borderColor: "{colors.border}"
    rounded: "{rounded.panel}"
    width: 404px
    totalTypography: "{typography.total}"
    flashColor: "{colors.note}"
  error-summary:
    backgroundColor: "{colors.error-surface}"
    textColor: "{colors.on-error-surface}"
    borderColor: "{colors.error}"
    rounded: "{rounded.control}"
  focus-ring:
    color: "{colors.ink}"
    width: 2px
    offset: 2px
---

# Halfmoon Coffee Roasters checkout

> `index.html` is the ground truth. This file names its tokens and explains why they are what they are, so a rebuild in React, Vue or anything else keeps the idea and not only the values.

## Overview and intent

Halfmoon is a small roastery in Utrecht that sells bags of coffee and filter papers to the Netherlands and Belgium. This theme is its cart and checkout: one page, four steps (Cart, Delivery, Payment, Done), with the order's packing slip standing beside the steps the whole way through.

The value of a checkout is in its states, so every one of them is designed rather than left to defaults: the starting cart, the free-delivery threshold being approached and reached, a code that is not recognised and one that is, a line removed with an Undo, the empty bag, field errors on blur and on submit, a declined card, the few seconds of paying, and the paid confirmation.

**Signature idea: the packing slip that adds itself up.** The order summary is drawn as the slip that will go in the box: order number, date, roast date, a "Ship to" block, a tick column for the packer, "Packed by" and "Checked by" lines. It is not a static summary. As the cart changes, every figure on it counts to its new value and flashes in the note yellow for a moment, so the eye sees what changed. As the address is typed at step 2, the slip writes it in. When the card goes through, the slip's status turns from "Not paid yet" to a green "Paid" and gains the line "Paid by card ending 4242". The slip is the receipt of the conversation.

**Second idea: finished steps fold into one line.** A completed step collapses to its name, a summary ("4 items, €45.90", "Standard to 3511 ZN Utrecht", "Card ending 4242") and a "Change" link, on a numbered rail. The open step is the only panel. The page never gets longer as you progress; it gets more certain.

**Personality:** warm, exact, unfussy. A roaster who weighs every bag and writes the date on it. Friendly in type, strict in arithmetic.

## The arithmetic (one function, nothing typed twice)

Every figure on the page comes from one `compute(state)` function in the script, called on every change. Rebuilds must keep this: never store a total, always derive it.

- Prices include VAT and are held in cents. Kiambu AA, washed 250 g: 13.50. Huila decaf 250 g: 12.00. V60 papers, pack of 100: 6.90.
- Starting cart: Kiambu x2, Huila x1, papers x1. Subtotal 45.90.
- Code `FIRSTBAG`: 10% off coffee lines only, rounded to the cent (3.90 on the starting cart). It is not case sensitive and ignores spaces.
- Free standard delivery when goods after the code reach 50.00; otherwise standard is 4.95. Next day is always 7.95, collecting from the roastery is free. An empty cart has no delivery charge.
- Total = subtotal minus code plus delivery. The starting cart with standard delivery is 50.85, so the pay button reads "Pay €50.85".
- VAT is shown as included, split by rate: coffee at the low rate (9% in the Netherlands, 6% in Belgium), papers at 21%. Delivery takes the rates of the goods, split by their value, which is how Dutch VAT treats mixed shipments. Starting cart: 9% 3.57, 21% 1.33. Changing the country changes the split, not the total.
- The free-delivery strip states the gap: "€4.10 from free delivery" on the starting cart, "€8.00" with the code.

## Colour

The ground is `blush` (#FBE7DC), a peach that reads as paper in warm light, not as "pink". Panels and the slip sit on `sheet` (#FFFBF7), a warm white. Text and every filled control are `ink` (#2A1A14), a roasted brown-black rather than pure black, which keeps the page soft without losing contrast (16.23:1 on sheet, 13.98:1 on blush).

- `muted` (#6E574C): secondary text, summaries, metadata. 6.51:1 on sheet, 5.61:1 on blush, 4.71:1 on note.
- `border` (#D9BBAA): decorative only. Panel edges, slip rules, the step rail. It never carries meaning alone, so it is free of the 3:1 rule.
- `field-border` (#9A7B6B): anything you can operate. Inputs, steppers, option cards, todo markers. 3.76:1 on sheet, 3.24:1 on blush.
- `pay` (#1F6B4A): the pay button and success, nothing else. It appears on the Pay button, the "Paid" stamp, the paid marker and the check beside an applied code. Keeping green this scarce is what makes the Pay button the loudest thing on the payment step. `on-pay` on it: 6.26:1.
- `error` (#B3261E) and `error-surface` (#FCE9E6): field errors and the declined summary. Error text is 6.35:1 on sheet and 5.58:1 on the error surface.
- `note` (#F4D58A): the free-delivery strip and the "just changed" flash on slip figures. Ink on note: 11.73:1.
- `bag-kiambu`, `bag-huila`, `bag-label`: illustration only, for the drawn coffee bags. Never text.

Hover states use `ink-hover` and `blush-hover`. There are no gradients, no tints made by opacity, and no shadows.

## Typography

One family, Plus Jakarta Sans, in three weights: 400 for reading, 600 for labels and figures, 800 for headings and the total. A friendly geometric face suits a shop that sells to people at home; the 800 weight with tight tracking gives the "Checkout" heading and the total a stamped, confident look without needing a second display face.

- `heading` 52px/800, tracking -0.035em, `clamp(36px, 4.2vw, 52px)` in CSS. Used once, for the H1.
- `step` 22px/800 for the open step's heading. A folded step's heading drops to 17px so the open one leads.
- `body` 16px/400/1.55. Running text is held under `measure` (34em).
- `label` 14px/600 for field labels, option titles and link buttons.
- `small` 13px/400 for metadata, hints and slip detail.
- `total` 32px/800 for the slip total.

Figures that stack in a column (slip amounts, line totals, quantities, card number) use `tabular-nums`; standalone prose figures stay proportional. The fallback stack (Avenir Next, Segoe UI, Helvetica Neue) keeps the same geometric, open character if the web font is blocked.

There are no uppercase tracked labels anywhere. Sections are introduced by plain sentence-case labels.

## Layout and grid

Desktop: a 1240px page with 32px gutters. Two columns: the steps (fluid) and the slip (404px, sticky 24px from the top), 48px apart. The H1 sits top left with a short dated line top right ("roasted on Tuesday 1 December, order before 16:00").

The steps are an ordered list on a rail. Each step is a two-column grid: a 36px square marker and the step body. A 1.5px vertical line joins the markers; it turns ink once a step is done. The open step's body becomes a sheet panel with 18px corners; the others stay on the blush ground as single lines.

The first 1440x900 viewport holds the brand, the H1, the whole cart, the Continue button, the folded Delivery, Payment and Done lines, and the slip down to the total. That composition is the catalog thumbnail.

Cart rows: 64px drawing, name and meta, quantity stepper, line total, remove. The rows are laid out by a container query on the step body (560px), not by the window, so they reflow wherever the panel gets narrow: at 1024px, on a tablet and on a phone the stepper and total drop to a second row under the name.

## Elevation and borders

Flat. Depth comes from the two surfaces (blush ground, sheet panel) and 1.5px borders, never from shadows. Hierarchy between the open step and the rest is carried by the panel itself: only the open step is a sheet. The slip uses dotted rules between lines, a solid ink rule above the sums and a dashed rule above the sign-off, the three weights of line you find on a printed slip.

## Shape

Two radii: `control` 10px (inputs, buttons, steppers, option cards, markers, the strip, the error summary, status pill) and `panel` 18px (the open step and the slip). Nested corners derive from these: a segmented control's inner pill is `control` minus its 3px inset; the tick boxes, the change flash and text-link focus use `nested` 4px. Step markers are 10px squares rather than circles, so the whole page speaks one shape language. The only circles are drawings: the half-moon mark and the moon phases.

## Motion

- Changed figures on the slip count from old to new over `dur-count` (420ms, ease-out cubic) and flash `note` yellow over `dur-flash` (900ms). This is the "adds itself up" moment and the only expressive motion.
- An opening step fades and rises 6px over `dur-step` (220ms).
- Hover colour changes take `dur-fast` (150ms).
- Paying shows a spinner (`dur-spin`) for `dur-pay` (1400ms), a simulated network wait.
- Nothing moves on load; the page is finished at first paint.

With `prefers-reduced-motion: reduce` every animation and transition is removed: figures change at once, steps switch at once, the spinner stops turning. The paying wait still happens, because it is a state, not an animation.

## Components

**Masthead.** Half-moon mark (a circle half filled in ink) and the wordmark "Halfmoon" with "Coffee Roasters, Utrecht" under it; a support email and "Secure checkout" with a lock on the right. Below 640px the subline and the support email go and "Secure" stays.

**Step row and marker.** States: todo (outlined marker, muted heading), current (ink marker, panel open, `aria-current="step"`), done (sheet marker with ink outline and a check, one-line summary, "Change" link), paid (green marker). Change links disappear once the order is paid. Opening a step moves focus to its heading (`tabindex="-1"`), so screen reader and keyboard users land at the start of the new content.

**Free-delivery strip.** Note-yellow bar with the gap in bold ("€4.10 from free delivery.") and a five-phase moon meter: new, crescent, half, gibbous, full. A phase is drawn in ink once the goods reach its quarter of €50; unreached phases are dashed outlines. On reaching €50 the full moon fills and the sentence becomes "Free delivery. Your coffee is over €50, so standard delivery is on us." The meter has an `aria-label` with the figures.

**Cart line.** Drawing (a flat bag in the coffee's colour with a half-moon label, or a stack of filter cones), name, origin and weight, unit price, stepper (minus disabled at 1, plus disabled at 9), line total, remove. Removing replaces the row with a dashed "Huila decaf is out of your bag. Undo" line and moves focus to Undo. Only the last removal can be undone.

**Code field.** Input and an outline "Apply" button, with the hint "First order with us? FIRSTBAG takes 10% off the coffee." Empty: "Type a code first". Unknown: the code is echoed back in capitals and the field keeps focus. Applied: an ink-outlined chip with a green check, "FIRSTBAG takes €3.90 off the coffee" and a Remove link, which receives focus.

**Empty bag.** A drawn empty bag with a dashed circle where the label would be, "Your bag is empty", a line that keeps the free-delivery promise in view, a primary "Put this week's coffee back" and, if a removal is still undoable, "Undo, put the Kiambu AA back".

**Fields.** Label above, 48px input, error below with a warning icon. Errors appear on blur once the field has content, on submit for every field, and clear as soon as the value becomes valid. On submit the first invalid field receives focus. Each error is linked by `aria-describedby` and the input gets `aria-invalid` and a 2px error border. Postcodes are checked per country (NL "3512 JE", BE "9000") and a valid Dutch one is tidied to "3511 ZN" on blur.

**Country switch.** A two-option segmented radio group (Netherlands, Belgium). Arrow keys move between options.

**Delivery options.** Radio cards: a dot, title, date line, price. The checked card gets a 2px ink border and a filled dot. Standard shows "€4.95" struck through and "Free" once the threshold is reached.

**Card fields.** Card number grouped in fours as you type (the caret stays put), Luhn checked, with a card icon inside the field. Expiry as MM/YY, rejected if before 12/26. Security code 3 or 4 digits. Name on card. A dashed note prints the two demo numbers.

**Pay button.** Full width, 56px, `pay` green, lock icon, label always the live total: "Pay €50.85". While paying: spinner, "Paying €50.85", fields disabled.

**Declined summary.** Error-surface box with a warning icon, "The card was declined", the last four digits, "Nothing was charged", and a link that focuses and selects the card number. It receives focus when it appears and the card field shows "Declined by the bank".

**Done.** A green check, "Paid. Order HM-20418 is on the packing bench.", the email the receipt went to, and a dated timeline that depends on the delivery choice (standard: packed Thursday 3, posted Friday 4, arrives Monday 7 December; next day: arrives Friday 4; collect: ready from Friday 4 at 10:00). "Start a new order" resets the demo.

**Packing slip.** Header (mark, "Packing slip", status pill), meta row (order, date, roast date), Ship to (or "For collection by"), method line, item table (tick, qty, item and meta, amount), sums (subtotal, code, delivery, total, VAT by rate), paid line, sign-off. On screens of 960px and narrower it moves below the steps and a compact "Packing slip, 4 items, €50.85" bar at the top of the steps links down to it, so the total is never out of sight and the slip is never hidden.

## Responsive behaviour

- Over 960px: two columns, sticky slip.
- 960px and under: one column (max 680px), slip after the steps, slip bar at the top.
- 640px and under: 16px gutters; the open step's marker moves inside its panel beside the heading so the panel uses the full width; folded steps keep the rail with 28px markers; Continue becomes full width; the done timeline stacks date over text.
- Cart rows and the code row follow the panel width through the container query at 560px, and tighten again at 340px.
- No horizontal overflow at 360, 768, 1024, 1280 or 1440px.

## Accessibility

- One H1 ("Checkout"); each step and the slip has an H2. Landmarks: header, main, aside (the slip), footer.
- Focus ring: 2px ink outline with a 2px offset on every control, including the visually hidden radio inputs (drawn on their visible card or segment). Ink on blush and sheet is far above 3:1.
- Opening a step focuses its heading; a declined payment focuses the summary; removing a line focuses Undo; applying a code focuses Remove.
- Quantity buttons are named ("One more Kiambu AA, washed"), the quantity is an `output` with `aria-live`. A polite live region announces the new order total after changes, and the paying and declined states.
- All text pairs meet AA (see Colour). Disabled stepper buttons drop to `border` colour, as disabled controls are exempt.
- Reduced motion is honoured completely (see Motion).

## Do and don't

Do:
- Derive every figure from the cart array through one function, and test the totals in every state.
- Keep `pay` green for paying and success only, so the Pay button owns the colour.
- Keep the slip visible at every width. If space is short, move it, never collapse it.
- Write error messages that say what to type ("Dutch postcodes are four digits and two letters, like 3512 JE").
- Fold finished steps to one line with a summary and a Change link.

Don't:
- Don't add shadows, gradients or a third radius.
- Don't turn the slip into a generic "Order summary" card; the tick column, meta row, ship-to block and sign-off are what make it a slip.
- Don't use the note yellow for anything but the free-delivery strip and the change flash.
- Don't show errors on fields the user has not touched yet, except after a submit.
- Don't auto-advance between steps or open anything over the page.
