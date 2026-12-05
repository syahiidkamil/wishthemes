# Activity feed

A reverse-chronological list of what happened: comments, status changes, assignments, file uploads and
deployments, each with who did it, what it was about and when. It follows the WAI-ARIA feed pattern, so people
who use a keyboard or a screen reader can move through it entry by entry and load more history as they go.

**Use it** for an audit trail or a project stream that people skim from the top, where entries are
self-contained and the list can be long.

**Do not use it** when:

- The entries are a conversation people reply to. That is a comment thread, with its own composer and
  nesting.
- The list is a handful of fixed steps with states. That is a timeline or a stepper.
- The data is a table people sort and filter by column. Use the sortable data table.
- Order matters less than relevance (search results, recommendations). Use a plain list or pagination.

## Behaviour

Pattern: WAI-ARIA Authoring Practices, Feed.

What must work:

- A `role="feed"` named by its heading, holding only `article` elements. `aria-busy="true"` while content is
  being added, `false` at rest.
- Every article is focusable (`tabindex="0"`), is named by its title line (`aria-labelledby`), is described
  by its comment, deployment result and file list (`aria-describedby`), and carries `aria-posinset`. While
  more history may exist `aria-setsize` is `-1`; when the end is reached it becomes the real total on every
  article.
- Page Down moves focus to the next article and Page Up to the previous one, from the article or from a link
  inside it. Page Down on the last article asks for more history, then lands on the first new entry. Control+End
  moves to the first focusable thing after the feed, and Control+Home to the one before it.
- Earlier history loads on a button or on Page Down, never by surprise. New entries that arrive while someone
  reads wait behind a "2 new updates" button, so the list does not move under them.
- New entries say "New" in words as well as carrying an accent bar.
- Loading (skeleton entries hidden from assistive technology, a line for screen readers), empty, failed
  first load, failed load of more history with Try again, and the end of the history.
- Times: "18 min ago", "Today, 09:14", "Yesterday, 17:30", "Thu 3 Dec, 15:10", with the full date in a title
  and a machine-readable `datetime`.

## Anatomy

```
section.wt-feed[data-wt-feed]           container for the 480px query
│   data-title="Project activity"       becomes the heading that names the feed
│   data-source="#id"                   a JSON script with the first page of entries
│   data-more="true"                    more history exists (leave off when the list is complete)
│   data-done="true"                    this is the whole history
│   data-state="loading|empty|error"    start in a state
│   data-now="2026-12-05T11:00:00"      the clock for relative times (the browser's own if left off)
├─ div.wt-feed__head > h3 + .wt-feed__count
├─ div.wt-feed__pending > button         "2 new updates"; hidden when there is nothing waiting
├─ div.wt-feed__list[role=feed]
│  └─ article.wt-feed__item[tabindex=0]
│     ├─ span.wt-feed__avatar            initials, aria-hidden
│     └─ div.wt-feed__main
│        ├─ p.wt-feed__line               actor, action, linked target, suffix
│        ├─ p.wt-feed__outcome            deployment result, in words
│        ├─ blockquote.wt-feed__body      a comment
│        ├─ ul.wt-feed__files             attachments
│        └─ p.wt-feed__meta               time and "New"
├─ div.wt-feed__foot                      Show earlier activity, Try again, or the closing note
└─ div.wt-feed__sr[role=status]
```

An entry is a plain object: `{ id, at, actor, action, target, href, suffix, outcome, failed, body, files:
[{ name, size }], new }`. `id` must be unique. `at` is an ISO date and time. Everything is set with
`textContent`.

## States

| State | What shows | How to reach it |
|---|---|---|
| Default | Entries with initials, a title line, optional comment, files and a time | A first page of data |
| New | A 2px accent bar and the word "New" after the time | `new: true` |
| Loading first page | Three skeleton entries, `aria-busy`, a hidden "Loading activity." | `data-state="loading"` |
| Loading more | The same skeletons under the entries, the button hidden | `requestMore()` |
| Empty | A message saying what will appear | `data-state="empty"`, or no entries |
| Error, first page | A red message and Try again | `data-state="error"` |
| Error, more history | The entries stay; a red message and Try again under them | `fail()` |
| End of history | "You are up to date. This is the start of the history." | `append(..., { done: true })` |
| New waiting | A sticky "2 new updates" button above the list | `queueNew()` |
| Failed deployment | "Failed." and the reason in red | `failed: true` |
| Narrow | 32px avatars, tighter rows, 44px buttons | Container under 480px |

## Tokens it reads

`--wt-bg`, `--wt-surface` (file chips), `--wt-surface-2` (avatars, skeleton bars, button hover), `--wt-text`,
`--wt-muted` (times, counts, notes, file sizes), `--wt-border`, `--wt-border-strong` (button borders, link
underlines), `--wt-accent` and `--wt-on-accent` (the New bar and word, the new-updates button), `--wt-danger`
(failure text), `--wt-focus`, `--wt-radius`, `--wt-radius-sm`, `--wt-font`, `--wt-space`, `--wt-duration`.

It reads nothing else. `--wt-success` and `--wt-warning` are not used: a successful deployment says so in
words and stays quiet.

## Keyboard

| Key | Where | Result |
|---|---|---|
| Tab / Shift+Tab | anywhere | The new-updates button, each article, each link inside an article, Show earlier activity |
| Page Down | article, or a link inside it | Next article. On the last one, loads earlier history, then focuses the first new entry. Leaves the feed when it is finished |
| Page Up | article, or a link inside it | Previous article. On the first one, leaves the feed backwards |
| Control+End | in the feed | Focus the first focusable element after the feed |
| Control+Home | in the feed | Focus the first focusable element before the feed |
| Enter or Space | buttons | Show earlier activity, Try again, show new updates (focus goes to the first new entry) |

Page Down and Page Up are left alone when focus is in a form field or anywhere outside an article.

## Accessibility notes

- **Feed pattern.** `role="feed"` with `aria-labelledby`, `article` children with `aria-labelledby`,
  `aria-describedby`, `aria-posinset` and `aria-setsize`. Positions are renumbered when entries are added at
  either end. Only articles sit directly in the feed, so the "New" banner, the buttons and the notes are
  outside it.
- **Busy.** `aria-busy="true"` while more history loads. The skeleton entries are `aria-hidden`.
- **Live region.** One polite `role="status"`: "Loading earlier activity.", "8 earlier updates loaded.",
  "Earlier activity could not be loaded.", "2 new updates available.", "2 new updates shown." It stays
  quiet on page load.
- **Focus.** Articles keep their element for as long as they are in the feed, so adding entries at either end
  does not rebuild the one someone is reading. After a load, focus goes to the first new entry; after a
  failure, to Try again; after retrying the first page, to the heading.
- **Sticky headers.** If your page has a fixed header, set `scroll-margin-block` on `.wt-feed__item` to its
  height, or a focused article will hide under it. The default is 16px.
- **Colour is never alone.** New is a word, failure is "Failed." plus the reason, and an upload lists its
  files in text.
- **Links.** Underlined, so they are distinguishable without colour, and in `--wt-text`.
- **Contrast.** Times and notes (`--wt-muted` on `--wt-bg`) 6.0:1 in light and 7.5:1 in dark; failure text
  (`--wt-danger` on `--wt-bg`) 6.5:1 and 7.2:1; "New" (`--wt-accent` on `--wt-bg`) 6.1:1 and 8.1:1; the
  new-updates button (`--wt-on-accent` on `--wt-accent`) 6.1:1 and 7.9:1.
- **Targets.** Buttons are 36px high and 44px in a container under 480px.
- **Reduced motion.** `--wt-duration` drops to 0 and the skeleton stops pulsing.

## How to lift it into a page

1. Copy the CSS between `/* component: start */` and `/* component: end */` in the `<style>` block.
2. Copy the one `section` between `<!-- component: start -->` and `<!-- component: end -->` and set its
   attributes. Add a JSON script with the first page (`data-source`), or call `setItems` yourself.
3. Copy the script between `/* component: start */` and `/* component: end */`. It starts every
   `[data-wt-feed]` and keeps the instance on the element as `el.wtFeed`.
4. Define the Plain Stock tokens on `:root`, or map them to yours, and set `--wt-font: inherit`.
5. Answer the feed's requests (the specimen's script shows a fake server):

```js
const feed = document.querySelector("#project-feed").wtFeed;
let cursor = null;

feed.root.addEventListener("wt-feed:loadmore", async () => {
  try {
    const page = await fetch(`/api/activity?before=${cursor ?? ""}`).then((r) => r.json());
    cursor = page.next;
    feed.append(page.items, { done: !page.next });
  } catch {
    feed.fail();                       // shows Try again; the entries already loaded stay
  }
});

socket.onmessage = (e) => feed.queueNew([JSON.parse(e.data)]);   // waits behind "1 new update"
```

Events, bubbling from the root: `wt-feed:loadmore` (`detail.count` is how many entries are loaded) and
`wt-feed:retry` (Try again after a failed first page; load and call `setItems`). Methods: `setItems`,
`append`, `fail`, `queueNew`, `showQueued`, `setState`, `requestMore`.

## Known limits

- Relative times are worked out when an entry is created and do not tick. Rebuild or call `setItems` to
  refresh them, or set `data-now` for a fixed clock.
- No grouping by day. A feed role may contain only articles, so day headings would have to live inside an
  article; the times carry the day instead.
- No filters, reactions, replies or unread counts across visits. "New" is whatever your data marks.
- The keyboard model needs focus inside an article. In browsers where Page Down is bound to scrolling by
  another extension or setting, it will be intercepted by the feed only while focus is in an article.
- Entries are plain text. If a comment needs formatting, render sanitised HTML into `.wt-feed__body` yourself.
- Uses container queries (Chrome and Edge 105, Safari 16, Firefox 110).
