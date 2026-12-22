---
title: "Davit Maritime Training: academy admin with a cohort gradebook"
category: "admin"
tags:
  - admin
  - lms
  - gradebook
  - training
  - maritime
  - certificates
  - light
frameworks:
  - HTML
description: "The admin of an invented seafarer training centre in Batangas, open on the day a Basic Training cohort closes. Trainees down, STCW modules across, and a last column that prints each certificate number, renumbering when a result changes."
thumbnail: "/theme-files/maritime-training-admin/thumbnail.png"
files:
  html: "/theme-files/maritime-training-admin/index.html"
  components: "/theme-files/maritime-training-admin/components.html"
  design: "/theme-files/maritime-training-admin/design.md"
  bundle: "/theme-files/maritime-training-admin/bundle.zip"
links:
  preview: "/themes/maritime-training-admin/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/maritime-training-admin"
featured: false
date: "2026-12-23"
backlogId: "T144"
inside:
  unit: views
  scheme: light
  parts:
    - name: "Cohorts"
      what: "24 trainees by four modules; set a result in a cell and eligibility, counts and certificate numbers recompute"
    - name: "Trainee record"
      what: "A drawer with attendance by day, each practical shown or not, the fee, and the certificate or why it is held"
    - name: "Certificates"
      what: "Monday's print run with numbers, delivery and a sheet preview, then every held trainee with the next step"
    - name: "Learners"
      what: "Refreshers due: certificates from early 2022 that expire soon, days left and who is booked again"
    - name: "Courses"
      what: "Seven courses with days, fee, next start and places taken, and the four modules with their practicals"
  notIncluded: "No sign-in, server or printing: results, payments and the print queue live in memory and reset on reload. Reminders are not sent. People, agencies and fees are invented."
---

For training centres that close a class against a checklist: who is eligible, who is held and why, and which certificate numbers go to print.

## Files

- `index.html`: the whole admin, with the data model, the four views, the trainee drawer and the result picker in one file. It is the ground truth for this theme.
- `components.html`: the same design's components standalone, with every state side by side.
- `design.md`: the tokens, layout and reasoning, documented on top of `index.html`.
- `index.md`: this file, the theme's metadata.
