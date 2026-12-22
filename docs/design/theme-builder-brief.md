# Theme builder brief

For an agent building one Wish Themes theme. Your prompt gives you a row: slug, backlog id and, where
one exists, the direction section to follow. Everything else is here.

Paths: `<root>` = the worktree you were told to work in. `<skill>` = the `wishthemes-taste` skill
folder, in the workspace's project folder under `.claude/skills/` (your prompt gives its path).

## Read first, in this order

1. `<skill>/SKILL.md`, then `references/research.md`, `materials.md`, `catalog.md`, `checks.md`.
   This is the process. Follow all eight steps.
2. `<root>/docs/design/reference-grounded-brief.md`, sections 3 to 9: finish, banned list, photography,
   the file contract and the `inside` block.
3. Your direction section, if your prompt names one.

## The point of the work

The owner rejected a whole collection as "AI slop". So the design comes from outside your own head:

- **Look at real references yourself.** Capture at least five real examples of the same kind with
  `<skill>/scripts/capture.mjs` (run it from `<root>`) into `misc/screenshots/themes/<slug>/refs/`
  and open the images. For an app or dashboard at least two are real products in that trade, not
  templates. A site that blocks you or asks for a sign-in is skipped and logged; never work around it.
  Local study shots also exist in `misc/screenshots/refs/shots/` and `misc/screenshots/benchmark/`.
- **Think originally.** A specific invented business with its own data, its own photo direction and
  one quiet distinctive decision, on an anatomy a buyer already knows. Never reproduce one template.
  Write `misc/screenshots/themes/<slug>/brief.md`: reference table (source, URL, the one pattern
  taken, how you change it), runner-up choices and why they lost, and the tells table (what the
  generated version of this theme would do, and what yours does instead).
- **Make the data add up.** Derive every figure from one data array in the page.

## Where you may write

`src/content/themes/<slug>/`, `misc/screenshots/themes/<slug>/`, `misc/screenshots/photo/<slug>/`,
`gitignored/portrait-claims/<slug>.txt`. Nothing else. Other agents are building other themes in this
worktree right now.

The scratchpad is shared between agents: put temporary files in a subfolder named after your slug.

If a script fails because Playwright's own browser is not downloaded, run it with the installed
Chrome: `node --import ./scripts/use-chrome.mjs <script> ...`. Do not download browsers.

Do not run git (a read-only `git status` to check what a helper wrote is fine), `npm install`,
`npm run build` or a dev server. Do not start sub-agents. The only outside helpers are the two in
"Helpers" below. Run one plain command per shell call with absolute paths or
from `<root>`.

## Deliverables in `src/content/themes/<slug>/`

`index.html`, `components.html`, `design.md`, `thumbnail.png` (exactly 1440x900, the first view),
`photo-*.webp` and `PHOTOS.md` when you use photographs, and `index.draft.md`.

`index.draft.md` is the complete metadata the lead will rename to `index.md` after review. **Do not
create `index.md` yourself.** Copy the shape of
`src/content/themes/yarn-shop-category/index.md`: title "Brand: what it is", `category` from the enum
in `src/content.config.ts`, tags, frameworks `HTML`, description, thumbnail, files, links, featured
false, date "2026-12-23", `backlogId`, and the `inside` block. Every `inside.parts[].name` must appear
word for word as static text in `index.html`. The body opens with one paragraph starting "For " (200
characters at most).

In `design.md`, every style under `typography` (`h1`, `body` and the rest) carries its own
`fontFamily`: the catalog card reads the typeface from there, and the check fails without it.

## Hard rules

- No em dashes in any shipped file, docs included. Invented brands and people, `.example` domains, no
  real company logos or names, no real phone numbers, no children in photographs.
- Search every invented surname and brand together with the trade and the city before using it: a
  name that points at a real person or firm in that trade is replaced, disclaimer or not.
- A page that names a business, people or clients says once, in its footer, that they are invented
  for the theme. This matters most where the copy reports faults, money or health.
- **No faces** unless your prompt grants a face budget. Use names and roles, or initials avatars.
- Stock photographs only CC0, Public Domain Mark or CC BY, through `scripts/photo-search.mjs`,
  credited in `PHOTOS.md`. Unsplash, Pexels and Pixabay are not used. Generated images follow the
  rules under "Helpers".
- Fonts: only families your direction names, or, when it names none, families no published theme links
  (run `<skill>/scripts/census.mjs`), tested with `<skill>/scripts/tabular-figures.mjs` when the page
  has columns of figures. Never Inter.

## Helpers

You keep the direction, the references, the gate and the finish. What a helper returns is a draft
until you have looked at it. Nothing you send either helper contains personal details: use paths
relative to `<root>`.

### agy (Gemini Neon): the first build

Use it to save your own effort on the first pass, after your research, brief and photographs exist.

1. Check the quota: `agy usage --json`. If the Gemini group is used up, or agy fails, build the
   theme yourself; do not stop.
2. Write the whole direction into `gitignored/agy/<slug>/brief.md`: brand, sections, data rules,
   tokens, fonts, the reference patterns, the banned list, the photo files to use, and that it may
   write only `src/content/themes/<slug>/index.html`, runs no git and no npm.
3. `agy -p "$(cat gitignored/agy/<slug>/brief.md)" --model gemini-4-neon-high --mode accept-edits
   --print-timeout 30m > gitignored/agy/<slug>/round1.log` (one command). Tell agy in the brief to
   run no shell commands: headless mode refuses them and the run can end with nothing written. Never
   `--dangerously-skip-permissions`.
4. Check that only your theme folder changed, then render, judge and finish it yourself. One more
   agy round at most.

### Codex: generated images

Stock search has limits: Openverse allows very few anonymous searches a day, and Wikimedia Commons
sometimes answers that it is busy, which `photo-search.mjs` prints as 0 results. Do not loop on it.

Stock photographs stay the first choice for places, nature and ordinary objects. Generate an image
when a licensed search cannot supply it: a matched set of product shots, one recurring invented
person or group, a mockup carrying the theme's own brand, electronics or cars without maker's marks.

1. Write `gitignored/imagegen/<slug>/brief.md`: "Use your built-in image generation tool to make
   exactly one image: ... Then copy it into the current directory as <name>.png." Describe light,
   ground, angle and crop so a set reads as one shoot.
2. `codex exec -C gitignored/imagegen/<slug> --skip-git-repo-check -s workspace-write -o
   gitignored/imagegen/<slug>/answer.md - < gitignored/imagegen/<slug>/brief.md` (one command). On a
   quota error, fall back to stock photographs.
3. Look at every result at full size. Reject warped hands, objects or lettering.
4. Never a real person or likeness, a real brand, logo or product design. Generated faces count
   against your face budget.
5. Convert to `photo-*.webp` under the same size limits. In `PHOTOS.md` the row says it was
   generated with OpenAI's image tool through Codex, the date, and that it shows no real person or
   product. `design.md` says so too, in the imagery section.

If you wait for a helper, wait on the process you started (run it in the background and let the
shell report its end, or `wait` on its PID). Never loop on `pgrep -f <pattern>`: the pattern also
matches the waiting shells of other agents, and they then wait for each other for ever.

## Before you report

1. `node scripts/review-theme.mjs <slug>` and `REVIEW_FILE=components.html` for the component sheet:
   read the slices at 1440 and 360.
2. `node <skill>/scripts/overflow.mjs <slug> --widths=360,390,768`: no page-level overflow. Open menus,
   drawers and dialogs by hand at 360.
3. `node <skill>/scripts/contrast.mjs` on every real text and ground pairing.
4. The em dash and domain greps in `checks.md`.
5. The gate: `versus.png` with your theme between two references of its kind, read by you, first view
   and one mid-page section. Three fix rounds at least. Ask: is the type as calm, is the visual as
   real, is anything shouting, could a designer tell which one is the free one?

## Report (40 lines at most)

Which helpers you used and what each made; brand and slug; backlog id; fonts, accent, ground, shell; the references you opened; what each check
printed; your honest verdict from the last versus sheet, including **what is weaker than the
references**; what you did not verify; files written. Do not claim a check passed that you did not run.
