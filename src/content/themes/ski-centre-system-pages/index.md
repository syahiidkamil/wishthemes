---
title: "Smrečje: Ski Centre System Pages"
category: "landing"
tags:
  - "404"
  - error-pages
  - maintenance
  - thank-you
  - offline
  - ski
  - slovenia
  - light
  - photography
frameworks:
  - HTML
description: "The five pages nobody designs, for an invented Slovenian ski centre: page not found, payment problem, sales closed overnight, thank you and offline. Each keeps the day's lift report, says what happened to your money or pass, and the offline page holds a saved pass with a retry that says what it found."
thumbnail: "/theme-files/ski-centre-system-pages/thumbnail.png"
files:
  html: "/theme-files/ski-centre-system-pages/index.html"
  components: "/theme-files/ski-centre-system-pages/components.html"
  design: "/theme-files/ski-centre-system-pages/design.md"
  bundle: "/theme-files/ski-centre-system-pages/bundle.zip"
links:
  preview: "/themes/ski-centre-system-pages/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/ski-centre-system-pages"
featured: false
date: "2026-12-23"
backlogId: "T104"
inside:
  unit: screens
  scheme: light
  parts:
    - name: "Page not found"
      what: "Names the old piste map, then three rows with today's lifts, pass prices and next bus that open in place"
    - name: "Payment problem"
      what: "Says no money moved, gives a copyable reference and shows the step where the payment stopped"
    - name: "Sales closed"
      what: "Computed reopening time and wait, what still works, and an email field with error and sent states"
    - name: "Thank you"
      what: "The pass code in large type, three steps at the gate, print, and a message for a friend without the code"
    - name: "Offline"
      what: "The saved pass and lift status with its fetch time; Try again checks the connection and says what it found"
  notIncluded: "No server, service worker, payment or email: saved pages, retry and sign-up are front end only. The preview bar stands in for the real addresses."
---

For a ski centre, ferry, venue or any shop that sells a timed pass and needs its error, pause, success and offline pages to stay useful rather than cute.

## Files

- `index.html`: all five states in one file, chosen from the preview bar or the address. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone, with every state side by side.
- `design.md`: the tokens, layout, and reasoning, documented on top of `index.html`.
- `PHOTOS.md`: the source page and licence of each photograph, and how it was cropped.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
