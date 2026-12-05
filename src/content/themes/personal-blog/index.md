---
title: "Slow Sand: Personal Blog"
category: "blog"
tags:
  - blog
  - personal
  - writing
  - editorial
  - serif
  - minimal
  - archive
  - light
frameworks:
  - HTML
description: "A personal blog for a controls engineer who writes about old technology that still works, with essays, notes and links in one dated stream. Every count, reading time and archive figure comes from one array of entries, and the kind and tag filters keep their counts honest as you combine them."
thumbnail: "/theme-files/personal-blog/thumbnail.png"
files:
  html: "/theme-files/personal-blog/index.html"
  components: "/theme-files/personal-blog/components.html"
  design: "/theme-files/personal-blog/design.md"
  bundle: "/theme-files/personal-blog/bundle.zip"
links:
  preview: "/themes/personal-blog/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/personal-blog"
featured: false
date: "2026-12-05"
backlogId: "T085"
inside:
  unit: views
  scheme: light
  parts:
    - name: "Stream"
      what: "18 essays, notes and links by month. Kind and tag filters with faceted counts, an empty state and the author sidebar."
    - name: "Essay"
      what: "Four essays, 757 to 1,005 words: reading time, photo, section heads, code, reply by email, older and newer essay."
    - name: "Archive"
      what: "Every entry by year and month from the same data. A note or the offline link opens its place in the stream."
  notIncluded: "No backend, comments, search or real feed. The 18 entries live in one array in the page, the feed and mail links go to invented .example addresses, and filters reset on reload."
---

For a personal or engineering blog that mixes long essays with short notes and links, and wants every count, date and reading time to come from the writing.

## Files

- `index.html`: the whole blog, with the stream, the essay reading view and the archive as routes in one file. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone, with every state side by side.
- `design.md`: the tokens, layout, and reasoning, documented on top of `index.html`.
- `photo-*.webp` and `PHOTOS.md`: the landscape, plant-room and portrait photographs, with the credit and licence for each. All are CC0. They are not covered by the MIT licence.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
