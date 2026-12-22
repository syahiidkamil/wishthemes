---
title: "Velonda: Bike Share Help Centre"
category: "landing"
tags:
  - help-center
  - knowledge-base
  - search
  - support
  - contact-form
  - mobility
  - spain
  - light
frameworks:
  - HTML
description: "The help centre of an invented Valencia bike share. A large search over a plain two-column index ordered by the life of a ride, 34 articles each at its own address, the rider's open ride worked out in euros, and a contact form that already knows the topic, station and bike."
thumbnail: "/theme-files/bike-share-help-center/thumbnail.png"
files:
  html: "/theme-files/bike-share-help-center/index.html"
  components: "/theme-files/bike-share-help-center/components.html"
  design: "/theme-files/bike-share-help-center/design.md"
  bundle: "/theme-files/bike-share-help-center/bundle.zip"
links:
  preview: "/themes/bike-share-help-center/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/bike-share-help-center"
featured: false
date: "2026-12-23"
backlogId: "T086"
inside:
  unit: sections
  scheme: light
  parts:
    - name: "Help with your ride"
      what: "Search with up to six suggestions; arrow keys move, Enter opens, and the / key focuses the field"
    - name: "Asked most this week"
      what: "The five articles opened most this week, listed beside the search on wide screens"
    - name: "All help topics"
      what: "Seven topics with counts and every article title; four are stops on one ride line"
    - name: "Your open ride"
      what: "Bike, start time, minutes and charge, with the time the price goes up next, inside the article"
    - name: "Did this solve it?"
      what: "Yes thanks the reader; No opens the form under the article"
    - name: "Tell us what happened"
      what: "Topic, station and bike arrive filled; states when a reply can be expected and checks the message"
  notIncluded: "No back end: the ride, stations and waiting time are demo data with a fixed clock, messages are not sent, and the Terms, Privacy and Accessibility links are placeholders."
---

For a transport, utility or rental service whose customers arrive with one urgent problem and need the answer, the price and a way to reach a person on one calm page.

## Files

- `index.html`: the whole help centre, with search, topic index, articles, price tables and the contact form in one file. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone, with every state side by side.
- `design.md`: the tokens, layout, and reasoning, documented on top of `index.html`.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
