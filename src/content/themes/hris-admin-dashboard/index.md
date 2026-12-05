---
title: "Teasel: HRIS Admin Dashboard"
category: "dashboard"
tags:
  - hris
  - admin-dashboard
  - sidebar
  - hr
  - payroll
  - data-table
  - dark-mode
  - saas
frameworks:
  - HTML
description: "An HR admin dashboard for a 64-person instrument maker, built around a full sidebar: company switcher, grouped navigation, a nested payroll menu, an icon rail and a phone drawer. A people directory with profile drawers, a team leave calendar and a pay run all read from the same staff list, in plum on warm white with light and dark modes."
thumbnail: "/theme-files/hris-admin-dashboard/thumbnail.png"
files:
  html: "/theme-files/hris-admin-dashboard/index.html"
  components: "/theme-files/hris-admin-dashboard/components.html"
  design: "/theme-files/hris-admin-dashboard/design.md"
  bundle: "/theme-files/hris-admin-dashboard/bundle.zip"
links:
  preview: "/themes/hris-admin-dashboard/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/hris-admin-dashboard"
featured: true
order: 7
date: "2026-12-03"
backlogId: "T133"
inside:
  unit: views
  scheme: both
  parts:
    - name: "Overview"
      what: "Headcount, away today, open roles, next payroll, a department chart over three periods, and leave to approve or decline."
    - name: "Employees"
      what: "65 people with status tabs, search, department filter and sorting. Tick rows for a bulk bar; a row opens a profile."
    - name: "Org chart"
      what: "Reporting tree in columns from the chief executive down. Click a manager or use the arrow keys to open their team."
    - name: "Time off"
      what: "Month calendar of leave with weekends and bank holidays, a department filter, request tabs and annual leave balances."
    - name: "Pay runs"
      what: "December run: gross, tax, NI, pension, net and cost, by department and change. Approve, export a CSV, open past months."
  notIncluded: "No backend or payroll engine: pay uses simplified UK rules and changes reset on reload. Attendance, Payslips, Pensions and tax, Benefits, Open roles, Candidates, Reports and Settings are placeholders."
---

For an HR, people or payroll product, or any admin app that needs a sidebar with groups, badges, a submenu and a collapsed rail done properly.

## Files

- `index.html`: the full dashboard with its views and the ground truth for this theme. Your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone.
- `design.md`: the tokens, layout, and reasoning, documented on top of `index.html`.
- `photo-*.webp` and `PHOTOS.md`: eleven small avatar photographs, with the credit and licence for each. All are CC0. They are not covered by the MIT licence.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
