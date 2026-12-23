---
title: "Ensigo: a coding bootcamp site that counts everyone who started"
category: "landing"
tags:
  - coding-bootcamp
  - education
  - outcomes
  - data-table
  - local-business
  - uganda
  - light
frameworks:
  - HTML
description: "The site of an invented 24-week software course in Kampala, fees in UGX. The first screen is a table of all 32 people who started the last measured cohort, one dot each, with both denominators; a cohort switch recomputes it. Then method, pay, weeks, dates, instalments, a first task that runs three checks, and an application form."
thumbnail: "/theme-files/coding-bootcamp-site/thumbnail.png"
files:
  html: "/theme-files/coding-bootcamp-site/index.html"
  components: "/theme-files/coding-bootcamp-site/components.html"
  design: "/theme-files/coding-bootcamp-site/design.md"
  bundle: "/theme-files/coding-bootcamp-site/bundle.zip"
links:
  preview: "/themes/coding-bootcamp-site/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/coding-bootcamp-site"
featured: false
date: "2026-12-23"
backlogId: "T061"
inside:
  unit: sections
  scheme: light
  parts:
    - name: "Outcomes"
      what: "Switch between four cohorts; rows recompute with counts, both shares and one dot per person in a fixed column"
    - name: "How we counted"
      what: "Definitions beside their marks, and a disclosure that lists every record behind the figures"
    - name: "Pay and time to hire"
      what: "Median pay and median days to start, with each person drawn as a dot on the axis"
    - name: "The 24 weeks"
      what: "Six blocks, how many stopped during each, and where the running cohort is this week"
    - name: "Cohort dates"
      what: "Five cohorts with dates, counting day and status computed from a fixed demo date"
    - name: "Fees"
      what: "Six instalments with due dates and a running total, the rule for leaving, and the fee against median pay"
    - name: "First task"
      what: "Write a small function and run three checks in the page; endless loops and syntax errors are reported"
    - name: "How to apply"
      what: "Three dated steps and a form that validates and says nothing was sent"
  notIncluded: "No backend: the application form sends and stores nothing. The cohort data, dates and demo day are fixed in the page script."
---

For a small training school or programme that wants to publish what happened to every student, not a highlight: bootcamps, trade courses, apprenticeships.

## Files

- `index.html`: the whole page, with the cohort data, the outcome table and every state in one file.
- `components.html`: the reusable parts with their states.
- `design.md`: tokens, layout, the counting rules and the reasons.
- `index.md`: this file, the theme's metadata.
