---
title: "Silvermine Greens: Online Grocery Store"
category: "ecommerce"
tags:
  - grocery
  - ecommerce
  - cart
  - delivery
  - food
  - south-africa
  - light
  - photography
frameworks:
  - HTML
description: "The shop page of an invented online grocer in Cape Town, prices in rand. Aisles, weekly offers, 25 product cards with loose goods by weight, a sold-out swap, a delivery window picker and a basket whose delivery fee, VAT and total are computed from one product list."
thumbnail: "/theme-files/grocery-store/thumbnail.png"
files:
  html: "/theme-files/grocery-store/index.html"
  components: "/theme-files/grocery-store/components.html"
  design: "/theme-files/grocery-store/design.md"
  bundle: "/theme-files/grocery-store/bundle.zip"
links:
  preview: "/themes/grocery-store/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/grocery-store"
featured: false
date: "2026-12-23"
backlogId: "T114"
inside:
  unit: sections
  scheme: light
  parts:
    - name: "This week's offers"
      what: "Rail of discounted lines with old price, saving and an add button; arrows page through it"
    - name: "All aisles"
      what: "25 cards with farm and pick day; add by item or in 250 g steps; filter by aisle, search or organic"
    - name: "Your basket"
      what: "Change amounts, swap a sold-out line, watch the free delivery meter, delivery fee, VAT and total"
    - name: "Delivery slot"
      what: "Pick one of four windows on three days; full ones are disabled and the fee follows into the basket"
    - name: "Farms we buy from"
      what: "Seven invented growers and makers; each button filters the shop to their lines"
  notIncluded: "No product page, sign-in, address form, payment or order history: checkout and account links are placeholders. Nothing is saved; a reload restores the starting basket."
---

For a grocer, market or farm box shop that sells by item and by weight, and needs the basket, delivery window and sold-out swaps worked through before a backend exists.

## Files

- `index.html`: the whole page, with the product data, the basket model and every state in one file. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone, with their states side by side.
- `design.md`: the tokens, layout, data rules and reasoning, documented on top of `index.html`.
- `PHOTOS.md`: the creator, source page and licence of each photograph, and how it was changed.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
