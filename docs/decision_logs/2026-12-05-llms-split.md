# llms.txt splits into one index per kind

Date: 2026-12-05
Status: done

## Context

At 100 published items (28 themes, 18 components, 54 assets) /llms.txt reached 30,227 bytes with first-sentence descriptions, over its 30,000-byte limit, so `npm run check` failed. About 250 more items are planned, most of them themes. The design (agent-surface.md section 5) said the fix is to move a section to its own index page.

## Decision

- Every kind always has its own index: `/llms/themes.txt`, `/llms/components.txt` and `/llms/assets.txt`. Each lists all of its kind, one line per item linking the card. Its URL holds whether or not the kind is still inline in /llms.txt.
- /llms.txt lists each kind inline while the whole file fits. When it does not, kinds move out in a fixed order: assets, then components, then themes. A moved kind's section keeps its heading, count and intro, plus one line linking its index.
- Every file has the same 30 KB limit and the same fallback from full descriptions to first sentences.
- `npm run check` asserts that each file fits. Each kind index must list exactly its kind's registry cards. /llms.txt must list a kind completely or link its index, never half of it.

Result today: llms.txt is 21.6 KB, and assets.txt is 15.5 KB.

## Options rejected

- **Raise the limit to 40 or 50 KB.** It buys about 30 items and does not fit the next theme batch. A bigger file also costs every agent that starts here.
- **Move only assets, with no stable kind URLs.** Themes will overflow within the next few batches. With fixed URLs, the skill and the item pages can name them now.
- **Paginate by count (llms-2.txt...).** Agents choose by kind first, so a page that mixes kinds helps nothing.

## Fixed order rather than largest first

Assets are the least likely first pick for an agent building a page. Themes are the most likely, so they stay inline the longest. A fixed order also keeps the file's shape predictable for agents.

## Next limit

When a kind index passes 30 KB with first sentences (themes near 120 items), split that kind by shelf or category. Check fails first, so the split will be deliberate.
