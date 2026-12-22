---
title: "Moraine: a rollup and its token"
category: "landing"
tags:
  - token
  - crypto
  - rollup
  - governance
  - finance
  - data
  - landing
  - light
frameworks:
  - HTML
description: "A light landing page for an invented Ethereum rollup and its voting token: three dated network facts, one bar of the whole supply, a month-by-month unlock scrubber, votes on one scale with a quorum line, and a dated upgrade log. No price, no countdown, no buy button."
thumbnail: "/theme-files/token-protocol-landing/thumbnail.png"
files:
  html: "/theme-files/token-protocol-landing/index.html"
  components: "/theme-files/token-protocol-landing/components.html"
  design: "/theme-files/token-protocol-landing/design.md"
  bundle: "/theme-files/token-protocol-landing/bundle.zip"
links:
  preview: "/themes/token-protocol-landing/preview"
  source: "https://github.com/syahiidkamil/wishthemes/tree/main/src/content/themes/token-protocol-landing"
featured: false
date: "2026-12-23"
backlogId: "T034"
inside:
  unit: sections
  scheme: light
  parts:
    - name: "Moraine"
      what: "Headline, then three dated network facts in a lime block, each with a small chart drawn from the data"
    - name: "The token"
      what: "One bar of the whole supply showing what is already out, and a table of six holders with their unlock rules"
    - name: "Unlock schedule"
      what: "Drag or step through 49 months; a column per month, meters per holder, the treasury apart, a cliff marked"
    - name: "Governance"
      what: "Four steps with durations, then seven votes on one scale with a quorum line and a result for each"
    - name: "Upgrades shipped"
      what: "A dated log, incident included, and three Next items with a status and no quarter"
    - name: "Where MRN is used"
      what: "Contract address with a copy button, the bridge, and four invented venues"
    - name: "Risks and disclosures"
      what: "One paragraph on what the token does not give and what can go wrong"
  notIncluded: "No wallet, swap, live chain data or forum. Bridge, Docs and footer links are placeholders. Figures are invented, computed in the page from one data block. No dark mode."
---

For a protocol, rollup or DAO that has to show who holds its token, what unlocks next and what governance has done, without selling anything.

## Files

- `index.html`: the whole page, with the data block, the allocation bar, the unlock scrubber and the vote table in one file. It is the ground truth for this theme: your agent reads it to understand the design, and you can verify it by eye.
- `components.html`: the same design's reusable components, standalone, with their states.
- `design.md`: the tokens, layout, data rules and reasoning, documented on top of `index.html`.
- `index.md`: this file, the theme's metadata (title, category, tags, and the bundle paths above).
