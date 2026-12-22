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

Rejected: agy for first designs, as the earlier waves did (the owner limited this run to Claude
models). Rejected: building many themes before the first gate (the first round failed that way), so
the first wave is five themes that already had written direction.

## Deploys

One push to main per wave, not per commit, and no pushes of the work branch: Vercel's Hobby plan
caps deployments, and each push costs one.
