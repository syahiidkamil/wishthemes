---
title: "Íocta: Quote to Invoice Editor"
category: "dashboard"
tags:
  - invoicing
  - quotes
  - sole-trader
  - vat
  - editor
  - ireland
  - light
frameworks:
  - HTML
description: "The quote to invoice editor of an invented app, shown with a Galway piano tuner: jobs by stage, one form, and an A4 sheet that changes as you type. The VAT rate follows from the lines by Ireland's two-thirds rule, issued invoices lock, and reminders fall due at 7, 14 and 28 days."
thumbnail: "/theme-files/quote-to-invoice-editor/thumbnail.png"
files:
  html: "/theme-files/quote-to-invoice-editor/index.html"
  components: "/theme-files/quote-to-invoice-editor/components.html"
  design: "/theme-files/quote-to-invoice-editor/design.md"
  bundle: "/theme-files/quote-to-invoice-editor/bundle.zip"
links:
  preview: "/themes/quote-to-invoice-editor/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/quote-to-invoice-editor"
featured: false
date: "2026-12-23"
backlogId: "T138"
inside:
  unit: views
  scheme: light
  parts:
    - name: "Jobs"
      what: "Quoted, accepted, invoiced and paid work with a sum per stage; pick a job to load it, or filter by name"
    - name: "Line items"
      what: "Type labour and parts or add one from the price list; the cost to you is never printed"
    - name: "Two-thirds rule"
      what: "Add a hammer set and watch the parts cross two thirds: VAT moves from 13.5% to 23% with the reason"
    - name: "Paper preview"
      what: "An A4 sheet that follows every keystroke; compare the quote as sent with the invoice, then print"
    - name: "Repeats"
      what: "A school's three pianos each term, with the pitch found, the visit dates and the amount"
    - name: "Reminders"
      what: "Messages at 7, 14 and 28 days late, editable and previewed, and the queue of unpaid invoices"
  notIncluded: "No backend, sign-in, email or bank feed: sending, payments and reminders only change the page, and nothing is saved. Tax wording is a demo, not advice."
---

For a sole trader or small trade app where a quote turns into an invoice, the tax rate depends on what goes into the job, and the customer's sheet must be right before it is sent.

## Files

- `index.html`: the whole app in one file. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone, with every state side by side.
- `design.md`: the tokens, layout, and reasoning, documented on top of `index.html`.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
