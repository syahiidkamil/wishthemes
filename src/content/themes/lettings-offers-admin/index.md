---
title: "Sikka Lettings: Units and Offers Desk"
category: "dashboard"
tags:
  - lettings
  - property
  - offers
  - crm
  - uae
  - light
frameworks:
  - HTML
description: "The units desk of an invented Dubai lettings agency. Compare two offers cheque by cheque against the owner's floor, accept one, and take it through the tenancy contract, registration and keys."
thumbnail: "/theme-files/lettings-offers-admin/thumbnail.png"
files:
  html: "/theme-files/lettings-offers-admin/index.html"
  components: "/theme-files/lettings-offers-admin/components.html"
  design: "/theme-files/lettings-offers-admin/design.md"
  bundle: "/theme-files/lettings-offers-admin/bundle.zip"
links:
  preview: "/themes/lettings-offers-admin/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/lettings-offers-admin"
featured: false
date: "2026-12-23"
backlogId: "T152"
inside:
  unit: sections
  scheme: light
  parts:
    - name: "Units"
      what: "Table of 14 units with asking rent, status, viewings and best offer, filtered by status chain or search"
    - name: "Compare offers"
      what: "Two offers side by side: floor margin, cheque dates, money in hand chart, move-in costs, accept"
    - name: "Viewings this week"
      what: "Eleven viewings grouped by day, with agent and state; a taken unit's viewing turns to call off"
    - name: "Enquiries by stage"
      what: "34 enquiries counted by stage and source, and what each contract still needs before the keys"
    - name: "Contract and keys"
      what: "Tenancy contract fields that fill on accept, cheques received, registration and key handover"
  notIncluded: "No backend or sign-in: nothing is saved or sent, registration is only recorded on the page, and no advertising permit number is shown."
---

For a lettings or property agency admin where offers are weighed by payment schedule as much as price, and a letting moves through contract, registration and keys on one desk.

## Files

- `index.html`: the whole desk, with the units table, the offer comparison, viewings, enquiries and the contract in one file. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone, with their states side by side.
- `design.md`: the tokens, layout, data rules and reasoning, documented on top of `index.html`.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
