---
title: "Cumeada: Incident Review Deck"
category: "slides"
tags:
  - slides
  - incident-review
  - postmortem
  - timeline
  - engineering
  - presentation
  - presenter-view
  - print-to-pdf
frameworks:
  - HTML
description: "A thirteen-slide blameless review of a streaming outage during a live match at an invented Portuguese broadcaster: a timeline with computed minutes, impact in numbers, root cause, contributing factors, actions with owners and dates, follow-up checks and graphs. Status colours only. Presenter view in a second window, overview, and PDF with or without notes."
thumbnail: "/theme-files/incident-review-deck/thumbnail.png"
files:
  html: "/theme-files/incident-review-deck/index.html"
  components: "/theme-files/incident-review-deck/components.html"
  design: "/theme-files/incident-review-deck/design.md"
  bundle: "/theme-files/incident-review-deck/bundle.zip"
links:
  preview: "/themes/incident-review-deck/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/incident-review-deck"
featured: false
date: "2026-12-23"
backlogId: "T177"
inside:
  unit: slides
  scheme: light
  parts:
    - name: "Summary"
      what: "The outage in one sentence, then what viewers got, what changed and what ended it"
    - name: "Impact"
      what: "Minutes, failed requests, share, viewers and messages, each with how it was worked out"
    - name: "Timeline"
      what: "Seventeen events with a state word and minutes since the first failure"
    - name: "Detection"
      what: "The first minutes charted, with when a viewer, the alert and a 2 minute rule would tell you"
    - name: "Root cause"
      what: "The request path before and after the change, and load against audience with the limit"
    - name: "Contributing factors"
      what: "Five numbered conditions with evidence, one marked as added after the first draft"
    - name: "What went well"
      what: "Four things that limited the damage, each with its time or duration"
    - name: "What went badly"
      what: "Four delays as bars on the failing minutes, so their overlap shows"
    - name: "Where we got lucky"
      what: "Three things that worked by chance, and what would have happened otherwise"
    - name: "Actions"
      what: "Seven actions with type, one owner, a weekday date and a state"
    - name: "Follow-up checks"
      what: "Four dated checks with a pass line and who reads it, then the next meeting"
    - name: "Appendix"
      what: "Viewers, requests a second and failed share on one time axis, one value a minute"
  notIncluded: "A slide editor or PowerPoint export: you edit the HTML. The incident, the logs and every figure are invented, and the text around the figures is written by hand."
---

For engineering teams presenting a blameless outage review, who want the timeline, root cause and actions with owners in one HTML file.

## Files

- `index.html`: the whole review, thirteen 1280 x 720 slides scaled to the screen. Arrow keys, Space and Page keys move, a number then Enter jumps, `O` shows every slide, `S` opens the presenter window, `F` goes full screen, `B` or `.` blacks the screen and `?` lists the keys. Each slide has its own address, such as `#root-cause`, and printing gives one slide per page, with or without notes.
- `components.html`: the slide layouts, the night strip, the status words and the deck controls on one sheet.
- `design.md`: the business, the tokens, the choices and their runners-up, and how the figures are computed.
- `index.md`: this file, the theme's metadata.

Cumeada, the people named and the incident are invented, and so are all the figures.
