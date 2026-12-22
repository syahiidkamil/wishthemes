---
title: "Changeover: Driving School Lesson Calendar"
category: "dashboard"
tags:
  - calendar
  - scheduling
  - booking
  - resource-view
  - driving-school
  - drag-and-drop
  - czechia
  - light
frameworks:
  - HTML
description: "The office calendar of an invented driving school in Brno on the morning an instructor calls in sick: one column per instructor, a column of drives that need a home, drag or move with the reason for every refusal, week, month and bookings views."
thumbnail: "/theme-files/driving-school-calendar/thumbnail.png"
files:
  html: "/theme-files/driving-school-calendar/index.html"
  components: "/theme-files/driving-school-calendar/components.html"
  design: "/theme-files/driving-school-calendar/design.md"
  bundle: "/theme-files/driving-school-calendar/bundle.zip"
links:
  preview: "/themes/driving-school-calendar/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/driving-school-calendar"
featured: false
date: "2026-12-23"
backlogId: "T141"
inside:
  unit: views
  scheme: light
  parts:
    - name: "Day"
      what: "One column per instructor, 07:00 to 19:00, each booking with its 15 minute changeover; drag to move"
    - name: "Needs a home"
      what: "The sick instructor's drives, dashed until placed, with units to place against units free today"
    - name: "Lesson details"
      what: "Drawer with course units toward 28, fees, past drives, a message to copy, move and cancel"
    - name: "Move drive"
      what: "Day, time, car and instructor with a verdict per instructor, free places, and why it cannot go"
    - name: "New booking"
      what: "Book a course or extra drive from an empty slot or the button, checked against every rule"
    - name: "Week"
      what: "Instructor by day matrix of units against the limit of 8, with every booking listed"
    - name: "Month"
      what: "Bookings and car split per day, holidays closed, computed from the same data as the day"
    - name: "Bookings"
      what: "Filterable list by period, instructor, car and learner with unit and charge totals"
  notIncluded: "No sign-in, server, messaging or payments: copy message only copies text, changes live until reload, and the dates are fixed to December 2026."
---

For a driving school or any office that books people and vehicles together and must rearrange a day fast, with rules that refuse a move and say why, on desktop and phone.

## Files

- `index.html`: the whole calendar in one file, with the data model, rules, four views and drawers.
- `components.html`: the same design's components standalone, with their states side by side.
- `design.md`: tokens, layout, rules and reasoning, documented on top of `index.html`.
- `index.md`: this file, the theme's metadata.
