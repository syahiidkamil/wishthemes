---
title: "İmbat Fırın: Bakery and Cafe Site"
category: "landing"
tags:
  - bakery
  - cafe
  - local-business
  - opening-hours
  - timetable
  - turkey
  - light
  - photography
frameworks:
  - HTML
description: "A one-page site for an invented wood-oven bakery in İzmir, built as the morning's oven timetable. Each load has a photograph strip and a state worked out from the time, a clock the visitor can move, a tray of gevrek to hold and the walk there in words."
thumbnail: "/theme-files/bakery-cafe-site/thumbnail.png"
files:
  html: "/theme-files/bakery-cafe-site/index.html"
  components: "/theme-files/bakery-cafe-site/components.html"
  design: "/theme-files/bakery-cafe-site/design.md"
  bundle: "/theme-files/bakery-cafe-site/bundle.zip"
links:
  preview: "/themes/bakery-cafe-site/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/bakery-cafe-site"
featured: false
date: "2026-12-23"
backlogId: "T053"
inside:
  unit: sections
  scheme: light
  parts:
    - name: "What is out of the oven"
      what: "Nine oven loads in time order, each with a photo strip, state, count and tray marks; a clock recounts them"
    - name: "What goes with it"
      what: "Price list in lira for gevrek, boyoz, kumru and drinks, beside two photographs"
    - name: "The room"
      what: "Three photographs of the room, the dough and the wrapping, with notes on seats and take-away"
    - name: "Hold a tray"
      what: "Hold 1 to 12 gevrek for a time inside hours; names the load it comes from or the first time that works"
    - name: "How to walk there"
      what: "Three walking steps from the ferry pier, the address and a table of hours with two holiday dates"
  notIncluded: "No ordering, payment, map or backend: the clock is a demo, counts come from one array, a hold lasts until reload and the email address is invented."
---

For a bakery, cafe or counter shop that sells out in the morning and wants visitors to see what is left, when the next batch comes and how to get there before it is gone.

## Files

- `index.html`: the whole page, with the oven timetable, the clock, the hold form and every state in one file. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone, with every state side by side.
- `design.md`: the tokens, layout, and reasoning, documented on top of `index.html`.
- `PHOTOS.md`: which images are generated, the prompt for each, and how they were cropped.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
