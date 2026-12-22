---
title: "Raamaturing: Conference Talk Deck"
category: "slides"
tags:
  - slides
  - conference-talk
  - tech-talk
  - code-highlighting
  - presentation
  - presenter-view
  - speaker-timer
  - print-to-pdf
  - dark
frameworks:
  - HTML
description: "A fourteen-slide developer conference talk on graphite, by a search engineer at an invented Estonian library consortium. Code slides highlight lines key by key, the results slide plots every timed search before and after, and the speaker window shows notes, the next step, a timer and the planned minutes. Figures on the slides are computed from one data object."
thumbnail: "/theme-files/conference-talk-deck/thumbnail.png"
files:
  html: "/theme-files/conference-talk-deck/index.html"
  components: "/theme-files/conference-talk-deck/components.html"
  design: "/theme-files/conference-talk-deck/design.md"
  bundle: "/theme-files/conference-talk-deck/bundle.zip"
links:
  preview: "/themes/conference-talk-deck/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/conference-talk-deck"
featured: false
date: "2026-12-23"
backlogId: "T161"
inside:
  unit: slides
  scheme: dark
  parts:
    - name: "Title"
      what: "Talk, speaker, event and date beside 28 standard forms of one Estonian noun"
    - name: "The slow query"
      what: "One logged search key by key: time typed, clauses, terms read, records and milliseconds"
    - name: "Agenda"
      what: "Seven parts drawn on a thirty-minute scale, with start and end minutes"
    - name: "How search worked"
      what: "Four boxes follow the search from typed words to answer, with a count in each"
    - name: "The idea"
      what: "Two paths, once per record and on every search, meet on a base form in the index"
    - name: "The code"
      what: "Three slides of Python with up to three highlighted steps, each with a margin note"
    - name: "Method"
      what: "Table of the five kinds of search with an example of each, and how each was timed"
    - name: "Results"
      what: "300 searches plotted before and after on a log axis, with p50 and p95 marks and a table"
    - name: "What broke"
      what: "Two misread words and a rebuild that overran the night, each with its counts and fix"
    - name: "Takeaways"
      what: "Four numbered sentences, each with the figure behind it"
    - name: "Resources"
      what: "Four addresses for slides, code, benchmark and word list, on .example domains"
    - name: "Questions"
      what: "Closing question to the room, where to find the speaker, and contact addresses"
  notIncluded: "A slide editor or PowerPoint export: you edit the HTML. The timings are invented sample data, and the code on the slides is shown, not run."
---

For developers giving a talk with code and measurements, who want stepped highlights, a benchmark chart and a speaker window with a timer in one HTML file.

## Files

- `index.html`: the whole talk, fourteen 1280 x 720 slides scaled to the screen. Arrow keys, Space and Page keys move by step, a number then Enter jumps, `O` shows every slide, `S` opens the speaker window, `F` goes full screen, `B` or `.` blacks the screen and `?` lists the keys. Each slide has its own address, such as `#results`, and printing gives one slide per page, with or without notes.
- `components.html`: the slide layouts and deck controls on one sheet.
- `design.md`: the business, the tokens, the choices and their runners-up, and how the figures are computed.
- `index.md`: this file, the theme's metadata.

Raamaturing, the conference and the speaker are invented, and so are the figures.
