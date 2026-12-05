---
title: "Plover: Web Analytics Dashboard"
category: "dashboard"
tags:
  - analytics
  - dashboard
  - dark-mode
  - charts
  - data-visualization
  - realtime
  - saas
  - command-palette
frameworks:
  - HTML
description: "A dark-first web analytics dashboard with visitors against the previous period, sources, countries, devices, a signup funnel and a live realtime strip. Every range, chart, table and drawer works, a command palette jumps anywhere, and every figure on the page adds up."
thumbnail: "/theme-files/web-analytics-dashboard/thumbnail.png"
files:
  html: "/theme-files/web-analytics-dashboard/index.html"
  components: "/theme-files/web-analytics-dashboard/components.html"
  design: "/theme-files/web-analytics-dashboard/design.md"
  bundle: "/theme-files/web-analytics-dashboard/bundle.zip"
links:
  preview: "/themes/web-analytics-dashboard/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/web-analytics-dashboard"
featured: true
date: "2026-12-03"
backlogId: "T130"
inside:
  unit: views
  scheme: both
  parts:
    - name: "Overview"
      what: "Six KPI tabs that switch the main chart, team note pins, a realtime strip, sources, top pages, countries and devices."
    - name: "Pages"
      what: "All 24 pages with section filters, sortable columns and totals. A row opens a drawer with its daily chart and channels."
    - name: "Sources"
      what: "Seven channels with share, bounce rate, signups and conversion, adding up to all visits, then visits by campaign tag."
    - name: "Funnel"
      what: "Four signup steps with the share that continues, and conversion by channel. The help site swaps in a support funnel."
    - name: "Realtime"
      what: "Drawer: visitors in the last five minutes, a 30 minute bar chart, active pages and a pageview feed that keeps ticking."
    - name: "Team"
      what: "Drawer: five members with roles. Invite by email and the person joins the list as pending."
    - name: "Site settings"
      what: "Drawer: domain, timezone, public dashboard and exclude-my-visits switches, a tracking snippet to copy, and three goals."
  notIncluded: "Sign-in and a tracking backend: a seeded series stands in for data and the realtime feed is simulated. Invites and settings only confirm in the page and reset on reload."
---

For an analytics, monitoring or reporting product where dense numbers have to stay readable in the dark and every control has to change the data.

## Files

- `index.html`: the full dashboard with its four views and three drawers, and the ground truth for this theme. Your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone.
- `design.md`: the tokens, layout, and reasoning, documented on top of `index.html`.
- `photo-*.webp` and `PHOTOS.md`: five small avatar photographs, with the credit and licence for each. All are CC0. They are not covered by the MIT licence.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
