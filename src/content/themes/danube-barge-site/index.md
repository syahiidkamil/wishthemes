---
title: "Vodostaj: Danube Barge Operator Site"
category: "landing"
tags:
  - logistics
  - freight
  - barge
  - river
  - tracking
  - quote-form
  - serbia
  - light
  - photography
frameworks:
  - HTML
description: "Site for an invented pushed-barge operator on the Danube. The river is drawn to scale by kilometre with today's gauges and convoys on it, a waybill number lights its convoy with arrival time, and a quote is computed from the shallowest crossing on the route."
thumbnail: "/theme-files/danube-barge-site/thumbnail.png"
files:
  html: "/theme-files/danube-barge-site/index.html"
  components: "/theme-files/danube-barge-site/components.html"
  design: "/theme-files/danube-barge-site/design.md"
  bundle: "/theme-files/danube-barge-site/bundle.zip"
links:
  preview: "/themes/danube-barge-site/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/danube-barge-site"
featured: false
date: "2026-12-23"
backlogId: "T098"
inside:
  unit: sections
  scheme: light
  parts:
    - name: "River today"
      what: "Photograph band, then the Danube to scale by km with gauges and convoys; a waybill number lights one with arrival"
    - name: "Gauges"
      what: "Table of seven readings with draught and tonnes, surcharge bands, and a slider that reloads a barge cross-section"
    - name: "Cargo"
      what: "Seven cargo lines with tonnes per barge and a summed total, a crane and a lock photograph, fleet figures"
    - name: "Request a quote"
      what: "Tonnes, two ports and a week give barges, hours and freight from the route's shallowest gauge; errors and a note"
    - name: "Offices"
      what: "Novi Sad, Vukovar and Galați with their river km, what each does and an email link"
  notIncluded: "No backend: the form sends nothing and waybills are four built-in samples. Gauge readings, loads, rates and convoys are invented; some river km are approximate."
---

For a barge, ferry or freight operator whose customers ask where the cargo is and what the water allows, before they ask anything about the company.

## Files

- `index.html`: the whole page, with the river strip, gauges, cargo, quote form and offices in one file. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone, with their states side by side.
- `design.md`: the tokens, the data rules, the sources of the river kilometres and the reasoning.
- `PHOTOS.md`: the photographer, source page, licence and changes of each photograph.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
