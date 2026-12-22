---
version: alpha
name: "Prior Authorization Landing / Priorly"
description: "Marketing page for Priorly, an invented prior authorization service for a Columbus orthopaedic practice. A role switch is the first object, one column, large calm serif, plum accent on an off-white ground, and every deadline printed beside the rule that set it."

colors:
  ground: "#FCFAFB"
  on-ground: "#1D171C"
  surface: "#FFFFFF"
  on-surface: "#1D171C"
  tint: "#F4EEF2"
  on-tint: "#1D171C"
  ink: "#1D171C"
  muted: "#5E555C"
  line: "#E6DCE3"
  line-strong: "#8D7F89"
  accent: "#5B2A52"
  accent-hover: "#47203F"
  on-accent: "#FFFFFF"
  accent-soft: "#E7D7E3"
  alert: "#8F2A1E"
  alert-tint: "#FAECE9"
  on-alert-tint: "#8F2A1E"
  ok: "#22603F"
  ok-tint: "#E8F2EC"
  on-ok-tint: "#22603F"

typography:
  h1:
    fontFamily: "Gentium Book Plus, Gentium Plus, Georgia, serif"
    fontSize: 58px
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: -0.015em
  h1-mobile:
    fontFamily: "Gentium Book Plus, Gentium Plus, Georgia, serif"
    fontSize: 39px
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: -0.015em
  due:
    fontFamily: "Gentium Book Plus, Gentium Plus, Georgia, serif"
    fontSize: 42px
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: -0.01em
    fontVariantNumeric: "tabular-nums lining-nums"
  h2:
    fontFamily: "Gentium Book Plus, Gentium Plus, Georgia, serif"
    fontSize: 35px
    fontWeight: 400
    lineHeight: 1.15
  answer:
    fontFamily: "Gentium Book Plus, Gentium Plus, Georgia, serif"
    fontSize: 25px
    fontWeight: 400
    lineHeight: 1.42
  body:
    fontFamily: "Gentium Book Plus, Gentium Plus, Georgia, serif"
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.55
    fontVariantNumeric: "tabular-nums lining-nums"
  table:
    fontFamily: "Gentium Book Plus, Gentium Plus, Georgia, serif"
    fontSize: 17.5px
    fontWeight: 400
    lineHeight: 1.45
    fontVariantNumeric: "tabular-nums lining-nums"
  code:
    fontFamily: "Nanum Gothic Coding, ui-monospace, Menlo, monospace"
    fontSize: 0.92em
    fontWeight: 400
    lineHeight: 1.45

rounded:
  small: 8px
  default: 12px
  pill: 999px

spacing:
  gutter: 32px
  gutter-mobile: 18px
  record-pad-x: 28px
  record-pad-y: 22px
  section-gap: 76px
  section-gap-mobile: 56px

layout:
  column: 960px
  header-height: 68px
  breakpoint-phone: 720px
  columns: 1

elevation:
  shadow-none: none

motion:
  scroll: "smooth, off under prefers-reduced-motion"
  transitions: none

components:
  role-switch:
    backgroundColor: "{colors.tint}"
    selectedBackground: "{colors.accent}"
    selectedTextColor: "{colors.on-accent}"
    selectedSubTextColor: "{colors.accent-soft}"
    rounded: "{rounded.default}"
  record:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.line}"
    rounded: "{rounded.default}"
  day-strip:
    pastColor: "{colors.accent-soft}"
    dueColor: "{colors.accent}"
    emptyColor: "{colors.tint}"
  left-out-bar:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.muted}"
  status:
    waitingBackground: "{colors.tint}"
    waitingText: "{colors.accent}"
    lateBackground: "{colors.alert-tint}"
    lateText: "{colors.alert}"
    approvedBackground: "{colors.ok-tint}"
    approvedText: "{colors.ok}"
    rounded: "{rounded.pill}"
  button:
    backgroundColor: "{colors.accent}"
    hoverColor: "{colors.accent-hover}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.small}"
---

# Priorly: where is the approval?

## Intent

The page answers the question a front desk asks all day. The visitor first picks who they are, and
one authorization record is shown the way that person needs it. There is no hero illustration, no
feature grid, no price table and no FAQ: the record, the clocks and the rules are the pitch.

Demo moment: Wednesday 16 December 2026, 10:20, Columbus, Ohio. Priorly, Quillfield Orthopaedics,
every person, patient, request, plan promise and reference number are invented.

## The rule of the design

Every deadline is printed beside whose rule set it, and every role view says what it leaves out.
Keep both when extending the page. A deadline with no rule, or a view that hides fields silently,
breaks the theme.

## Colour

One accent, plum `#5B2A52`: the selected role, buttons, the due day and links. `#8F2A1E` is only for
a clock that ran out or a denial, `#22603F` only for an approval. Status is always written in words;
colour repeats it. All text pairs measure 6.1:1 or better; `#8D7F89` (3.65:1) is for control edges.

## Type

Gentium Book Plus for everything a person reads. Nanum Gothic Coding only for codes: CPT, ICD-10,
citations and reference numbers. Gentium Book Plus digits are tabular but widen in bold, so figures
stay in the regular weight.

## Layout

One column of 960px. Order on every role: header, role switch, question, answer, record, the role's
own section, then three shared sections, then the closing button.

| Role | Record shows | Own section | Shared sections in order |
|---|---|---|---|
| Front desk | Due time, rule, calendar day strip, booking, document names, member ID | Every request by clock | Rules, answers, HIPAA |
| Clinician | Diagnosis, history, the plan's criteria, documents, when to expedite | Waiting on you | Answers, rules, HIPAA |
| Compliance | Access log | Who sees what | HIPAA, rules, answers |

## Elevation, shape, motion

No shadows. Hairlines and one tinted band do the separating. Radius 12px on the record and switch,
8px on buttons, pills for status. Nothing animates.

## Imagery

No photographs, no illustration, no generated images, and no icons. The record is the picture. If a
photograph is ever added, the page has to be judged again: a face beside a diagnosis is not allowed
in this catalog.

## Data

`PLANS` (three clocks) and `REQUESTS` (eight rows) in the page script are the only source. Due time
is receipt plus the plan's hours; time left, late time, weekdays, counts, sort order and the day
strip are computed. Times are built with `Date.UTC`, so the visitor's time zone never moves them.
Order: past its clock, waiting by due time, not sent, denied, approved.

## Rules the copy states, and where each was read (23 December 2026)

| Statement | Source |
|---|---|
| Medicare Advantage: 7 calendar days standard, extension up to 14 days | 42 CFR 422.568(b), eCFR 18 December 2026 |
| 72 hours expedited; a physician's support makes it expedited | 42 CFR 422.572(a), 422.570(c)(2)(ii) |
| Late notice is itself an adverse determination; denials state specific reasons | 42 CFR 422.568(f), (e)(2) |
| Medicaid managed care: 7 calendar days (rating periods from 2026), 72 hours, extensions, late is a denial | 42 CFR 438.210(d), 438.404(c)(5) |
| Ohio: 48 hours urgent, 10 days other, electronic requests, names what is missing, gives a reason; covers Medicaid managed care | Ohio Rev. Code 5160.34(B)(4), read in a copy published by FindLaw |
| Employer plans: 15 days pre-service, one 15 day extension, 72 hours urgent, specific reason | 29 CFR 2560.503-1(f)(2), (g) |
| State insurance law does not treat a self-funded plan as an insurer | 29 U.S.C. 1144(b)(2)(B) |
| 2026 clocks leave out drugs and federally run Marketplace plans | CMS fact sheet on CMS-0057-F |
| Business associate agreement terms | 45 CFR 164.504(e)(2) |
| Breach notice by a business associate within 60 days | 45 CFR 164.410(b) |
| Audit controls; encryption addressable; what addressable means | 45 CFR 164.312(b), (a)(2)(iv), (e)(2)(ii), 164.306(d)(3) |
| Documentation kept 6 years | 45 CFR 164.316(b)(2)(i), 164.530(j)(2) |
| Role-based access | 45 CFR 164.514(d)(2) |
| No certification required, HHS endorses none; no HIPAA retention period for medical records | HHS HIPAA FAQ pages |
| Privacy Rule change published 19 November 2026, effective 19 January 2027 | Federal Register 91 FR 74848 |

Check these again before reusing the copy: rules change. The Ohio text was read in a published copy,
because the state's own site did not answer.

## Decisions

| Decision | Chosen | Rejected |
|---|---|---|
| Shell | Role switch first, one column | Record and list side by side: a third two-column SaaS page on the shelf |
| Plan names | Plan types | Invented insurer names, which can collide with real ones and hide the rule that matters |
| Commercial plan | Self-funded employer plan with ERISA's limit | "No federal clock": employer plans do have one |
| Urgent example on Medicaid | 48 hours, Ohio's limit | 72 hours, the federal figure, which Ohio shortens |
| Visual | The record and tables | Photographs: nothing on this page would be true of one |

## Components

Role switch (three native radios), record head, clock block, calendar day strip, fact list, plan
criteria table, access log, left-out bar, status pills, request list, task list, rule table, button,
sign-in dialog (a demo note: there are no fields and nothing is sent). On the tinted row of the
record in view, the waiting pill turns white.
`components.html` shows them.

## Responsive behaviour

Under 720px: the header links fold into a Menu button, the role names lose their second line, tables
become stacked rows (a request is a small card, the criteria keep Yes or No beside the line), and
the day strip puts weekday over date. No page-level horizontal scroll from 320px up.

## Accessibility

One `h1`, a skip link, landmarks. The role switch is a radio group, so arrow keys work. The answer
line is a polite live region. The day strip is hidden from screen readers and replaced by a sentence.
Tables keep their headers on phones for screen readers. The role is kept in the address
(`#front-desk`, `#clinician`, `#compliance`).

## Do and don't

- Do say whose rule every clock comes from, and take the shorter one when two apply.
- Do keep patients to initials.
- Don't add a certificate badge, a shield, a stethoscope or a success percentage.
- Don't name a real insurer.
- Don't turn the page back into hero, features, price and FAQ.
