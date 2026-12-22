---
title: "Shakedown: Test Management App"
category: "dashboard"
tags:
  - test management
  - qa
  - test runs
  - release
  - ev charging
  - norway
  - app
  - light
frameworks:
  - HTML
description: "A test management tool in use during a release regression at an EV charging operator. 212 cases with expected results, the open ones written as steps, a result bar that filters, a section tree, results recorded step by step with defect links, and a milestone summed from its runs."
thumbnail: "/theme-files/test-management-app/thumbnail.png"
files:
  html: "/theme-files/test-management-app/index.html"
  components: "/theme-files/test-management-app/components.html"
  design: "/theme-files/test-management-app/design.md"
  bundle: "/theme-files/test-management-app/bundle.zip"
links:
  preview: "/themes/test-management-app/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/test-management-app"
featured: false
date: "2026-12-23"
backlogId: "T166"
inside:
  unit: views
  scheme: light
  parts:
    - name: "Runs"
      what: "A section tree, 212 tests and a result bar that filters them; the open case shows its steps and history."
    - name: "Add result"
      what: "Mark each step; a failed step asks what happened and for a defect, and every count moves on save."
    - name: "Overview"
      what: "What is left before code freeze, the open runs, defects with their tests, and the latest results."
    - name: "Milestones"
      what: "Six runs summed into one bar, with four release criteria computed from the results."
    - name: "Cases"
      what: "The case library by section with type, priority and step count; any case opens in the run."
    - name: "Reports"
      what: "Results per half day, passed of total by area, and where each tester's tests stand."
  notIncluded: "No server, sign-in or issue tracker. No creating or editing cases and runs. Only run R-118 opens test by test, results are lost on reload, and 130 cases show one expected result, not steps."
---

For QA and release tools where a team records manual results step by step, and the totals on every screen have to agree with the tests.

## Files

- `index.html`: the whole app, with the run, overview, milestones, cases and reports views and the case data, all in one file. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone, with their states side by side.
- `design.md`: the tokens, layout, and reasoning, documented on top of `index.html`.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
