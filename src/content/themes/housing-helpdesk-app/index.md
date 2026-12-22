---
title: "Trapphus: Repairs Desk for Housing Co-ops"
category: "dashboard"
tags:
  - helpdesk
  - ticketing
  - repairs
  - property-management
  - sla
  - light
  - sweden
frameworks:
  - HTML
description: "A repairs desk for a Malmö office looking after 31 housing co-ops. One queue table ordered by time left, a ticket view with saved replies that fill themselves, and a stairwell map of the flat."
thumbnail: "/theme-files/housing-helpdesk-app/thumbnail.png"
files:
  html: "/theme-files/housing-helpdesk-app/index.html"
  components: "/theme-files/housing-helpdesk-app/components.html"
  design: "/theme-files/housing-helpdesk-app/design.md"
  bundle: "/theme-files/housing-helpdesk-app/bundle.zip"
links:
  preview: "/themes/housing-helpdesk-app/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/housing-helpdesk-app"
featured: false
date: "2026-12-23"
backlogId: "T140"
inside:
  unit: views
  scheme: light
  parts:
    - name: "All open"
      what: "Full-width queue ordered by time left, with first reply and repair clocks in their own columns"
    - name: "Unassigned"
      what: "Reports nobody has taken; opening one and replying assigns it to you"
    - name: "Waiting on resident"
      what: "Reports waiting for an answer, a photo or a time to get in, with the repair clock still running"
    - name: "Closed"
      what: "Repairs of the last 30 days with time taken, score, cost and who paid"
    - name: "Reply to resident"
      what: "Saved answers whose fields fill from the ticket; pick a technician and a time window, then send"
    - name: "Stairwell"
      what: "Floors and positions around the stair, open reports marked, with a hint when two share a riser"
    - name: "Satisfaction"
      what: "Average score as sum over count, the 1 to 5 spread, on-time rates and cost per technician"
  notIncluded: "No backend, sign-in or e-mail: replies, bookings and new reports live in memory and reset on reload. The date is frozen at 14 December 2026, 08:05."
---

For a property manager or co-op board that wants a repairs desk where the clocks are visible, the flat's neighbours are one glance away and the reply writes most of itself.

## Files

- `index.html`: the whole app in one file, with the data, the clock rules and every view. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's components, standalone, with their states side by side.
- `design.md`: the tokens, layout, and reasoning, documented on top of `index.html`.
- `index.md`: this file, the theme's metadata.
