---
title: "Redrive: Webhook Delivery Landing"
category: "landing"
tags:
  - developer tools
  - api
  - webhooks
  - landing page
  - console
  - pricing
  - dark
  - monospace
frameworks:
  - HTML
description: "The landing page of a webhook delivery service, with a working console under the headline: send a test event, make the endpoint fail or time out, and watch each retry land on the published schedule. Then signatures with a verify function, event types, a customer portal, limits and a worked bill."
thumbnail: "/theme-files/webhook-api-landing/thumbnail.png"
files:
  html: "/theme-files/webhook-api-landing/index.html"
  components: "/theme-files/webhook-api-landing/components.html"
  design: "/theme-files/webhook-api-landing/design.md"
  bundle: "/theme-files/webhook-api-landing/bundle.zip"
links:
  preview: "/themes/webhook-api-landing/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/webhook-api-landing"
featured: false
date: "2026-12-05"
backlogId: "T002"
inside:
  unit: sections
  scheme: dark
  parts:
    - name: "Redrive"
      what: "Header with four links, Sign in and Start free; the phone menu opens, and Escape closes it and returns focus"
    - name: "Delivery log"
      what: "Console: send a test event, flip the endpoint between 200 OK, 500 error and Times out, watch each retry land"
    - name: "Retry schedule"
      what: "Table of 9 attempts over 61 h 20 min, and an outage example: sent at 06:10, delivered at 19:30 or by replay at 12:03"
    - name: "Signatures"
      what: "The raw signed request of an attempt, the formula behind its signature, and a verify function with a copy button"
    - name: "Event types"
      what: "8 event types in 4 groups; arrow keys move through the list and the fields and a sample body follow"
    - name: "The portal"
      what: "A customer's endpoints and messages: Replay one or all failed, Add endpoint refuses http://, Enable after a disable"
    - name: "Linden Billing"
      what: "One customer quote, from a backend engineer, about customers replaying failed messages themselves"
    - name: "Quickstart"
      what: "Three steps (install, add an endpoint, send an event) with Shell and Node.js code, each with a copy button"
    - name: "Limits"
      what: "Seven plain statements on delivery, order, timeout, redirects, a 410 answer, transport and size"
    - name: "Pricing"
      what: "€0.10 per 1,000 messages after 10,000 free, with a worked bill: 1,200,000 events to 2 endpoints cost €239.00 a month"
    - name: "Documentation"
      what: "Eight links, from Quickstart and API reference to Replaying messages, Endpoint portal and Changelog"
  notIncluded: "No sign-in, dashboard, real API or backend. The console, tables and portal run on in-page sample data and send nothing to any endpoint; the documentation, footer and Sign in links go nowhere."
---

For an API product that engineers judge by running it, where the first screen has to work and the page has to answer reliability and security questions with numbers.

## Files

- `index.html`: the whole landing page, with the working console, the retry table, signatures, event types, the customer portal, quickstart, limits and pricing. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone, with every state side by side.
- `design.md`: the tokens, layout, and reasoning, documented on top of `index.html`.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
