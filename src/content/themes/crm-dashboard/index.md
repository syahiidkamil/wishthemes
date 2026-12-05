---
title: "Ferrule CRM: CRM Dashboard"
category: "dashboard"
tags:
  - crm
  - dashboard
  - sales-pipeline
  - kanban
  - data-table
  - saas
  - dark-mode
  - b2b
frameworks:
  - HTML
description: "A sales CRM for a small account team, on white with one cobalt accent. A pipeline board you can drag or move by keyboard, a contacts table, a deal drawer and a task list all read from one set of deals, so every stage total, forecast and count agrees."
thumbnail: "/theme-files/crm-dashboard/thumbnail.png"
files:
  html: "/theme-files/crm-dashboard/index.html"
  components: "/theme-files/crm-dashboard/components.html"
  design: "/theme-files/crm-dashboard/design.md"
  bundle: "/theme-files/crm-dashboard/bundle.zip"
links:
  preview: "/themes/crm-dashboard/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/crm-dashboard"
featured: true
date: "2026-12-03"
backlogId: "T132"
inside:
  unit: views
  scheme: both
  parts:
    - name: "Deals"
      what: "Board in five stages under a four-figure summary. Move a card by drag, keyboard or menu, with undo; click it to open."
    - name: "Contacts"
      what: "Table with segment tabs, a filter, sortable columns, row selection and a bulk bar. Becomes stacked cards on a phone."
    - name: "Companies"
      what: "Accounts ranked by open pipeline. A name opens the company drawer with its deals, people and activity."
    - name: "Tasks"
      what: "Tasks by due date, yours or everyone's. Add one with a date; ticking one updates its deal card."
    - name: "Settings"
      what: "Win probability per stage, which reweights the forecast as you edit it, and the team of six with their pipeline."
  notIncluded: "Sign-in, a backend and email or calendar sync. Records are seeded in the page script, and every change, including logged calls and notes, resets on reload."
---

For a CRM, sales or account management product where a board, a table and a forecast have to describe the same deals.

## Files

- `index.html`: the full dashboard with its four views and the ground truth for this theme. Your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone.
- `design.md`: the tokens, layout, and reasoning, documented on top of `index.html`.
- `photo-*.webp` and `PHOTOS.md`: eleven small avatar photographs, with the credit and licence for each. All are CC0. They are not covered by the MIT licence.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
