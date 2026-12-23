---
title: "Passline: Restaurant POS Landing Page"
category: "saas"
tags:
  - landing-page
  - saas
  - restaurant
  - point-of-sale
  - lebanon
  - interactive
  - light
frameworks:
  - HTML
description: "A landing page for an invented restaurant point of sale. A kitchen board, a waiter's handheld, a table QR menu and a delivery listing share one count: fire three orders and the sea bass is struck off all four."
thumbnail: "/theme-files/restaurant-pos-landing/thumbnail.png"
files:
  html: "/theme-files/restaurant-pos-landing/index.html"
  components: "/theme-files/restaurant-pos-landing/components.html"
  design: "/theme-files/restaurant-pos-landing/design.md"
  bundle: "/theme-files/restaurant-pos-landing/bundle.zip"
links:
  preview: "/themes/restaurant-pos-landing/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/restaurant-pos-landing"
featured: false
date: "2026-12-23"
backlogId: "T016"
inside:
  unit: sections
  scheme: light
  parts:
    - name: "Kitchen board"
      what: "Fire orders or press 86; counts change on a handheld, a QR menu and a delivery list, with swap and Undo"
    - name: "Stations and printers"
      what: "Table of stations: what each shows on, its dishes, what table 12 sends it and the fallback"
    - name: "A shift in four tickets"
      what: "Prep count, sold out, a table fired and the close, printed in PT Mono from the same figures"
    - name: "When the internet drops"
      what: "What each screen does when the line goes or the power blinks"
    - name: "Price per site"
      what: "A till stepper that totals the month: USD 59 with two tills, USD 15 for each extra"
    - name: "Book a demo"
      what: "Five fields with inline errors and a confirmation panel"
  notIncluded: "No backend, sign-in or delivery link: the demo form sends nothing, a reload resets the evening, Sign in and footer links are placeholders. No photographs or dark mode."
---

For software that keeps a count several screens depend on, where a buyer should press one button and watch every screen change.

## Files

- `index.html`: the whole page, with the data, the four screens and every state in one file. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone, with their states side by side.
- `design.md`: the tokens, layout, data rules and reasoning, documented on top of `index.html`.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
