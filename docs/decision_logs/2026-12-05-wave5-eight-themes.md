# Wave 5: eight themes, and the calls the creative direction left to the owner

Date: 2026-12-05. Status: decided by the lead under the owner's standing go-ahead for the batch
(personal blog, news, task and project management, test case management, online shop, point of
sale, AI agent workflow landing, chatbot landing).

## Context

The owner asked for eight new kinds of theme, built with agy and directed by Fable. Fable's
direction (kept out of git at `gitignored/wave5/direction.md`) fixes per theme the brand, the
moment shown, the shell, the one interaction that must work, the palette, the type and the data
invariants, and it lists eight points for the owner. The owner had asked for the work to go ahead
without waiting, so the lead took each point on the evidence in the direction and records it here.

| # | Theme | Backlog | Brand |
|---|---|---|---|
| 1 | Personal blog | T085 | Slow Sand |
| 2 | Local news | T090 | The Dunvarra Dispatch |
| 3 | Issue tracker | T139 | Shunt |
| 4 | Test management | T166 (new) | Shakedown |
| 5 | Grocery store | T114 | Silvermine Greens |
| 6 | Point of sale | T135 | Tillroll |
| 7 | AI agent workflow landing | T010 | Falsework |
| 8 | AI chatbot landing | T167 (new) | Custode |

## Decisions

1. **The online shop is a grocer (T114).** Rejected: a megastore (T118), whose photo test found no
   coherent packshots, and electronics (T111), where every photograph carries a real maker's mark.
2. **Backlog rows bend rather than multiply.** T010 (no-code automation landing) becomes the AI
   agent workflow landing; left open, it would later produce a node-graph twin of Falsework. T139
   keeps its board, as the second view of an issue tracker. T166 (test management) and T167
   (chatbot landing) are new rows, because nothing in the backlog covered them.
3. **Operating system and browser names may appear as plain text** in the test tool (a run on
   "Android 15" is the honest way to describe a test environment). No logos or marks.
4. **The issue tracker has no brand hue.** Actions are ink, one working blue marks links and the
   selected row. Rejected: violet, which is the trade's habit and reads as a Linear copy.
5. **Falsework stays in Minneapolis.** The catalog uses the USA often, but Millrace (T001) took
   Canada in this batch and a construction paperwork product sold to US general contractors is
   the realistic case.
6. **Icons in this batch come from Lucide** (ISC licence), credited in each `design.md`. The
   original line set (A057) is proven on twelve glyphs first and used in a wave 3 theme once it
   holds up; building it before the themes would block them on an unproven set.
7. **Three agy lanes at a time**, in waves of three, three and two. Twins never share a wave
   (tracker and test tool, agents and chatbot, blog and news, POS and grocery), and a wave 2 or 3
   theme starts only after its wave 1 sibling passes the side by side gate. If the subscription
   throttles, two lanes.
8. **No crime, court, death or named person's conduct on the news front page.** An invented
   headline beside a real photograph can say something untrue about a real person or place; the
   demo's news is budgets, harbours, buses, housing, weather, sport and culture, illustrated with
   places, objects and hands.

## Consequences

- The site's wishlist shows T010 and T139 under their new names; T166 and T167 appear as new
  wishes until their themes ship.
- Every theme in the batch ships an `inside` block and a "For ..." line from the start.
- Risks carried: agy throughput with three long lanes is unmeasured; photo supply for flowers,
  jobsites and plant rooms was searched but not judged by eye; brand names were searched once,
  trademark registers were not checked.
