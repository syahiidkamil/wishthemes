---
title: "Shunt: Issue Tracker App"
category: "dashboard"
tags:
  - issue tracker
  - project management
  - kanban
  - cycles
  - burn-up
  - workload
  - app
  - light
frameworks:
  - HTML
description: "An issue tracker in use by a small product team, on day 8 of a 10 day cycle. A list grouped by status with one issue open, a board you can drag, a timeline, a workload view and a burn-up, all computed from one set of issues."
thumbnail: "/theme-files/issue-tracker-app/thumbnail.png"
files:
  html: "/theme-files/issue-tracker-app/index.html"
  components: "/theme-files/issue-tracker-app/components.html"
  design: "/theme-files/issue-tracker-app/design.md"
  bundle: "/theme-files/issue-tracker-app/bundle.zip"
links:
  preview: "/themes/issue-tracker-app/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/issue-tracker-app"
featured: false
date: "2026-12-05"
backlogId: "T139"
inside:
  unit: views
  scheme: light
  parts:
    - name: "List"
      what: "Issues grouped by status with counts and points, one open beside it; New issue grows the scope until you undo it."
    - name: "Board"
      what: "Todo, In progress, In review and Done as columns; drag a card or press S to move it, and every count follows."
    - name: "Timeline"
      what: "Four projects on a week grid with Cycle 24 and today marked, each bar filled by its done points."
    - name: "Workload"
      what: "Open points per person split by status against a capacity line, with who is over and the unassigned work."
    - name: "Burn-up"
      what: "Completed and scope points for each day of the cycle so far, in the strip above every view."
    - name: "Backlog"
      what: "Issues outside the cycle; Add to Cycle 24 makes one Todo and grows the scope from today."
    - name: "Sub-issues"
      what: "A parent's children with their status; its estimate is their sum and its status follows them."
    - name: "Activity"
      what: "Created, added, reassigned, commented and every move this session, at the page's fixed time; post a comment below."
  notIncluded: "Sign-in, a backend, notifications, real source control or chat links, and search across issue text. The cycle is a fixed Wednesday morning in the page script, and every move resets on reload."
---

For issue trackers and project tools where a team works in short cycles and the counts, the burn-up and each person's load have to agree with the issues.

## Files

- `index.html`: the whole app, with the list, board, timeline, workload and backlog views and the issue detail, all in one file. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone, with every state side by side.
- `design.md`: the tokens, layout, and reasoning, documented on top of `index.html`.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
