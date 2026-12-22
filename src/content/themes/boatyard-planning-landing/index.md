---
title: "Ledig: Boatyard Planning Landing Page"
category: "saas"
tags:
  - landing-page
  - saas
  - planning
  - scheduling
  - capacity
  - boatyard
  - norway
  - light
frameworks:
  - HTML
description: "A landing page for invented planning software for small boatyards, laid out as one Monday meeting. A week board, people and berths by sixteen weeks, and a job you move to find the week that fits."
thumbnail: "/theme-files/boatyard-planning-landing/thumbnail.png"
files:
  html: "/theme-files/boatyard-planning-landing/index.html"
  components: "/theme-files/boatyard-planning-landing/components.html"
  design: "/theme-files/boatyard-planning-landing/design.md"
  bundle: "/theme-files/boatyard-planning-landing/bundle.zip"
links:
  preview: "/themes/boatyard-planning-landing/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/boatyard-planning-landing"
featured: false
date: "2026-12-23"
backlogId: "T009"
inside:
  unit: sections
  scheme: light
  parts:
    - name: "Boats this week"
      what: "Week board of boats by day, the open request pinned first, with this week's booked hours and heated sheds in the bar"
    - name: "Who is on what"
      what: "Eight people by sixteen weeks with hours under each week, red when over, and a capacity bar for the whole yard"
    - name: "Where they sit"
      what: "Four berths by week, then a yard plan you switch with week buttons; a free berth says ledig"
    - name: "Can we take it?"
      what: "Pick a start week and read yes or no with the reason, the four weeks of hours, and pencil the job into the plan"
    - name: "Decided"
      what: "Decisions with owner and date, a comment thread, sign-off chips and a drafted reply you can copy"
    - name: "Price by yard size"
      what: "Three prices by the number of people at the yard, with the demo yard marked"
  notIncluded: "No backend, sign-in or saving: the plan lives in the page script. Sign in and the try buttons open a note that this is a demo page; the email address is a placeholder. No dark mode."
---

For planning or scheduling software sold to a small workshop, yard or studio, where the question is whether the next job fits in people's hours and the places to do it.

## Files

- `index.html`: the whole page, with the data, the two limits, the week grids, the verdict and every state in one file. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone, with their states side by side.
- `design.md`: the tokens, layout, data rules and reasoning, documented on top of `index.html`.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
