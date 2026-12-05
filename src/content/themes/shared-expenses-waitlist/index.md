---
title: "Huispot: Waiting List Page"
category: "landing"
tags:
  - waitlist
  - coming-soon
  - launch-teaser
  - landing
  - shared-expenses
  - netherlands
  - form
  - light
frameworks:
  - HTML
description: "A yellow waiting list page for an invented app that splits a student house's costs in the Netherlands. The sign-up works in every state, a date counts down to opening day and the page turns into the launch page by itself, city by city, with a worked house month below."
thumbnail: "/theme-files/shared-expenses-waitlist/thumbnail.png"
files:
  html: "/theme-files/shared-expenses-waitlist/index.html"
  components: "/theme-files/shared-expenses-waitlist/components.html"
  design: "/theme-files/shared-expenses-waitlist/design.md"
  bundle: "/theme-files/shared-expenses-waitlist/bundle.zip"
links:
  preview: "/themes/shared-expenses-waitlist/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/shared-expenses-waitlist"
featured: false
date: "2026-12-05"
backlogId: "T017"
inside:
  unit: sections
  scheme: light
  parts:
    - name: "Huispot"
      what: "Yellow poster: headline, email and city form with every state, and a date strip that becomes the launch day itself"
    - name: "One house, one month"
      what: "Expenses that open to each share, balances with bars, and the fewest payments, all worked out from one model"
    - name: "How it works"
      what: "Three facts as plain rows with no icons"
    - name: "Where and when"
      what: "Cities by month; the months follow the date shown, and a city whose month is over reads Open"
    - name: "Questions"
      what: "Six questions that open and close by click or keyboard"
    - name: "Privacy note"
      what: "Five plain lines on what is kept, why, how long, who sees it and how to delete it"
  notIncluded: "No backend: the list is kept in the browser's local storage. The invite link, privacy text and answers on cost are placeholders. No app, sign-in or real payment."
---

For an app that is not out yet: a waiting list with a real sign-up, a date that counts down to opening day and turns into the launch page by itself. Shown for a shared-expenses app.

## Files

- `index.html`: the whole page, with the sign-up in every state, the date strip and the worked house month in one file. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone, with every state side by side.
- `design.md`: the tokens, layout, and reasoning, documented on top of `index.html`.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
