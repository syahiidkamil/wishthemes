---
title: "Đỗ Quỳnh Chi: Developer Portfolio"
category: "portfolio"
tags:
  - portfolio
  - developer
  - personal
  - vietnamese
  - search
  - white
  - minimal
  - essay
frameworks:
  - HTML
description: "A one-column personal page for an invented search engineer in Da Nang, with a small Vietnamese text search library running at the top: type a dish without marks and the matched letters are marked. Years hang in a mono gutter, and a second view opens an essay on why đ is not a d with a mark."
thumbnail: "/theme-files/developer-portfolio/thumbnail.png"
files:
  html: "/theme-files/developer-portfolio/index.html"
  components: "/theme-files/developer-portfolio/components.html"
  design: "/theme-files/developer-portfolio/design.md"
  bundle: "/theme-files/developer-portfolio/bundle.zip"
links:
  preview: "/themes/developer-portfolio/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/developer-portfolio"
featured: false
date: "2026-12-05"
backlogId: "T081"
inside:
  unit: sections
  scheme: light
  parts:
    - name: "Đỗ Quỳnh Chi"
      what: "Her name at display size with every mark, two sentences on what she builds, and five section links in the header"
    - name: "Try xoadau"
      what: "Type a dish with or without marks; matched letters are marked, beside the source that runs and a live readout"
    - name: "Open source"
      what: "Four rows with years in a gutter: the library, a letters file, a search box helper and a merged fix"
    - name: "Work"
      what: "Three jobs as year ranges, newest first; the current one runs to now"
    - name: "Talks"
      what: "Three talks with venue and year; the whole row is one link"
    - name: "Writing"
      what: "Four pieces by year; the first opens an essay page with a computed table, in the same file"
    - name: "Elsewhere"
      what: "Email, code, feed and résumé, each with a year or 'now' in the gutter"
  notIncluded: "No project cards, photographs, portrait or contact form. The lists and the essay are drawn by script from one data block, so without JavaScript only the headings show."
---

For a software engineer or library maintainer who wants a one-minute page where a visitor can try the work first, with years in a gutter and no portrait.

## Files

- `index.html`: the whole page, with the working search demo, the lists and the essay view as routes in one file. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone, with every state side by side.
- `design.md`: the tokens, layout, and reasoning, documented on top of `index.html`.
- `PHOTOS.md`: states that the theme uses no photographs.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
