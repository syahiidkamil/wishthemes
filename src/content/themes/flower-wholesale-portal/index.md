---
title: "Koelcel: Flower Wholesale Order Portal"
category: "ecommerce"
tags:
  - wholesale
  - order-form
  - b2b
  - florist
  - netherlands
  - ecommerce
  - light
  - photography
frameworks:
  - HTML
description: "The order page of an invented cut flower wholesaler in Aalsmeer, where the price list is the order form: rose varieties down, stem lengths across, boxes typed into the cell. Box prices, VAT, a computed cut-off and the delivery day follow every keystroke."
thumbnail: "/theme-files/flower-wholesale-portal/thumbnail.png"
files:
  html: "/theme-files/flower-wholesale-portal/index.html"
  components: "/theme-files/flower-wholesale-portal/components.html"
  design: "/theme-files/flower-wholesale-portal/design.md"
  bundle: "/theme-files/flower-wholesale-portal/bundle.zip"
links:
  preview: "/themes/flower-wholesale-portal/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/flower-wholesale-portal"
featured: false
date: "2026-12-23"
backlogId: "T122"
inside:
  unit: sections
  scheme: light
  parts:
    - name: "Christmas week roses"
      what: "Six roses by five stem lengths: price, stock and a box field per cell; arrow keys walk the grid"
    - name: "Your order"
      what: "Docked total with lines, VAT, delivery fee and day; after the 10:00 cut-off the day moves"
    - name: "Other flowers"
      what: "Twelve ruled list lines for Christmas, flowers and greens that add to the same order"
    - name: "Rounds and cut-offs"
      what: "Delivery days with computed order-by times, four rounds and a photograph of auction trolleys"
    - name: "Box prices"
      what: "Pick a rose and length to see the price at 1, 3 and 8 boxes"
    - name: "Trade account"
      what: "Form with KvK and VAT numbers, format checks and example values marked"
  notIncluded: "No sign-in, payment or backend: orders and requests stay in the page. The clock is fixed for the demo, with a switch to see it after 10:00."
---

For a wholesaler or grower whose customers know what they want: a two-way price grid that takes the order in place, with box prices, a cut-off and delivery rounds around it.

## Files

- `index.html`: the whole page, with the grid, the order panel, the phone sheet and every state in one file. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone, with every state side by side.
- `design.md`: the tokens, layout, data rules and reasoning.
- `PHOTOS.md`: the creator, source page and licence of each photograph, and how it was cropped.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
