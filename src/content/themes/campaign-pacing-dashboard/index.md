---
title: "Relevo: Campaign Pacing Dashboard"
category: "dashboard"
tags:
  - dashboard
  - marketing
  - budget-pacing
  - campaign
  - nonprofit
  - health
  - light
  - charts
frameworks:
  - HTML
description: "Ad budget pacing for an invented blood bank's December donor campaign in San José, in colones: blood group need, one channel row on a shared 31 day axis, a move-budget panel with a diminishing returns curve, the path from reached to donated, and eight adverts."
thumbnail: "/theme-files/campaign-pacing-dashboard/thumbnail.png"
files:
  html: "/theme-files/campaign-pacing-dashboard/index.html"
  components: "/theme-files/campaign-pacing-dashboard/components.html"
  design: "/theme-files/campaign-pacing-dashboard/design.md"
  bundle: "/theme-files/campaign-pacing-dashboard/bundle.zip"
links:
  preview: "/themes/campaign-pacing-dashboard/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/campaign-pacing-dashboard"
featured: false
date: "2026-12-23"
backlogId: "T142"
inside:
  unit: sections
  scheme: light
  parts:
    - name: "Day 21 of 31"
      what: "Spent, budget and today's plan on one bar, with the gap, donations so far and the forecast against the goal"
    - name: "Blood group need"
      what: "Eight groups with days of stock; the short one in red, low ones in amber, and which groups the adverts should call"
    - name: "Channel pacing"
      what: "Six rows on one day axis: plan, spent, the rest of the budget, a run-out date or unspent money, booked and cost"
    - name: "Move budget"
      what: "Pick from, to and an amount; see donations expected on a curve, preview the rows, apply or reset"
    - name: "Path to donation"
      what: "Reached, booking page, booked, came in and donated per channel, with the share of each step"
    - name: "Adverts"
      what: "Eight creatives with spend, bookings and cost per booking: photographs, posters, search, message and radio"
  notIncluded: "No ad platform connection, sign-in or saving: figures are invented, moves reset on reload and the forecast is a stated assumption. CSV export works."
---

For a marketer or small agency pacing one fixed budget across channels who needs to see what is behind, what runs out, and what moving money would buy.

## Files

- `index.html`: the whole dashboard with its data, charts and move panel in one file.
- `components.html`: its components standalone, with the need cells, channel rows, move panel, path table and advert types.
- `design.md`: tokens, layout, data rules and the forecast assumption.
- `PHOTOS.md`: creator, licence and source page of each photograph.
- `index.md`: this file, the theme's metadata.
