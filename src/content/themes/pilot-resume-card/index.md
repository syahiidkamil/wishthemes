---
title: "Marlon Kaupa: Pilot Résumé and Contact Card"
category: "portfolio"
tags:
  - resume
  - pilot
  - aviation
  - vcard
  - link-card
  - print
  - personal
  - papua-new-guinea
  - light
frameworks:
  - HTML
description: "A résumé for an invented commercial pilot in Goroka that leads with flight time as a logbook grid adding up across and down. The header card saves a real contact file and carries a QR code with the same card inside, and it folds into a one-page view for phones. Certificates count down to their expiry, and the record prints on two A4 pages."
thumbnail: "/theme-files/pilot-resume-card/thumbnail.png"
files:
  html: "/theme-files/pilot-resume-card/index.html"
  components: "/theme-files/pilot-resume-card/components.html"
  design: "/theme-files/pilot-resume-card/design.md"
  bundle: "/theme-files/pilot-resume-card/bundle.zip"
links:
  preview: "/themes/pilot-resume-card/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/pilot-resume-card"
featured: false
date: "2026-12-23"
backlogId: "T088"
inside:
  unit: sections
  scheme: light
  parts:
    - name: "Marlon Kaupa"
      what: "Contact card with licence and medical, a QR code holding the contact, and Save contact as a .vcf file"
    - name: "Flight time"
      what: "Hours by type against PIC, SIC, dual, night, instrument and cross-country, with totals both ways and by year"
    - name: "Aircraft"
      what: "Three types with the years flown, the rating date and whether each is being flown now"
    - name: "Employment"
      what: "Three jobs, newest first, each with its dates and its hours summed from the logbook"
    - name: "Strips and terrain"
      what: "Airstrips by province with one-way, high and steep counts, and notes on how they are flown"
    - name: "Certificates"
      what: "Licence and ratings, then dated items sorted by expiry with days left; under 60 days is marked"
    - name: "One-page card"
      what: "The card alone with a large QR code and six hour totals, at its own address, printing on one page"
  notIncluded: "No backend or sign-in: Print is the browser's dialog, the QR is pre-made for this card text, and email and web links use .example addresses. Light only."
---

For a pilot, or anyone judged on counted hours and dated certificates, who wants one page a hiring manager can check, print and save to a phone.

## Files

- `index.html`: the full record and the one-page card in one file, with the hours, certificates and card text as data at the top of the script. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the card, view switch, buttons, hours grid, certificate rows and job entry, standalone.
- `design.md`: the tokens, layout, the data rules and how to make a new QR code.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
