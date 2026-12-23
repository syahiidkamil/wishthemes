---
title: "Yearwood's Pharmacy: Dose Packet Site"
category: "landing"
tags:
  - pharmacy
  - medication
  - healthcare
  - local-business
  - week-grid
  - barbados
  - light
  - photography
frameworks:
  - HTML
description: "The website of an invented neighbourhood pharmacy in Bridgetown that packs medicines by day and time. It opens on the week of packets; moving the pick-up past the holidays shows which packets would be missing."
thumbnail: "/theme-files/pharmacy-packets-site/thumbnail.png"
files:
  html: "/theme-files/pharmacy-packets-site/index.html"
  components: "/theme-files/pharmacy-packets-site/components.html"
  design: "/theme-files/pharmacy-packets-site/design.md"
  bundle: "/theme-files/pharmacy-packets-site/bundle.zip"
links:
  preview: "/themes/pharmacy-packets-site/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/pharmacy-packets-site"
featured: false
date: "2026-12-23"
backlogId: "T063"
inside:
  unit: sections
  scheme: light
  parts:
    - name: "His week"
      what: "Seven days by four times as packets; change the pick-up day or deliver, and missing ones are marked and counted"
    - name: "How the packets work"
      what: "Three packet labels with name, time, date and contents, three one line steps and what stays out of packets"
    - name: "His medicines"
      what: "Table of five example medicines with the count at each time and in a week, and three safety notes"
    - name: "Ask for a repeat"
      what: "Tick medicines or note a change; an empty form is refused and a sent one is confirmed in place"
    - name: "Opening hours"
      what: "Eleven days computed from weekly hours and public holidays, today marked, with collection and delivery notes"
    - name: "At the counter"
      what: "Blood pressure check, vaccines and a bag check beside one photograph of hands folding a paper bag"
  notIncluded: "No sign-in, account, payment or server: repeat requests are not sent. Medicines, prices, hours and dates are example data in the script, fixed to 23 December 2026. The photograph is generated."
---

For an independent or community pharmacy that packs weekly doses, where a relative needs to see what is coming, when, and whether a holiday leaves a gap.

## Files

- `index.html`: the whole page, with the week grid, packet labels and every state in one file. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone, with their states side by side.
- `design.md`: the tokens, layout and reasoning, documented on top of `index.html`.
- `PHOTOS.md`: how the one image was made (generated, no real person) and how it was cropped.
- `index.md`: this file, the theme's metadata (title, category, tags and the bundle paths above).
