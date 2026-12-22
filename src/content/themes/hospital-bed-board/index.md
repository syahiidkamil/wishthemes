---
title: "Nyandungu: Hospital Bed Board"
category: "dashboard"
tags:
  - hospital
  - bed-management
  - operations
  - capacity
  - floor-map
  - healthcare
  - rwanda
  - dark
frameworks:
  - HTML
description: "The night bed board of an invented district hospital in Kigali: 96 beds drawn as their wards and bays, a waiting list that lights the beds each patient can go to and writes why the others cannot, and a printable 07:00 handover."
thumbnail: "/theme-files/hospital-bed-board/thumbnail.png"
files:
  html: "/theme-files/hospital-bed-board/index.html"
  components: "/theme-files/hospital-bed-board/components.html"
  design: "/theme-files/hospital-bed-board/design.md"
  bundle: "/theme-files/hospital-bed-board/bundle.zip"
links:
  preview: "/themes/hospital-bed-board/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/hospital-bed-board"
featured: false
date: "2026-12-23"
backlogId: "T145"
inside:
  unit: sections
  scheme: dark
  parts:
    - name: "Census"
      what: "One line of bed counts; select a count to light its beds, with occupancy, movements and the longest wait"
    - name: "Wards"
      what: "96 beds in six wards, drawn bay by bay; open a bed, mark it cleaned, read why it cannot take someone"
    - name: "Waiting for a bed"
      what: "Pick a patient to see which beds pass every rule, hold one, mark arrival, release it or undo"
    - name: "Since midnight"
      what: "Admissions, referrals and ward moves in time order; holds and arrivals are added as you make them"
    - name: "Night staff"
      what: "Nurse in charge and nurses to patients for each ward, flagged above one to ten"
    - name: "Handover at 07:00"
      what: "Printable table by ward with totals, who still waits, closed beds and the full log"
  notIncluded: "No backend, sign-in or live feed: the clock is fixed at 02:40 and changes are lost on reload. No discharge or transfer form. Placement rules are samples, not clinical advice."
---

For bed managers, patient flow teams and hospital software makers who need a dense ward board that says why a bed cannot take a patient. Also suits hostels and care homes.

## Files

- `index.html`: the board and the handover view, with the ward data, placement rules and every state in one file. It is the ground truth for this theme.
- `components.html`: the bed states, ward row, census, waiting cards, detail sheet and table, standalone.
- `design.md`: the tokens, layout, data rules and reasoning, documented on top of `index.html`.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).

Every hospital, staff member and patient shown is invented.
