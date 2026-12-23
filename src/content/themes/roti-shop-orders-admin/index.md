---
title: "Sookdeo's Roti Shop: Counter Ticket Rail"
category: "dashboard"
tags:
  - kitchen-display
  - orders
  - restaurant
  - point-of-sale
  - trinidad
  - light
frameworks:
  - HTML
description: "The counter screen of an invented roti shop in Chaguanas. Paper tickets on a rail by age, number keys that mark them ready, sold-out switches that flag the tickets to call, riders, and takings in TT dollars."
thumbnail: "/theme-files/roti-shop-orders-admin/thumbnail.png"
files:
  html: "/theme-files/roti-shop-orders-admin/index.html"
  components: "/theme-files/roti-shop-orders-admin/components.html"
  design: "/theme-files/roti-shop-orders-admin/design.md"
  bundle: "/theme-files/roti-shop-orders-admin/bundle.zip"
links:
  preview: "/themes/roti-shop-orders-admin/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/roti-shop-orders-admin"
featured: false
date: "2026-12-23"
backlogId: "T153"
inside:
  unit: sections
  scheme: light
  parts:
    - name: "On the rail"
      what: "Tickets oldest first with items, pepper, rider and payment; keys 1 to 9 mark one ready, U brings it back"
    - name: "Ready to go"
      what: "Packed orders to hand over or send with a named rider, with recall for the ones just marked"
    - name: "Sold out"
      what: "A switch per item that takes it off the phone and app menu and flags open tickets to call and swap"
    - name: "Riders"
      what: "Who is out or at the shop, each drop's due time or minutes late; mark a rider back or assign a free ticket"
    - name: "Today's takings"
      what: "Paid total split by payment and by item, both computed from the orders, plus money to collect or give back"
  notIncluded: "No backend, order entry, printing or sound. The clock is fixed at 12:07 on 11 December 2026 and a reload restores the demo orders."
---

For a takeaway counter with phone, app and walk-in orders, where the oldest plate and a pot that has just run out matter more than charts.

## Files

- `index.html`: the whole screen, with the orders, the menu and every interaction in one file. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone, with the ticket states side by side.
- `design.md`: the tokens, layout, data rules and reasoning, documented on top of `index.html`.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
