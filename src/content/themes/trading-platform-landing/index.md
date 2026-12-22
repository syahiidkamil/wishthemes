---
title: "Halfspread: Trading Platform Landing Page"
category: "landing"
tags:
  - landing-page
  - trading
  - broker
  - forex
  - finance
  - cost-calculator
  - cyprus
  - light
frameworks:
  - HTML
description: "The landing page of an invented Cyprus broker that shows the cost before the order: a watch list of spreads and nightly funding beside a cost ticket that itemises spread, commission and overnight funding and names the price that makes you level. Invented prices, 18 December 2026."
thumbnail: "/theme-files/trading-platform-landing/thumbnail.png"
files:
  html: "/theme-files/trading-platform-landing/index.html"
  components: "/theme-files/trading-platform-landing/components.html"
  design: "/theme-files/trading-platform-landing/design.md"
  bundle: "/theme-files/trading-platform-landing/bundle.zip"
links:
  preview: "/themes/trading-platform-landing/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/trading-platform-landing"
featured: false
date: "2026-12-23"
backlogId: "T035"
inside:
  unit: sections
  scheme: light
  parts:
    - name: "Watch list"
      what: "Nine instruments with sell, buy, spread and costs at your size, filtered by group; a row loads the ticket"
    - name: "Cost ticket"
      what: "Direction, size and closing day give spread, commission, funding, total and the price that makes you level"
    - name: "What each line is"
      what: "Each charge worked out for the order on the ticket, with a half-spread scale and the three-times night"
    - name: "Practice account"
      what: "Five practice trades with costs and results in euro, one of which moved the right way and still lost"
    - name: "Open an account"
      what: "Three steps with what each needs, and a dialog that takes an email address and says nothing was sent"
  notIncluded: "No price feed, sign-in, orders or account: prices, rates and the loss percentage are invented examples, and the forms send nothing. Light theme only; the ticket resets on reload."
---

For a broker or trading app whose selling point is clear charges: a visitor prices an order, with its nights, before signing up.

## Files

- `index.html`: the whole page, with the rate sheet, the cost function, the ticket and every section in one file. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone, with their main states.
- `design.md`: the tokens, layout, and reasoning, documented on top of `index.html`.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
