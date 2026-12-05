# The slides shelf grows by eleven decks

Date: 2026-12-05. Status: rows T168 to T178 added to `src/data/backlog.json`.

## Context

The owner asked for more slide work than planned and pointed at Canva's template categories and
the open-source frontend-slides repo (MIT), without taking on its look. A researcher listed 33
deck kinds and ranked 12; a director cut them to eleven and wrote the shelf direction (kept out of
git, in `gitignored/wave5/slides-direction.md`).

## Decision

- Tier 2: company profile (T168), thesis defense (T169), marketing plan (T170), client proposal
  (T171), lesson and workshop (T172).
- Tier 3: business plan (T173), sales deck with an ROI calculator (T174).
- Tier 4: board meeting (T175), brand guidelines (T176), incident review (T177), grant proposal (T178).

## Rejected or merged

- Investor update: usually an email, and covered by T160 plus the board deck.
- Real estate deck: that trade already has a theme, four backlog rows and an asset.
- Go-to-market merged into the marketing plan; training merged into the lesson deck.
- Customer QBR and marketing report: both are T160's scorecard pointed at another audience.

## Measured, for the builders

Presenter sync uses `postMessage` over the `window.open` handle (worked on file:// and http:// in
Chromium, survived an audience reload; Firefox and Safari untested). 16 of 42 candidate fonts
failed a tabular-figures test and are out. The Masten deck's faults (en dashes, an unsourced price,
a CMGR typo, a 22.3% headline the code computes as 22.35%, real bodies cited for invented figures,
labels under 11px) are being fixed; T158 now says twelve slides, which is what it has.

Open for the owner: whether brand guidelines (T176) and incident review (T177) deserve tier 3.
