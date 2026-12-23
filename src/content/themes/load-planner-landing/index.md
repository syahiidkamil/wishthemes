---
title: "Ralla: Load Planner Landing Page"
category: "saas"
tags:
  - landing-page
  - saas
  - logistics
  - load-planning
  - transport
  - italy
  - interactive
  - dark
frameworks:
  - HTML
description: "A landing page for invented load planning software. A 13.6 m trailer is drawn flat with its axle loads under it: move a pallet or leave a 40 cm gap and the figures recompute for every drop, then print the loading sheet."
thumbnail: "/theme-files/load-planner-landing/thumbnail.png"
files:
  html: "/theme-files/load-planner-landing/index.html"
  components: "/theme-files/load-planner-landing/components.html"
  design: "/theme-files/load-planner-landing/design.md"
  bundle: "/theme-files/load-planner-landing/bundle.zip"
links:
  preview: "/themes/load-planner-landing/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/load-planner-landing"
featured: false
date: "2026-12-23"
backlogId: "T015"
inside:
  unit: sections
  scheme: dark
  parts:
    - name: "Load plan"
      what: "33 places seen from above: move a pallet or leave a 40 cm gap and steer, drive, trailer and gross recompute"
    - name: "Orders on this load"
      what: "Three drops with goods, pallets, weight and the rows they stand in, plus the pallet the weight leaves behind"
    - name: "Unloading order"
      what: "Axle loads on each leg with a small floor plan that empties stop by stop"
    - name: "Loading sheet"
      what: "A printable page written from the plan: last drop first, axle figures by leg, a hold stamp when over"
    - name: "Price per planner seat"
      what: "One price with a seat stepper that totals the month and the year"
    - name: "Request a demo"
      what: "Four fields with inline errors for name and email"
  notIncluded: "No backend or saving: the form sends nothing and a reload resets the plan. One vehicle, lengthwise model only, no load securing, side balance or routing. No light mode."
---

For software that plans a physical load or space against hard limits, where the page should let a buyer move one thing and watch the figures answer.

## Files

- `index.html`: the whole page, with the trailer model, the plan, every leg, the sheet and all states in one file. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone, with their states side by side.
- `design.md`: the tokens, layout, data rules and reasoning, documented on top of `index.html`.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
