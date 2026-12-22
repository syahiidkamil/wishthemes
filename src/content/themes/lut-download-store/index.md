---
title: "Answer Print: LUT Download Store"
category: "ecommerce"
tags:
  - digital-download
  - video
  - colour-grading
  - before-after
  - ecommerce
  - korea
  - dark
  - photography
frameworks:
  - HTML
description: "A shop for nine video colour tables by an invented colourist in Busan. One large before and after frame, the nine looks graded live on it, a working checkout that writes a real .cube file, and prices in won."
thumbnail: "/theme-files/lut-download-store/thumbnail.png"
files:
  html: "/theme-files/lut-download-store/index.html"
  components: "/theme-files/lut-download-store/components.html"
  design: "/theme-files/lut-download-store/design.md"
  bundle: "/theme-files/lut-download-store/bundle.zip"
links:
  preview: "/themes/lut-download-store/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/lut-download-store"
featured: false
date: "2026-12-23"
backlogId: "T116"
inside:
  unit: sections
  scheme: dark
  parts:
    - name: "Looks"
      what: "Drag a divider over a test frame, pick one of nine looks or your own still, and read pixel values"
    - name: "Values"
      what: "Tone curve, six patches from the frames shown flat and graded, and a grey ramp from the look's table"
    - name: "Download"
      what: "File list with each look pictured, computed sizes, and the first lines of the chosen .cube file"
    - name: "Install"
      what: "Tabbed steps for three editing programs, with what to do before applying a look"
    - name: "Licence"
      what: "Editor and studio licences row by row, with prices computed from one constant"
    - name: "Questions"
      what: "Six expandable answers on log footage, strength, uploads and refunds"
  notIncluded: "No payment, account or server: checkout is a demo that builds the files in the page. Test frames are stock photos flattened to imitate a flat camera profile."
---

For a colourist or small studio selling LUTs, presets or other digital files, where the buyer wants to see the result on a picture before paying and get the file straight after.

## Files

- `index.html`: the whole shop, with the colour tables, the preview, the checkout and the file writer in one page. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `frames.js`: the same five test frames as data URLs, read only when the page is opened straight from disk.
- `components.html`: the same design's reusable components, standalone, with every state side by side.
- `design.md`: the tokens, layout, and reasoning, documented on top of `index.html`.
- `PHOTOS.md`: the photographer, source page and licence of each test frame, and how it was changed.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
