---
title: "Masten Grid Systems: Startup Pitch Deck"
category: "slides"
tags:
  - slides
  - pitch-deck
  - presentation
  - investor-deck
  - seed-round
  - 16-9
  - presenter-view
  - print-to-pdf
frameworks:
  - HTML
description: "A twelve-slide seed round deck for an invented substation monitoring startup, on warm paper with one Prussian blue accent. Keyboard and swipe navigation, an overview grid, a presenter window with notes and a timer, and printing with one 16:9 slide per PDF page, with or without notes. Every chart and table reads one data object, so ARR, market size and use of funds add up; headline percentages and the speaker notes read it too, and a built-in check catches a typed dollar headline that no longer matches."
thumbnail: "/theme-files/startup-pitch-deck/thumbnail.png"
files:
  html: "/theme-files/startup-pitch-deck/index.html"
  components: "/theme-files/startup-pitch-deck/components.html"
  design: "/theme-files/startup-pitch-deck/design.md"
  bundle: "/theme-files/startup-pitch-deck/bundle.zip"
links:
  preview: "/themes/startup-pitch-deck/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/startup-pitch-deck"
featured: false
order: 14
backlogId: "T158"
date: "2026-12-04"
inside:
  unit: slides
  scheme: light
  parts:
    - name: "Title"
      what: "Company, round and one-line pitch beside a substation photograph, with the raise, ARR and fleet size along the foot."
    - name: "Problem"
      what: "Three fleet statistics and three numbered reasons mid-tier transformers go unmonitored, beside a photograph."
    - name: "Solution"
      what: "Labelled diagram of the clamp-on sensor on a transformer, its three signals and the bridge into the utility's SCADA."
    - name: "Product"
      what: "Mockup of the fleet software: an asset table with statuses, a bushing alert with a 30-day trend, three feature notes."
    - name: "Traction"
      what: "Four KPI cards over a monthly ARR and node chart; hover or focus a bar for that month's figures."
    - name: "Market"
      what: "TAM, SAM and SOM built from unit counts times the subscription price, and three why-now reasons."
    - name: "Business Model"
      what: "Hardware and subscription pricing with margins, a typical contract and a unit economics table."
    - name: "Competition"
      what: "Comparison table against three alternatives and a two-axis positioning chart."
    - name: "Go to Market"
      what: "Three stages from channel entry to district rollout, each with its own figure."
    - name: "Team"
      what: "Four founders and leads with photographs, roles and track records, and a line of advisors."
    - name: "The Ask & Use of Funds"
      what: "Raise, pre-money and runway, the funds split four ways in a bar and a list, and an 18-month milestone timeline."
    - name: "Contact"
      what: "Dark closing slide with the round, three proof points and contacts for the CEO, the data room and the office."
  notIncluded: "A slide editor and PowerPoint or Keynote export: you edit the HTML and print to PDF. Charts and notes read DECK_DATA; headline figures are typed and the verify hook flags a stale one."
---

For a founder who needs an investor deck that opens in any browser, presents from a laptop and prints to PDF, with its charts drawn from one data object.

## Files

- `index.html`: the full deck, twelve 1280 x 720 slides scaled to the screen, and the ground truth for this theme. Arrow keys (Up and Down too), Space, a number then Enter to jump to a slide, `O` for the overview, `S` for the presenter window, `F` for full screen, `B` or `.` to black out the screen and `?` for the key list all work, and so do deep links such as `#traction` (`#5` and `#slide-5` also work). The help overlay and the presenter view offer Print with notes.
- `components.html`: the slide layouts on their own (title, section divider, big number, two column, chart, quote, team grid, comparison table, timeline, closing) and the deck controls.
- `design.md`: the tokens, the slide grid, the data model behind the figures, and the reasoning.
- `photo-*.webp` and `PHOTOS.md`: six photographs, two of substations and four team portraits, with the source of each. Five are CC0 and one is CC BY 4.0, which needs the credit given there. They are not covered by the MIT licence.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
