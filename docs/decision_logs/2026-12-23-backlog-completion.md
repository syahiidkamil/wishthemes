# Completing the planned backlog

Date: 2026-12-23. Status: in progress. Owner goal: complete everything still planned, built with
Sonnet 5.6, Opus 5.6 only for a few bulk reviews, no Fable, no AI slop: work from real references
and think originally.

## Scope, as measured

`src/data/backlog.json` minus published themes left 140 theme rows. Components and assets are all
published. The batch plan of 2026-12-05 (kept out of git in `gitignored/wave5/scale-direction.md`,
section 2) is followed: 7 rows are merged into another theme (T020, T038, T040, T089, T105, T106,
T125) and 2 are dropped because the real-names and faces rules leave nothing honest to build (T022
Product Hunt launch, T102 dating app). That leaves **131 themes**.

The owner rows that plan left open are taken on its recommendations: T034 is built as a light,
price-free rollup foundation site; T077 becomes a ballot measure with no candidate; T072 is built
from rooms and materials with no children; T087, T111, T112, T118 and T075 are built only if a
licensed photo set carries them, else merged as that plan says and reported.

## Pipeline

One Sonnet builder per theme, following `docs/design/theme-builder-brief.md` and the taste skill.
The lead looks at every result by eye, an Opus reviewer looks at batches, then the lead renames
`index.draft.md` to `index.md`, builds, runs `npm run check`, commits and pushes to main.

The owner widened the tools during the run: agy (Gemini Neon) may write a theme's first draft,
which saves Claude usage, and Codex may generate images and assets. Generated images fill gaps a
licensed search cannot (matched product sets, one recurring invented person), are labelled as
generated in `PHOTOS.md`, and never show a real person or product. The first wave was built before
this, by Claude alone.

Rejected: building many themes before the first gate (the first round failed that way), so
the first wave is five themes that already had written direction.

## Deploys

One push to main per wave, not per commit, and no pushes of the work branch: Vercel's Hobby plan
caps deployments, and each push costs one.

## Calls made while directing batches 8 to 10

- T057 (general hospital) may print 119. It is Japan's public emergency number, which a hospital page
  would carry, so it is the one exception to the no-real-phone-numbers rule.
- T045 (property management) is turned to the tenant's side instead of being merged into T013:
  as first written the two were the same page, and a merge would drop a backlog row for good.

## Calls made while directing batches 11 to 13

- T021 (browser extension) may name the browsers it runs in, as plain text with no logos. Saying where
  an extension works is a fact a buyer needs, and names no business in an invented claim. The same for
  aircraft type codes on T088 (a CV).
- T075 (wedding) is built without couple photographs: one consistent pair cannot be sourced honestly.
- T087 (artist portfolio) is a wood sculptor shown with generated photographs, because stock would
  put a real artist's work under an invented name. It is dropped if the set does not look like one hand.

