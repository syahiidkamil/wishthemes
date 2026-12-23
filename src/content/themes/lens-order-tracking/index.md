---
title: "Läätsekoda: Lens Order Tracking Page"
category: "ecommerce"
tags:
  - order-tracking
  - ecommerce
  - optician
  - prescription
  - status-page
  - estonia
  - light
frameworks:
  - HTML
description: "The order page of an invented optician in Estonia, for a pair of varifocals. A lab job ticket with the prescription beside a sign-off ladder, a parcel locker choice that recomputes arrival, and a check that holds the job or says the lenses are already made."
thumbnail: "/theme-files/lens-order-tracking/thumbnail.png"
files:
  html: "/theme-files/lens-order-tracking/index.html"
  components: "/theme-files/lens-order-tracking/components.html"
  design: "/theme-files/lens-order-tracking/design.md"
  bundle: "/theme-files/lens-order-tracking/bundle.zip"
links:
  preview: "/themes/lens-order-tracking/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/lens-order-tracking"
featured: false
date: "2026-12-23"
backlogId: "T124"
inside:
  unit: sections
  scheme: light
  parts:
    - name: "Job ticket"
      what: "Frame photo and sizes, right and left lens values with plain words under each column, centring and price"
    - name: "Where it is now"
      what: "Eight stages with times and initials, the one in hand marked; press a stage for what was done and by whom"
    - name: "What each stage means"
      what: "The eight lab steps in plain words beside an edger photograph, with your current step marked"
    - name: "Parcel locker"
      what: "Six lockers, each with its own ready date; choosing one updates the headline, ladder and arrival"
    - name: "Prescription problem"
      what: "Type differing values, plus or minus cylinder; hold the job before surfacing, or only the posting after"
    - name: "Remakes"
      what: "Four cases, what is remade and the time limit for telling the optician"
    - name: "Contact"
      what: "One email address, hours and what each set of initials on the ticket does"
  notIncluded: "No sign-in, payment, email or real locker network. A locker change or a hold only changes this page, and the date and time are fixed for the demo."
---

For an optician, lab or made-to-order shop whose buyers want to see which stage their job is in, check the values it was made to and pick where to collect it.

## Files

- `index.html`: the whole page, with the job ticket, sign-off ladder, locker choice, prescription check and remake table in one file.
- `components.html`: the same components standalone, with the states side by side.
- `design.md`: the tokens, layout, data rules and reasoning.
- `PHOTOS.md`: the two generated photographs and their terms.
- `index.md`: this file, the theme's metadata.
