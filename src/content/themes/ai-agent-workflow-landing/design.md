---
version: alpha
name: "AI Agent Workflow Landing / Falsework"
description: "A landing page for Falsework, an invented product whose agents check construction submittals and draft RFIs for mid-size general contractors in Minneapolis. Concrete ground, one deep ink, a full-bleed jobsite photograph at dusk, Geologica with Martian Mono for spec numbers and the step log, and one working approval card where the agent stops and waits for a person."

colors:
  ground: "#EFEDE8"
  on-ground: "#17191B"
  ground-2: "#E4E1DA"
  on-ground-2: "#17191B"
  surface: "#FFFFFF"
  on-surface: "#17191B"
  ink: "#17191B"
  ink-hover: "#2C3034"
  on-ink: "#FFFFFF"
  ink-2: "#4A4E54"
  ink-3: "#5E6570"
  line: "#D3CEC5"
  line-strong: "#7C8086"
  approved: "#166B38"
  approved-tint: "#E3EFE6"
  on-approved: "#FFFFFF"
  on-approved-tint: "#166B38"
  needs: "#8F5A00"
  needs-tint: "#F6EEDC"
  on-needs-tint: "#8F5A00"
  sentback: "#C22A26"
  sentback-tint: "#F8E6E4"
  on-sentback-tint: "#C22A26"
  untested: "#5E6570"
  untested-tint: "#ECEAE5"
  photo-bg: "#26292D"
  scrim: "18, 20, 22"
  on-photo: "#FFFFFF"
  on-photo-muted: "rgba(255, 255, 255, 0.88)"
  on-photo-soft: "rgba(255, 255, 255, 0.92)"
  focus-on-photo: "#FFFFFF"

fonts:
  font-sans: '"Geologica", ui-sans-serif, system-ui, sans-serif'
  font-mono: '"Martian Mono", ui-monospace, "SFMono-Regular", Menlo, monospace'

fontSizes:
  text-h1: "clamp(40px, 5.2vw, 68px)"
  text-h1-phone: "clamp(32px, 9.4vw, 44px)"
  text-h2: "clamp(30px, 3.4vw, 44px)"
  text-h3: 20px
  text-card-title: 18px
  text-body: 17px
  text-ui: 15px
  text-sm: 14px
  text-mono: 12px
  text-mono-md: 13px

typography:
  h1:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-h1}"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: -0.025em
  h2:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-h2}"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: -0.02em
  h3:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-h3}"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.01em
  card-title:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-card-title}"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.015em
  quote:
    fontFamily: "{fonts.font-sans}"
    fontSize: "clamp(22px, 2.3vw, 28px)"
    fontWeight: 500
    lineHeight: 1.32
    letterSpacing: -0.015em
  body:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-body}"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
  ui:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-ui}"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0em
  small:
    fontFamily: "{fonts.font-sans}"
    fontSize: "{fontSizes.text-sm}"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
  mono:
    fontFamily: "{fonts.font-mono}"
    fontSize: "{fontSizes.text-mono}"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
  mono-md:
    fontFamily: "{fonts.font-mono}"
    fontSize: "{fontSizes.text-mono-md}"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0em

rounded:
  radius-sm: 4px
  radius-md: 8px

spacing:
  space-1: 4px
  space-2: 8px
  space-3: 12px
  space-4: 16px
  space-5: 24px
  space-6: 32px
  space-7: 48px
  space-8: 64px
  space-9: 96px
  space-10: 128px
  gutter: 32px
  gutter-phone: 20px
  section-pad: 112px
  section-pad-phone: 72px

layout:
  page-max: 1200px
  header-height: 64px
  card-width: 468px
  border-width: 1px
  focus-width: 2px
  focus-offset: 2px
  control-height: 44px
  control-height-sm: 38px
  phone-breakpoint: 759px

elevation:
  shadow-card: "0 1px 2px rgba(23, 25, 27, 0.08), 0 16px 40px rgba(23, 25, 27, 0.22)"

motion:
  dur-fast: 120ms
  dur: 220ms
  ease: ease-out

components:
  header:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    height: "{layout.header-height}"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    hoverBackground: "{colors.ink-hover}"
    rounded: "{rounded.radius-sm}"
    height: "{layout.control-height}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.line-strong}"
    rounded: "{rounded.radius-sm}"
    height: "{layout.control-height}"
  button-on-photo:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.radius-sm}"
  approval-card:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.line}"
    rounded: "{rounded.radius-md}"
    shadow: "{elevation.shadow-card}"
    width: "{layout.card-width}"
    approvedTopBorder: "3px solid {colors.approved}"
    sentBackTopBorder: "3px solid {colors.sentback}"
  status-badge:
    rounded: "{rounded.radius-sm}"
    needsApproval: "{colors.needs} on {colors.needs-tint}"
    approvedState: "{colors.approved} on {colors.approved-tint}"
    sentBackState: "{colors.sentback} on {colors.sentback-tint}"
    untestedState: "{colors.untested} on {colors.untested-tint}"
  step-card:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.line}"
    stopBorderColor: "{colors.needs}"
    connector: "1px {colors.line}"
    rounded: "{rounded.radius-md}"
  template-panel:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.line}"
    rounded: "{rounded.radius-md}"
  input:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.line-strong}"
    errorColor: "{colors.sentback}"
    rounded: "{rounded.radius-sm}"
    height: "{layout.control-height}"
---

# AI Agent Workflow Landing / Falsework

## Overview and intent

Falsework is an invented product: agents that read supplier submittals against the project spec and draft RFIs from the field, for general contractors of 60 to 400 people. The reader is a project engineer, or the operations lead who buys for the project engineers. Their worry about an "AI agent" is specific: that it sends something wrong to the architect with their company's name on it, or invents a comment to look busy.

So the page is built around one idea: **a place where the agent stops for a person.** The first view is a jobsite photograph with one white card over it. The card has just run a door hardware submittal, found four deviations, said plainly that three sections had nothing wrong, and is waiting at "Needs approval". The visitor approves it or sends it back, and the log records the choice.

The name: falsework is the temporary structure that holds a slab or an arch up until it can carry itself, and is struck once the work stands. Every builder knows the word.

Most AI agent pages look alike: a dark page, a glowing node graph, "10x your workflow", model vendor logos. This page takes its look from the trade instead: concrete ground, square corners, spec numbers in a mono face, a photograph of real structure.

## Colour

The page is concrete (`ground` #EFEDE8) and ink (#17191B). The photographs carry all the colour; there is no brand accent. The only other hues are the four shared status colours, and each always comes with a glyph and a word, never colour alone:

| Status | Colour | Glyph | Where |
|---|---|---|---|
| Approved | `approved` #166B38 on `approved-tint` | check in a circle | the card after approval, the form's success message; nowhere else |
| Needs approval | `needs` #8F5A00 on `needs-tint` | two pause bars | the card's resting state, the STOP step in the builder |
| Sent back | `sentback` #C22A26 on `sentback-tint` | arrow turning back | sent back state, form errors, the submitted value of a deviation |
| Untested | `untested` #5E6570 on `untested-tint` | open circle | a line the agent could not check, with its reason |

Green is kept for the approved state so that it means one thing.

Measured contrast (WCAG 2.x, all text pairs pass AA):

| Pair | Ratio |
|---|---|
| ink on ground | 15.07:1 |
| ink on ground-2 | 13.50:1 |
| ink-2 #4A4E54 on ground / on white | 7.15 / 8.37 |
| ink-3 #5E6570 on ground / on white | 5.03 / 5.88 |
| ink-3 on ground-2 | 4.50 (so small text on ground-2 uses ink-2) |
| approved on ground / white / tint | 5.62 / 6.57 / 5.56 |
| needs on white / tint | 5.78 / 5.01 |
| sentback on white / tint | 5.75 / 4.77 |
| untested #5E6570 on untested-tint #ECEAE5 | 4.89 |
| ink-2 on ground-2 | 6.41 |
| white on photo-bg #26292D (shown until the photograph loads) | 14.61 |
| white on ink | 17.63 |
| line-strong #7C8086 on ground (input and secondary button edges) | 3.39 (non-text, needs 3:1) |

White text over the photograph sits on a scrim, rgba(`scrim`, 0.62 at most), only where the text is. The scrim is a plain darkening for legibility, not a colour. Measured on screenshots against the 95th percentile of the background pixels behind the headline and paragraph: 8.20:1 at 1440, 5.64:1 at 768 (the sky is behind the text there), 12.88:1 at 360. If you swap the hero photograph, measure again; a bright sky behind the text needs a stronger scrim.

## Typography

**Geologica** (400, 500, 600) for everything people read: a geometric sans with slightly squared curves that feels drafted rather than friendly, and stays clear at 12px in the card. **Martian Mono** (400, 500) only where a document would use a typewriter or a plotter: spec section numbers ("SUBMITTAL 08 71 00-003"), the step log and durations, the kind tags in the builder (TRIGGER, STEP, STOP FOR A PERSON, SEND) and eyebrows. Mono never sets body text or headings.

Tabular figures, measured with the catalog's script: Geologica's default digits vary by 24.6 units per 100px and become tabular (spread 0.14) with `font-variant-numeric: tabular-nums`, so every figure, duration and price line sets that. Martian Mono is tabular by nature (spread 0). Bold digits keep the same width in both.

Runner-up pairing: Instrument Sans with IBM Plex Mono. It lost because both are already used by catalog neighbours, and Plex reads as the default "technical" choice.

Scale: H1 clamp(40px, 5.2vw, 68px) at 600 with -0.025em, white over the photograph (clamp(32px, 9.4vw, 44px) on a phone); H2 clamp(30px, 3.4vw, 44px); body 17px at 1.55; mono 12 to 13px with no extra tracking.

## Layout

A 1200px column with 32px gutters (20px on a phone), sections padded 112px (72px on a phone). Sections in order:

1. Header on the concrete, 64px: wordmark with a small mark (two shores under a beam), five links, Sign in, "Book a walkthrough" in ink.
2. Hero: the photograph full-bleed under the header, headline bottom left, the approval card on the right at 468px.
3. Customers: "Project teams at" and six contractor names as plain text. Not in the first view, and no logos.
4. Where the agent stops: the five steps of the sample run with their durations, then the stop. With photo-hands.
5. Builder: four example chips that load a workflow into a column of step cards joined by hairlines; steps reorder; a SEND can never move above the STOP. With photo-drawings.
6. Templates: six panels named after the paperwork, each with its trigger in a sentence and who it stops for.
7. Customer story: photo-shores, a quote from a project engineer, three figures and the basis they were measured on.
8. What Falsework will not do: six plain limits, then an Untested example with photo-square.
9. Pricing: per active project, with a calculator.
10. FAQ (native details), 11. Walkthrough form, 12. Footer on ground-2.

The first view holds nothing but the photograph, the headline and the card: no chips, no logo row, no badges.

## Elevation and borders

The page is flat. The approval card is the one raised object (`shadow-card`) because it sits over a photograph; every other panel is white on concrete with a 1px `line` border. Hairlines separate rows in the card, the run panel and the FAQ. Input and secondary button edges use `line-strong` for 3:1 non-text contrast.

## Shape

`radius-sm` 4px for buttons, inputs and chips; `radius-md` 8px for cards, panels and inline photographs. Nothing rounder: construction documents are square. No pills.

## Motion

The card runs its five steps at speed on load (180ms a step, so it is finished before anyone reads it; Run again replays at 440ms a step, under 3 s in all), then collapses them into "5 steps, 4 min 26 s". Disclosures rotate their chevron over `dur-fast`. Scroll reveals sit behind `.js-reveal .reveal`, so without JavaScript nothing is hidden. Under `prefers-reduced-motion` the card renders finished, the builder's refusal does not shake, and nothing animates.

## Imagery

Five photographs, all CC0 (see PHOTOS.md), none with a face:

| Slot | File | Shows | Shown at |
|---|---|---|---|
| Hero | photo-hero.webp (2000 x 1333) | a concrete frame at dusk, two tower cranes | full bleed, cover |
| Where the agent stops | photo-hands.webp (960 x 640) | hands writing on a clipboard over plans | at most 560px |
| Builder | photo-drawings.webp (1024 x 681) | drawings on a table in a steel-stud fit-out | at most 520px |
| Customer story | photo-shores.webp (960 x 640) | slab edges held up by shores: literally falsework | at most 600px |
| What it will not do | photo-square.webp (790 x 683) | a speed square on drawings | at most 520px |

Direction for replacements: real jobsites and real paper. Structure, formwork, shoring, drawings on a table, hands. Natural or site light, dusk is welcome. No hard hats posed at the camera, no handshake on a site, no faces unless they are stock models with a release, no machine or crane brand marks (paint them out or crop). To replace one, keep the file name and the aspect ratio, or change the `width` and `height` attributes with it; export WebP under 220 KB.

## Components

**Approval card** (the one interaction that must work). Anatomy: mono head "SUBMITTAL 08 71 00-003" with the status badge; title; meta line (project, supplier, received, pages); the steps row ("5 steps, 4 min 26 s" with a Show steps disclosure); "4 deviations" with "10 lines checked"; one row per deviation (item, Spec and Submitted side by side with the submitted value in `sentback`, the note behind a disclosure, the first open); one line per clean section ("Locksets: No deviation found. 2 lines checked."), led by one line for the matching lines inside sections that also have a deviation ("Other hinges and closers: No deviation found. 2 lines checked."), so the rows on screen add up to the lines checked; actions; the log in mono.
States: Running (steps tick through, actions disabled), Needs approval (resting), Approved (green badge, 3px green top border, Undo replaces the buttons, a log line "Tue 07:53 Approved by you. Forwarded to Sorensen Pike Architects with 4 notes."), Sent back (red badge and border, "Sent back to Gunflint Openings: revise and resubmit, 4 notes attached."). Undo returns to Needs approval and logs "Decision undone". Run again replays. The log is an `<ol>` with `aria-live="polite"`.

**Builder.** Chips are a radio group (arrow keys move and load). Step cards carry a mono kind tag, the text, and Move up and Move down buttons (44px on a phone, aria-labels naming the step). The trigger is fixed first. A move that would put SEND above STOP is refused with "A person has to approve before anything is sent." and the red glyph. Each move is announced in a live region.

**Template panel.** Name, trigger sentence in ink-2, a mono footer "Stops for: project engineer". No icons.

**Calculator.** Active projects (1 to 40) and Documents a month (0 to 4,000) with steppers (1 and 10). Output lines: projects x $450, included documents, extra documents x $4, total. Out-of-range input is clamped and the clamp is explained inline. The total is live.

**Form.** Full name, Work email, Company, Active projects, First paperwork to try. Validation on blur and on submit, errors in `sentback` with a glyph and words, focus to the first invalid field. Success replaces the form with "Thanks, {first name}. We will email {email} within one working day with two times for a 40 minute walkthrough." and takes focus.

## The data model

All figures live in one `DATA` object in the script, between the comments `/* DATA:start */` and `/* DATA:end */`, and every list, count, total, time and price is rendered from it. The rules that are always true:

- A line is a deviation exactly when `spec !== submitted`. Only deviations carry a `note`; matching lines have `note: null`, and the page never writes a comment for them.
- A section whose lines all match is shown as "No deviation found" with the number of lines checked. In the sample, three sections (Locksets, Exit devices, Stops) are clean and four lines differ. The matching lines of sections that also differ (Hinges, Closers) get one clean row of their own, so deviations plus clean-row counts equal the 10 lines checked.
- The run time shown is the sum of `steps[].seconds`: 38 + 64 + 91 + 27 + 46 = 266 s = "4 min 26 s". The package lands Mon 16:41, the run starts Mon 16:42:00 and ends Mon 16:46:26; the page's clock is Tue 07:52 and Maren decides Tue 07:53. Every log row carries its day.
- Price = projects x $450 + max(0, documents - projects x 60) x $4. At 6 projects and 410 documents: $2,700 + 50 x $4 = $2,900 a month.
- In every workflow a `stop` step comes before the first `send` step, and the builder keeps it so.
- Every template carries `stopsFor` (project engineer or project manager), its trigger sentence says where it stops, and the card prints that field; the role is never guessed from the name.
- The story's reduction is computed: 6.4 to 1.9 median days is 70% less.

Spec references printed on the page are real and were checked against published door hardware specifications: MasterFormat 08 71 00 Door Hardware, ANSI/BHMA A156.13 (mortise locks), A156.4 (closers), BHMA finishes 626 (satin chromium) and 630 (satin stainless). Everything else (contractors, project, supplier, architect, people, figures) is invented.

## Responsive behaviour

Above 960px the hero is a photograph with the headline bottom left and the card on the right; the whole card, buttons included, is visible at 1440 x 900. From 760 to 960px the headline sits above the card, both over the photograph. Below 760px the photograph becomes a 4:5 band with the headline over its lower part; the paragraph, buttons and the card follow on concrete, and the card loses its shadow. Grids collapse to one column; the template grid goes 3, 2, 1. No page-level horizontal overflow from 360px up; touch targets are at least 44px on a phone.

## Accessibility

One H1, landmarks, a skip link, `lang="en-US"`. A 2px ink focus ring with 2px offset on light grounds and a white ring on the photograph. Every status pairs a glyph and a word. Disclosures use `aria-expanded`; the log, the builder and the calculator total are live regions. All interactions work by keyboard alone. Photographs have plain descriptive alt text.

## Do and don't

- Do keep the agent's stop visible in every view that shows a workflow.
- Do let a clean section say "No deviation found"; an agent that always finds something is not believed.
- Do print spec numbers only when they are verified; otherwise use plain words.
- Don't add an accent colour; the photograph is the colour.
- Don't use green for anything but the approved state.
- Don't put chips, a logo row or a chat box in the first view.
- Don't name a model vendor or show integration logos.

## Tells

| The generic tell | Falsework instead |
|---|---|
| Dark page with a glowing node graph | concrete ground, a jobsite photograph, one white card |
| "10x your workflow", "autonomous" | "4 min 26 s, then it waits for you" |
| Model vendor logos, "powered by" | no vendor named anywhere |
| Integrations logo grid | one FAQ answer on what documents it reads |
| Purple or blue gradient, sparkle icon | no gradient, no AI glyph; the photograph is the colour |
| A chat box in the hero | an approval card stopped at "Needs approval" |
| An agent that always finds something | "Locksets: No deviation found. 2 lines checked." |
| Logo row in the first view | a plain text customer row after it |

## Why these choices

- **Full-bleed photograph under a concrete header** (from Fieldwire's hero, changed): the trade sells on jobsite photography, and a header on concrete keeps the ink button and the nav at full contrast instead of white over a busy sky.
- **The card, not a node graph**: the visitor's worry is what gets sent; a card stopped at "Needs approval" answers it in the first view, where a graph would only show that steps exist.
- **The builder as a column of cards** (from Gumloop's step column, changed): a column reads like a checklist, which is how a project engineer already thinks about a submittal; the stop rule makes the page's one idea enforceable, not just stated.
- **Templates named by the paperwork** (from Zapier Agents' gallery, changed): the reader searches by document, not by capability.
- **Example chips above the builder** (from Lindy, moved out of the hero): the first view stays on one object.
- **Pricing per active project**: contractors budget per job, and a project's paperwork volume is predictable, so the overage is per document.
