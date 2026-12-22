---
version: alpha
name: "Site migration landing / Holdfast"
description: "Landing page for Holdfast, invented software that keeps search traffic through a website move. White ground, warm near-black ink, one red for actions and the two weekly averages, one family, Nata Sans, for headings, text and figures, and a customer's result as the headline with its weekly clicks drawn under it."

colors:
  ground: "#FFFFFF"
  on-ground: "#1A1614"
  soft: "#FAF5F3"
  on-soft: "#1A1614"
  ink: "#1A1614"
  muted: "#625A56"
  accent: "#BE1E2D"
  on-accent: "#FFFFFF"
  line: "rgba(26, 22, 20, .14)"
  field-line: "#8B827E"
  bar-before: "#958A86"
  bar-after: "#372F2C"

typography:
  h1:
    fontFamily: "Nata Sans, system-ui, sans-serif"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: -0.028em
    fontVariantNumeric: "lining-nums"
  h2:
    fontFamily: "Nata Sans, system-ui, sans-serif"
    fontSize: 33px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.022em
  h3:
    fontFamily: "Nata Sans, system-ui, sans-serif"
    fontSize: 19px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.012em
  quote:
    fontFamily: "Nata Sans, system-ui, sans-serif"
    fontSize: 21px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: -0.012em
  body:
    fontFamily: "Nata Sans, system-ui, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.625
    fontVariantNumeric: "tabular-nums lining-nums"
  figure-large:
    fontFamily: "Nata Sans, system-ui, sans-serif"
    fontSize: 44px
    fontWeight: 400
    lineHeight: 1.1
    fontVariantNumeric: "tabular-nums lining-nums"
  label:
    fontFamily: "Nata Sans, system-ui, sans-serif"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.54

rounded:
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
  section: 112px
  section-mobile: 64px

layout:
  maxWidth: 1200px
  gutter: 24px
  gutterMobile: 16px
  headerHeight: 68px

components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.control}"
  button-line:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
  case-tab-selected:
    textColor: "{colors.ink}"
    borderColor: "{colors.accent}"
  input:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    borderColor: "{colors.field-line}"
    rounded: "{rounded.control}"
  price-row-current:
    backgroundColor: "{colors.soft}"
    borderColor: "{colors.accent}"
---

## Overview and intent

A product page for software that keeps search traffic through a website move. The reader is a marketing
lead with a platform change booked for January who is afraid of losing half the traffic. The page answers
three things in order: what happened to someone like you, what happens to one of your old addresses, and
what it costs for a site your size.

The first view is not a product window. It is one customer's result written as a sentence, the sum behind
that sentence, and the weekly clicks drawn under it.

## The one distinctive decision

The headline compares two averages: eight weeks before the move and eight from it. Both averages are drawn
across the weekly bars as two level red lines, so the claim can be checked by eye. The sum sentence adds
how much the same weeks moved a year earlier, so the reader can tell the season from the move. One case
kept less than the others and says which pages went wrong.

## Colour

White ground, warm near-black ink, one muted tone, one pale warm band for the two sections that stand
apart, and one red. Red is for the primary action, links, the move marker, the average lines, form errors, the
not-on-the-list answer and the current price row. There is no green or amber: a percentage is not a status, and the page does not cheer.
The bars are warm grey before the move and near-black from it, both at least 3:1 on white.

## Type

Nata Sans is the only family: headings, quote, wordmark, text and figures. Headings are semibold and
tightened a little; the wordmark is bold. Every column and running figure uses tabular lining figures.
Totals stay in the regular weight, because bold digits in Nata Sans are a different width.

## Layout

One column up to 1200px. Sections are separated by space, not by boxes, and each opens with its heading
alone, with no small label above it. The chart, the funnel table and the price table are drawn on the page
with hairlines. The questions are not folded away: every answer is open in a three-column grid, and the
one a buyer most fears ("Will we keep every click?") takes two columns and larger text. Nothing is a
floating card.

## Data

Every figure comes from one `CASES` array in the page script (weekly rows of clicks, the same week a year
earlier, impressions, product views and orders, plus address counts and a sample redirect table) and one
`TIERS` table. Rules that must stay true when you replace the data:

- redirected plus retired equals the number of old addresses
- funnel stages never increase from impressions to orders
- the move date is a Monday, and there are eight weeks on each side of it
- the headline percentage is clicks from the move divided by clicks before it

## Components

Case tabs, the result headline with its sum line, the weekly bar chart with move marker and average
lines, the facts row, the funnel table, the quote block, the other-move row with its small chart, the
address check with its three answers, the redirect table, the move timeline, the price tier table, the
open answers grid and the move form (it offers the earliest possible switch week and the four after it). `components.html` shows each with its states.

The chart is redrawn by script at the width it is given, so its labels never shrink below 11px. Without
script the headline, the sum and a sentence with both averages stay readable.

## Imagery

None, on purpose. This product has no objects to photograph, and a stock office picture would say
nothing. The chart is the image. If you add photographs for a customer of your own, put them beside the
quote, never behind the chart.

## Motion

None beyond hover and focus states and the menu. Switching a case redraws at once. `prefers-reduced-motion`
turns off smooth scrolling.

## Responsive behaviour

Under 1080px the navigation becomes a menu button. Under 900px the two-column sections stack, and under
640px each funnel stage becomes its own block, so no figure is cut off. The answers go from three
columns to two under 860px and to one under 600px. The chart has fewer date labels on
narrow screens. Long addresses wrap after a slash.

## Accessibility

One `h1`, a skip link, visible red focus outlines, tabs that take arrow keys, live regions for the address
answer and the price, a hidden table of the weekly values behind the chart, and labels on every field.

## Do and don't

- Do keep one case that went less well, with the reason.
- Do draw the averages the headline compares.
- Don't add a gradient area under the chart, a logo wall or a promise about ranking positions.
- Don't turn the price table into three cards.
- Don't add a serif for the headline or a small label over each section: both turn the page into the
  usual software landing page.
