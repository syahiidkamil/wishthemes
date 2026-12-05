---
title: "Quietcar: App Changelog"
category: "landing"
tags:
  - changelog
  - release-notes
  - app
  - mobile
  - podcast
  - light
  - sans-serif
  - filters
frameworks:
  - HTML
description: "The release notes page of an invented podcast app. Pick the version you are on and the page shows only what you missed, filtered by channel, platform and kind of change, with point releases folded under their release and a pulled build marked plainly."
thumbnail: "/theme-files/app-changelog/thumbnail.png"
files:
  html: "/theme-files/app-changelog/index.html"
  components: "/theme-files/app-changelog/components.html"
  design: "/theme-files/app-changelog/design.md"
  bundle: "/theme-files/app-changelog/bundle.zip"
links:
  preview: "/themes/app-changelog/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/app-changelog"
featured: false
date: "2026-12-05"
backlogId: "T018"
inside:
  unit: sections
  scheme: light
  parts:
    - name: "Changelog"
      what: "Page head: title, one line, an RSS link and an Email me releases panel"
    - name: "Email me releases"
      what: "Opens a field that refuses an empty or malformed address, then confirms; nothing is sent"
    - name: "Channel"
      what: "Release and Beta switch; Beta adds the unreleased build 7.62 and a dropped version resets with a notice"
    - name: "Versions"
      what: "Rail of versions by year; follows scroll and filters, marks the one in view and your own as You are on"
    - name: "I'm on version"
      what: "Select your version: the summary counts releases and changes since it, and the list stops above it"
    - name: "Platform"
      what: "iPhone, Android and Web chips; releases, chips and every count follow the platforms you press"
    - name: "Show"
      what: "New, Improved and Fixed chips; combine with version and platform, or reach a no match state"
    - name: "Releases"
      what: "Releases newest first: counts, tags, a pulled note, copy link; point releases fold into rows that open"
  notIncluded: "No real feed, sending, account or app link: RSS and navigation are placeholders, Email me releases sends nothing, and the release list is drawn by a script from sample data."
---

For a mobile app's release notes: a page where people find what changed since the version they have, with channels, platform filters, point releases and a pulled build.

## Files

- `index.html`: the whole page, with the version picker, the filters and the release list in one file. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone, with every state side by side.
- `design.md`: the tokens, layout, and reasoning, documented on top of `index.html`.
- `PHOTOS.md`: states that the theme uses no photographs.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
