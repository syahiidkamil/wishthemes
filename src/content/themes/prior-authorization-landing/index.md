---
title: "Priorly: Prior Authorization Landing"
category: "saas"
tags:
  - landing
  - saas
  - healthcare
  - prior-authorization
  - role-switch
  - tables
  - light
frameworks:
  - HTML
description: "The page for an invented prior authorization service, seen through one record. Switch between front desk, clinician and compliance and the record, the answer and the order of the page change. Every deadline is printed beside the rule that sets it, worked out in the page from eight requests."
thumbnail: "/theme-files/prior-authorization-landing/thumbnail.png"
files:
  html: "/theme-files/prior-authorization-landing/index.html"
  components: "/theme-files/prior-authorization-landing/components.html"
  design: "/theme-files/prior-authorization-landing/design.md"
  bundle: "/theme-files/prior-authorization-landing/bundle.zip"
links:
  preview: "/themes/prior-authorization-landing/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/prior-authorization-landing"
featured: false
date: "2026-12-23"
backlogId: "T011"
inside:
  unit: sections
  scheme: light
  parts:
    - name: "Front desk"
      what: "Read one request's due time, its rule, a calendar day strip, the booking and what to do if nothing arrives"
    - name: "Clinician"
      what: "Read the diagnosis sent, the plan's criteria against the note, the documents and when to ask for 72 hours"
    - name: "Compliance"
      what: "Read the access log for the same record: who opened it, when, what they opened and what they did"
    - name: "Every request by clock"
      what: "Eight requests sorted by clock: one late, four waiting, one not sent, one denied, one approved"
    - name: "Whose rule sets it"
      what: "Urgent and standard clocks for three kinds of plan, with extensions and citations"
    - name: "When the answer comes"
      what: "What the plan owes on approval, denial, silence or a gap, and what the office does next"
    - name: "What HIPAA asks of us"
      what: "Tables of business associate terms, retention periods and encryption, each with its rule"
  notIncluded: "No backend, sign-in, submissions or payer connection. The clock is fixed at 16 December 2026, the walk-through books nothing, and the rules cited need checking before real use."
---

For health or other rule-bound software where one record means different things to different staff, and the page has to show deadlines and compliance facts plainly instead of claims.

## Files

- `index.html`: the whole page, with the role switch, the three views and the eight requests in one file. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone, with their states side by side.
- `design.md`: the tokens, layout and reasoning, with the source of every rule the page states.
- `index.md`: this file, the theme's metadata (title, category, tags and the bundle paths above).
