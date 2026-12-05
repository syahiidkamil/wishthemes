# Timeline

A vertical history of events, newest first, grouped by day under a heading, each with an icon, a short
sentence and a time. Long comments fold, runs of automated updates collapse into one line, a filter
narrows it to comments or changes, and earlier history is fetched on request with loading, error and
end-of-history states. It is a list, not a table and not a feed of cards.

**Use it** for the activity on one thing: an account, an order, a ticket, a document, a deployment.

**Do not use it** when:

- The events are not about one subject or have no order that matters. A table or a notification list
  fits better.
- You need a schedule or time axis with duration (a Gantt chart or the week scheduler in this collection).
- You need to post to it. The composer is yours; this component only displays events and has no input
  for new ones.

## Behaviour

**Pattern.** No APG pattern covers a timeline. The nearest is the Feed pattern (`role="feed"`), which this
component does not use: a feed expects an unbounded stream with `aria-setsize` and Page Down navigation,
while this one is a bounded history with a "Show earlier activity" button. It is built from native
semantics instead: an ordered list per day under a heading, the Disclosure pattern for folded runs and
long comments, and a native radio group for the filter.

What must work:

1. Each day is a heading (`h3`: "Today", "Yesterday", then weekday and date) followed by an `ol` of events,
   newest first. Times are `<time datetime>` with the full date in the `title`.
2. Every event has an icon for its type plus a visually hidden type word ("Comment: ", "Payment: "). Colour
   on payment and alert icons is extra, never the only cue.
3. Comments are quoted with a rule; internal notes say so in words and use a dashed rule. A comment longer
   than three lines is cut with Show more (`aria-expanded`, `aria-controls`) and the button appears only
   when the text really is cut.
4. Status and field changes show the old value struck through, an arrow and the new value, and read
   "from X to Y" to a screen reader. Files show the name and size.
5. Two or more automated updates in a row on one day fold into one disclosure button ("3 automated
   updates"), closed by default, opened with Enter or Space, newest first inside.
6. The filter is a radio group (All activity, Comments, Changes). Arrow keys move and select; the list
   regroups by day, the count follows, the change is announced ("Showing 3 comments."). With no match the
   list says what is loaded and offers "Show all activity", which restores the list and focuses the first
   radio. With no events at all the filter is disabled.
7. "Show earlier activity" asks the host for more through a `wt-timeline:more` event. It goes busy at once
   (`aria-busy`, the button stays focusable and says "Loading earlier activity", skeleton rows show where
   the events will land) and ignores a second press. When the host calls `appendEvents`, the new events
   merge in order under the right day, focus moves to the first new event, and the arrival is announced
   with how far back it reaches.
8. Errors are said in words: "Earlier activity could not be loaded. The events above are unchanged." with
   Try again on the same button, which keeps focus where the person was.
9. When the host says it is done, a sentence replaces the button ("That is everything. The history starts
   here.") and the rail ends at the last event.
10. Below 480px of container width the time drops under the sentence, the filter fills the row and every
    target is 44px.

## Anatomy

```
section.wt-tl[data-wt-timeline]         root; container for the 480px query; aria-labelledby or aria-label
├─ .wt-tl__toolbar
│  ├─ fieldset.wt-tl__filter            radios: all / comments / changes (legend "Show" is visually hidden)
│  └─ [data-count]                      "9 events", "3 comments"
├─ [data-feed]                          built by the script
│  └─ div.wt-tl__group × days
│     ├─ h3.wt-tl__heading              "Today" + date
│     └─ ol.wt-tl__list
│        └─ li.wt-tl__item[data-type]   icon · what + time · detail (quote, change, file, text)
│           └─ li.wt-tl__run            a folded run: button + nested ol
├─ .wt-tl__more[data-more]              skeleton, message, button
└─ [data-live]                          visually hidden role="status"
```

Events are objects in a JSON script (or passed to `appendEvents`):

```json
{ "id": "e02", "at": "2026-12-05T14:41:00Z", "type": "status", "actor": "Priya Raman",
  "title": "changed the account status", "from": "Renewal pending", "to": "Renewal in review" }
```

| Field | Meaning |
|---|---|
| `id` | Unique; used for focus and for the cursor sent to the host |
| `at` | ISO 8601 timestamp; the time shown is in the zone of `data-timezone` (default UTC) |
| `type` | `comment`, `status`, `change`, `payment`, `file`, `invoice`, `alert`, `system`; unknown types render as `system` |
| `actor`, `role` | Optional. With an actor the sentence reads "Actor (role) title"; without one it is just the title |
| `title` | The verb phrase, or the whole sentence for events without an actor |
| `text` | A comment body, or a one-line detail for other types |
| `internal` | `true` on a comment for an internal note |
| `from`, `to` | Old and new value for `status` and `change` |
| `file` | `{ "name", "size" }` |

Root attributes: `data-events` (selector of the JSON script), `data-today` (the date that counts as Today,
`YYYY-MM-DD` in the `data-timezone` zone; default is today in that zone), `data-first` (how many to show first; the rest are held back and
meant for the host to send), `data-timezone`, `data-filter`, `data-density` (`compact`), `data-state`
(`loading` or `error`), `data-done`, `data-noun` and `data-noun-plural`.

## States

| State | What shows | How to reach it |
|---|---|---|
| Default | Days, events, count, "Show earlier activity" with a dashed rail stub | Load with events |
| Long comment | Three lines and Show more; Show less when open | Long `text` |
| Folded run | One line "3 automated updates" with a chevron | Two or more `system` events in a row |
| Filtered | Count reads "3 comments"; days regroup | Radios or `setFilter` |
| No match | Message with the number loaded and Show all activity | Filter with no hits |
| Loading earlier | `aria-busy`, skeleton rows, button "Loading earlier activity" | Press the button, or `data-state="loading"` |
| Error | Message with the word "Error", Try again | `setState("error")` or `data-state="error"` |
| End | Sentence instead of the button, rail ends | `appendEvents(..., { done: true })` or `data-done` |
| Empty | "No activity yet", filter disabled | No events |
| Compact | 20px icons, one line of comment | `data-density="compact"` |
| Narrow | Time under the sentence, 44px targets | Container under 480px |

## Tokens it reads

`--wt-bg` (icon ground, buttons), `--wt-surface` (filter hover), `--wt-surface-2` (selected radio,
skeleton), `--wt-text`, `--wt-muted` (roles, dates, system events, times, struck old values),
`--wt-border` (the rail, empty box), `--wt-border-strong` (icon rings, chips, quote rule, buttons),
`--wt-success` (payment icon), `--wt-warning` (alert icon), `--wt-danger` (the word "Error"), `--wt-focus`,
`--wt-radius`, `--wt-radius-sm`, `--wt-font`, `--wt-font-mono` (file names), `--wt-space`, `--wt-duration`.

`--wt-accent` and `--wt-on-accent` are not used: nothing in a history is selected or primary.

## Keyboard

Everything is a native control, so there is no custom key handling.

| Key | Where | Result |
|---|---|---|
| Tab / Shift+Tab | anywhere | Filter (one stop), each Show more and run button, Show earlier activity |
| Left, Right, Up, Down | filter | Native radio group: moves and selects |
| Enter or Space | Show more, run button | Opens or closes; focus stays on the button |
| Enter or Space | Show earlier activity, Try again | Requests more; ignored while loading; focus moves to the first new event |
| Enter or Space | Show all activity | Restores the list; focus moves to the All radio |

## Accessibility notes

- **Structure.** A heading per day and a list per day let screen reader users jump by heading and hear
  "list, 3 items". `<time>` carries a machine date; the visible time is short and the `title` is the full
  date (a tooltip for pointer users only, not relied on).
- **Type is spoken.** The type word precedes each sentence ("Payment: Payment received"), so the icon is
  `aria-hidden` and nothing depends on seeing it.
- **Disclosures.** Show more and the run button use `aria-expanded` and `aria-controls` to the element they
  show; the collapsed run list is `hidden`.
- **Live region.** One polite `role="status"` per timeline. It reports filter results, loading, arrivals
  with how far back they reach, errors and the end of history. It is silent on load.
- **Busy.** `aria-busy` on the root while loading; the skeleton rows are `aria-hidden`; the button uses
  `aria-disabled` rather than `disabled` so it keeps focus.
- **Focus.** After an arrival, focus moves to the first new event (a `li` with `tabindex="-1"`, nearest
  visible parent when it sits inside a folded run) so reading resumes in the right place. After an error
  it stays on the button. It is never pulled from elsewhere on the page.
- **Colour is never alone.** Payment and alert icons add colour to a shape; old values are struck through
  and an arrow separates them; internal notes use a dashed rule and a sentence; errors begin with the word
  "Error".
- **Contrast.** Text pairs pass 4.5:1 in both themes. Icon rings and the quote rule use `--wt-border-strong`
  (3:1 on `--wt-bg`); the rail is decorative.
- **Targets.** Controls are 36px (radios 30px inside a 36px frame); at narrow widths every one is 44px.
- **Reduced motion.** The skeleton stops pulsing, the chevron stops turning, `--wt-duration` is 0.
- **Forced colours.** The rail uses `CanvasText`; the selected radio gets a `Highlight` outline.

## How to lift it into a page

1. Copy the CSS between `/* component: start */` and `/* component: end */` in the `<style>` block.
2. Copy the markup between `<!-- component: start -->` and `<!-- component: end -->`. Keep one `section`
   and change its label. Give the radios a unique `name` per timeline. Replace the events JSON block, or
   drop it and call `setEvents` yourself.
3. Copy the script between `/* component: start */` and `/* component: end */` and load it after the
   markup. It initialises every `[data-wt-timeline]`. Remove the specimen scripts (the clone script and
   the pretend server).
4. Define the Plain Stock tokens on `:root`, or map them to your own, and set `--wt-font: inherit`.
5. Day names and the date format (en-GB), the clock (12 hour) and the sentence parts are at the top of the
   script and in `dayLabel`; change them for your locale.

The script attaches a small API to the root:

```js
const tl = document.querySelector("#activity").wtTimeline;

// The host does the fetching. The component asks, you answer.
document.querySelector("#activity").addEventListener("wt-timeline:more", async (event) => {
  try {
    const page = await fetch(`/api/activity?before=${event.detail.cursor}`).then((r) => r.json());
    tl.appendEvents(page.events, { done: !page.hasMore });
  } catch (error) {
    tl.setState("error");        // the Try again button sends the same event with retry: true
  }
});

tl.setEvents(events, { done: false });   // replace everything
tl.setFilter("comments");
```

`event.detail` is `{ cursor, retry }`: `cursor` is the id of the oldest event shown. The specimen includes
a small pretend server that answers five events at a time after half a second.

## Known limits

- Newest first only. There is no oldest-first mode and no jump to a date.
- Appending older events is supported. Newer events arriving live are not: call `setEvents` with the full list
  (open folds and expanded comments are kept, but focus is not).
- Day grouping uses the zone in `data-timezone` for every viewer; it does not follow each viewer's own zone. An
  event at 23:41 in that zone stays on its own day, and a day after `data-today` is named by its date alone.
- The icons are Tabler Icons (outline, MIT, Copyright (c) 2020-2024 Paweł Kuna). The paths were written into the page
  by hand and not diffed against the package, so check them if you rely on exact artwork.
- Relative times ("3 hours ago") are not shown; the time of day and the day heading carry the information.
- The folded-run rule counts only `system` events directly one after another within a day.
- Clamping uses `-webkit-line-clamp`, which every current browser supports.
- No virtualisation: a few hundred events render fine, a few thousand should be paged on the host side.
- Uses container queries (Chrome and Edge 105, Safari 16, Firefox 110).
