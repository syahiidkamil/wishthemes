---
title: "Falsework: AI Agent Workflow Landing"
category: "saas"
tags:
  - ai-agent
  - workflow
  - construction
  - landing
  - approval
  - saas
  - b2b
  - light
frameworks:
  - HTML
description: "A landing page for an invented AI agent that checks construction submittals and drafts RFIs for general contractors. One working approval card shows each step the agent took and stops at Needs approval, a workflow builder refuses a send placed above the stop, and the pricing calculator works per active project."
thumbnail: "/theme-files/ai-agent-workflow-landing/thumbnail.png"
files:
  html: "/theme-files/ai-agent-workflow-landing/index.html"
  components: "/theme-files/ai-agent-workflow-landing/components.html"
  design: "/theme-files/ai-agent-workflow-landing/design.md"
  bundle: "/theme-files/ai-agent-workflow-landing/bundle.zip"
links:
  preview: "/themes/ai-agent-workflow-landing/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/ai-agent-workflow-landing"
featured: false
date: "2026-12-05"
backlogId: "T010"
inside:
  unit: sections
  scheme: light
  parts:
    - name: "Falsework"
      what: "Header with section links, Sign in and Book a walkthrough; phone menu opens, Escape closes it and returns focus"
    - name: "Submittal"
      what: "Hero card: open 5 steps and 4 deviation notes; approve, send back or undo each log a line; Run again replays it"
    - name: "How it works"
      what: "Five steps with their times, summed to 4 min 26 s, ending at a Needs approval stop"
    - name: "Workflow builder"
      what: "Pick one of 4 workflows and move steps by button or keyboard; a send moved above the stop is refused"
    - name: "Templates"
      what: "Six template cards, each with its trigger sentence and who it stops for"
    - name: "Customers"
      what: "Contractor story: photo, a quote and figures, with the 70% cut computed from 6.4 and 1.9 days"
    - name: "Boundaries"
      what: "Six statements of what the agent will not do, and an example of an Untested finding"
    - name: "Pricing"
      what: "Steppers and fields for projects and documents work out the monthly price; above 40 projects it clamps and says so"
    - name: "FAQ"
      what: "Five questions; each opens and closes its answer by click or keyboard"
    - name: "Walkthrough"
      what: "Form checks name, email, company and paperwork, focuses the first error, then confirms by first name"
  notIncluded: "No sign-in, product app, real agent or backend. The card, builder, calculator and form run on in-page sample data; the walkthrough request shows a confirmation only."
---

For an AI agent or automation product sold to operations teams, where the page has to show what the agent did and where it stops for a person, on real paperwork.

## Files

- `index.html`: the whole landing page, with the approval card, workflow builder, pricing calculator and walkthrough form working on in-page sample data. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone, with every state side by side.
- `design.md`: the tokens, layout, and reasoning, documented on top of `index.html`.
- `photo-*.webp` and `PHOTOS.md`: the jobsite, drawings and hands photographs, with the credit and licence for each. All are CC0. They are not covered by the MIT licence.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
