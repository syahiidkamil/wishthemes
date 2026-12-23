---
title: "Lauteet: Public Sauna Directory"
category: "landing"
tags:
  - directory
  - listings
  - filters
  - opening-hours
  - sauna
  - finland
  - light
  - photography
frameworks:
  - HTML
description: "A city directory of public saunas in Tampere for an invented site, prices in euros. A large photograph beside most listings, open state and sides worked out from each week's hours, filter counts that stay true, a sauna page, and a claim flow that changes the listing's check date."
thumbnail: "/theme-files/sauna-directory/thumbnail.png"
files:
  html: "/theme-files/sauna-directory/index.html"
  components: "/theme-files/sauna-directory/components.html"
  design: "/theme-files/sauna-directory/design.md"
  bundle: "/theme-files/sauna-directory/bundle.zip"
links:
  preview: "/themes/sauna-directory/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/sauna-directory"
featured: false
date: "2026-12-23"
backlogId: "T096"
inside:
  unit: sections
  scheme: light
  parts:
    - name: "Public saunas in Tampere"
      what: "18 rows: photo, open state and closing time, sides, lake hole, heat, price and who last checked it"
    - name: "Filters"
      what: "Open now, lake hole, side and heat with live counts, three sort orders and an empty result that names one filter"
    - name: "Hours this week"
      what: "A sauna page with seven days, turns by the hour, today tinted, check history and a facts panel"
    - name: "This is mine"
      what: "Find a sauna, confirm a demo code, set today's hours, prices and ice hole; states and counts update"
    - name: "How checks work"
      what: "Owner, volunteer and older than 60 days, explained, with a second way into the claim flow"
  notIncluded: "No server: the code is shown on screen, edits last until reload and the clock is fixed at Saturday 12 December 17:30. No map, search, reviews or booking."
---

For a local directory where hours matter and listings go stale: saunas, swimming spots, studios or markets, each with a photograph, a true open state and the date someone last checked it.

## Files

- `index.html`: the whole page, with the listings, filters, sauna page and claim dialog in one file. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone, with every state side by side.
- `design.md`: the tokens, layout, and reasoning, documented on top of `index.html`.
- `PHOTOS.md`: the source, creator and licence of each photograph, and which were generated.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
