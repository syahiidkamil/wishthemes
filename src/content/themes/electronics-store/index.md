---
title: "Deadbug Supply: bench tool and test gear store"
category: "ecommerce"
tags:
  - electronics
  - test-equipment
  - store
  - parametric-search
  - compare
  - taiwan
  - light
  - photography
frameworks:
  - HTML
description: "A store for an invented Taipei bench tool shop, prices in NT$. Products are spec rows, not cards: six comparable columns per department, filters led by where you will probe, a compare tray that shows only what differs, open box units with their reasons, and a cart with tax and delivery worked out."
thumbnail: "/theme-files/electronics-store/thumbnail.png"
files:
  html: "/theme-files/electronics-store/index.html"
  components: "/theme-files/electronics-store/components.html"
  design: "/theme-files/electronics-store/design.md"
  bundle: "/theme-files/electronics-store/bundle.zip"
links:
  preview: "/themes/electronics-store/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/electronics-store"
featured: false
date: "2026-12-23"
backlogId: "T111"
inside:
  unit: views
  scheme: light
  parts:
    - name: "Meters"
      what: "7 meters as rows of six specs; filter by where you will probe, true RMS, price and stock; sort any comparable column"
    - name: "Bench supplies"
      what: "Linear, switching, triple and isolation units, filtered by current and type"
    - name: "Soldering"
      what: "Station, USB-C iron, hot air, fume extractor and board holder, filtered by power source"
    - name: "Oscilloscopes"
      what: "Two bench, one handheld and one USB scope; filter by channels or isolated inputs"
    - name: "Probes and leads"
      what: "Test leads, scope and differential probes and clips, each with its category rating"
    - name: "Open box and last units"
      what: "5 reduced units, each with its reason, warranty and a price computed from list and percent"
    - name: "Rating guide"
      what: "CAT IV, III and II drawn along a supply line, with the meters that reach each one and a filter button"
    - name: "Delivery"
      what: "Counter, convenience store and courier with fees, arrival dates, hours and a counter photograph"
  notIncluded: "No product page, account or payment: Check out shows a note, the company number is only checked for length, and nothing is saved between visits."
---

For an electronics, test gear or tool shop whose buyers choose by specification: rows that can be read down a column, a compare tray that shows only differences, and honest open box prices.

## Files

- `index.html`: the whole store, with the departments, filters, compare dialog, cart drawer and data arrays in one file. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone, with their states.
- `design.md`: the tokens, layout and reasoning, documented on top of `index.html`.
- `PHOTOS.md`: what each of the 25 generated photographs shows and how it was processed.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
