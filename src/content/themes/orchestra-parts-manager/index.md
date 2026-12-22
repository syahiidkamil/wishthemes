---
title: "Fourth Desk: Orchestra Parts Library"
category: "dashboard"
tags:
  - dashboard
  - horizontal
  - file-manager
  - library
  - music
  - orchestra
  - document-sharing
  - light
frameworks:
  - HTML
description: "The parts library of an invented chamber orchestra in Yerevan. Season, programme and work folders, fifteen parts by desk with versions and who opened them, and the engraved page of music with pencilled bowings. Upload a new Violin I part, see who opened the old one, and send it to that section only."
thumbnail: "/theme-files/orchestra-parts-manager/thumbnail.png"
files:
  html: "/theme-files/orchestra-parts-manager/index.html"
  components: "/theme-files/orchestra-parts-manager/components.html"
  design: "/theme-files/orchestra-parts-manager/design.md"
  bundle: "/theme-files/orchestra-parts-manager/bundle.zip"
links:
  preview: "/themes/orchestra-parts-manager/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/orchestra-parts-manager"
featured: false
date: "2026-12-23"
backlogId: "T150"
inside:
  unit: views
  scheme: light
  parts:
    - name: "Library"
      what: "Folder tree of season, programme and work with part counts, the players who have not opened theirs, and rehearsals"
    - name: "Parts"
      what: "15 parts by desk or player with version, bowings by, sent date and opened count, as a list or a grid of pages"
    - name: "Page preview"
      what: "The engraved part with pencil bowings; switch versions, zoom, and tint the bars that changed"
    - name: "New version"
      what: "Pick a section, see who opened the old part, write a note and send it to that section only"
    - name: "Share this work"
      what: "Who sees what, and a copyable link for a deputy that expires after the concert"
    - name: "Activity"
      what: "Sends, reminders and the leader's scan, newest first"
  notIncluded: "No backend, sign-in or real upload: a chosen file is not read and changes are lost on reload. Page scans exist for Symphony No. 29 only; other works show a cover sheet."
---

For a team that sends one document to several small groups and must know who has the current version: music libraries, choirs, theatre scripts, or any crew with role-specific copies.

## Files

- `index.html`: the whole app in one file: tree, parts table, grid, page preview, both dialogs and the phone layout. It is the ground truth for this theme.
- `components.html`: the same components standalone, with their states side by side.
- `design.md`: the tokens, layout and reasoning, documented on top of `index.html`.
- `PHOTOS.md`: the public-domain score page the part pages are cut from, and what was changed.
- `index.md`: this file, the theme's metadata.
