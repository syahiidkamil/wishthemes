# Falsework (T010): an AI agent landing built on one approval card

Date: 2026-12-05. Status: published.

## Context

T010 asks for an AI agent workflow landing page. The genre usually shows a node graph over a gradient. The buyer here is a project engineer at a mid-size general contractor, and their worry is what the agent sends out under their name. So the page is built around the moment the agent stops.

## Decision

- **Full-bleed photograph under a concrete header** (from Fieldwire's hero, changed): the trade sells on jobsite photography, and a header on concrete keeps the ink button and the nav at full contrast instead of white over a busy sky.
- **The card, not a node graph**: the visitor's worry is what gets sent; a card stopped at "Needs approval" answers it in the first view, where a graph would only show that steps exist.
- **The builder as a column of cards** (from Gumloop's step column, changed): a column reads like a checklist, which is how a project engineer already thinks about a submittal; the stop rule makes the page's one idea enforceable, not just stated.
- **Templates named by the paperwork** (from Zapier Agents' gallery, changed): the reader searches by document, not by capability.
- **Example chips above the builder** (from Lindy, moved out of the hero): the first view stays on one object.
- **Pricing per active project**: contractors budget per job, and a project's paperwork volume is predictable, so the overage is per document.

## Gate

The Opus gate returned FIX with three items, and all three are fixed:

- The log ran out of order: the decision came before the run. The run is now Monday afternoon and the decision Tuesday morning, and an invariant checks the order.
- The card's line count did not add up: 8 lines were shown against 10 claimed. A computed clean row now covers the matching lines inside sections that also have a deviation, and a new invariant checks that the rows sum to the "lines checked" header. The old page fails it.
- The copy said "data centre" on a US product. It now says "data center".

In What's inside, the part "Submittal 08 71 00-003" became "Submittal". The page writes the number from its data with script, and the catalog check needs each part name as literal page text.
