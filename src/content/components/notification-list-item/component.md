# Notification list item

One row of a notification feed. It says who did what to what and when, can show a short preview, can carry
the answer inline (Accept, Decline), flags what is unread, and has a mark-as-read and a remove that can be
undone. The whole row is the link to the thing it is about, with the buttons sitting above it. Comfortable
and compact densities, an Unread view, and groups by day. Plain JavaScript, no dependencies, no network
requests.

## Behaviour

**Pattern:** no APG pattern covers a notification row. It is a list item whose one primary link (the sentence)
is stretched over the whole row with a pseudo-element, and whose other controls are ordinary buttons raised
above it. State changes are spoken through a polite live region (`role="status"`).

**What must work:**

- Each row is an `li.wt-nli` with a `data-id`, in a headed group (`section` + `ul`). The sentence is the link, so
  the row's accessible name is the whole sentence; "Unread. " is added in front of it, visually hidden, while
  the row is unread. The unread dot, the faint tint and the bold names are for sighted users; the text is for
  everyone else.
- Clicking anywhere on the row, including its empty space, follows the link and marks the row read. A middle
  click (new tab) marks it read too. The feed fires `wt-notification-open` with `{ id, href }` and lets the
  browser navigate unless the page prevents the click.
- The envelope button marks the row read or unread; its label always names the row and the action ("Mark as
  read: Piotr Lindqvist mentioned you in Launch plan"). The icon shows the result of pressing it, as mail
  clients do: an open envelope on an unread row (mark as read), a closed one on a read row (mark as unread).
  "Marked as read." or "Marked as unread." is spoken, and focus stays on the button.
  `wt-notification-toggle` fires.
- The X button removes the row: it is replaced in place by "Notification removed." with an Undo button, which
  takes focus. Undo puts the same row back where it was and focuses its link ("Notification restored.").
  After five seconds (`data-wt-nli-undo-ms`) the line goes, and a group left empty is removed with its
  heading. The five seconds only run while nobody is using the line: they stop while it is hovered or has
  focus (Undo takes focus when it appears, so by default the line waits for the person) and start over, in
  full, when the pointer has left and focus is elsewhere. Focus is therefore never on the line when it goes,
  and a focus that was elsewhere is left alone. Events: `wt-notification-remove` at the click,
  `wt-notification-restore` on undo.
- A row can hold an answer (`.wt-nli__cta` with `data-nli-act="accept"` and `"decline"`). Pressing one
  replaces the buttons with the matching sentence (`data-result-accept`, `data-result-decline`), marks the row
  read, speaks the sentence, fires `wt-notification-action` with `{ id, action }` and, if focus was on the
  button, puts it on the row's link. In the Unread view the answered row disappears, so focus goes on to the
  next row that is shown (the previous one if there is none after it, the feed itself if nothing unread is
  left), never into a hidden row.
- Tab order inside a row is the link, then its answer buttons, then the envelope, then the X, then the next row.
  Keyboard focus on the link draws a 2px ring around the whole row.
- `data-wt-nli-filter="unread"` on the feed hides read rows and groups that have none left. If the row that has
  focus is read or answered in that view, focus moves to the next shown row instead of vanishing.
  `data-density="compact"` drops the preview and shrinks the avatar.
- On a fine pointer at 561px and wider the envelope and X are drawn only while the row is hovered or has focus
  inside; they stay in the tab order. On a phone or a coarse pointer they are always drawn, 44px high, under
  the text.
- Every control is one size: 36px high on a fine pointer (Accept, Decline, the two tools, Undo), 44px on a
  phone or coarse pointer. The two tools are one space unit (4px) apart.

## When to use it, and when not

Use it for a feed of things that happened that the person may want to act on or read later: mentions,
comments, shared files, invitations, payments, system messages. It works as a full page, a dropdown panel or a
sidebar.

Do not use it when:

- The message needs attention now and has no later. That is a toast or a banner; this row is what is left
  behind.
- Every row would carry several actions. Two buttons and the link are the limit; more belongs in a menu on the
  destination page.
- The row has nowhere to go. A row with no page to open is a log line; drop the link styling and the
  hover tint, or show it in a different component.
- Rows arrive faster than anyone could read them. Group them ("12 new comments on Launch plan") before they
  reach this component.

## Anatomy

```
div.wt-nli-feed[role=region][aria-label][data-wt-nli-feed][data-density][data-wt-nli-filter]
  div.wt-sr[role=status][data-wt-nli-status]
  section.wt-nli-group[aria-labelledby] > h2.wt-nli-group__title + ul.wt-nli-list
    li.wt-nli[data-id][data-type][data-unread]
      div.wt-nli__lead > .wt-nli__avatar (initials) + .wt-nli__kind (small type icon)       or .wt-nli__symbol (system icon)
      div.wt-nli__body
        p.wt-nli__title > a.wt-nli__link > .wt-sr[data-wt-nli-flag] + the sentence (names in <strong>)
        p.wt-nli__preview          p.wt-nli__meta > time[datetime][title]
        div.wt-nli__cta[data-result-accept][data-result-decline] > button[data-nli-act]*
      div.wt-nli__tools > button.wt-nli__tool[data-nli-toggle] + button.wt-nli__tool[data-nli-remove]
template[data-wt-nli-removed] > li.wt-nli-removed > p + button[data-nli-undo]
```

`data-type` (`mention`, `invite`, `file`, `comment`, `payment`, `alert`) only sets the colour of the type icon;
the icon shape and the sentence say what it is.

## States

| State | How it looks | How it is exposed |
|---|---|---|
| Unread | Dot in the margin, faint accent tint, sentence in full colour | `data-unread`; hidden "Unread. " |
| Read | No dot or tint; sentence muted, names still bold | Label "Mark as unread: ..." |
| Hover | Grey fill; envelope and X appear on a wide screen | `:hover`, `:focus-within` |
| Keyboard focus | 2px ring around the whole row | `:focus-visible` on the link |
| With an answer | Accept and Decline under the meta line | `.wt-nli__cta` |
| Answered | The chosen sentence in bold; row read | `data-answered` |
| System message | Icon in a disc instead of initials | `.wt-nli__symbol` |
| Compact | One title line, no preview, 28px avatar | `data-density="compact"` |
| Removed | A line with "Notification removed." and Undo | `.wt-nli-removed` |
| Unread view | Read rows and empty groups hidden | `data-wt-nli-filter="unread"` |
| Narrow, touch | Tools always drawn, 44px, under the text | Media query |
| Reduced motion | The hover fade and the tools' fade are off | `prefers-reduced-motion` |

## Tokens it reads

`--wt-bg`, `--wt-surface`, `--wt-surface-2` (hover, avatar), `--wt-text`, `--wt-muted`, `--wt-border`,
`--wt-border-strong`, `--wt-accent` (dot, tint, answer button, mention and invite icons), `--wt-on-accent`,
`--wt-success`, `--wt-warning`, `--wt-focus`, `--wt-radius`, `--wt-radius-sm`, `--wt-font`, `--wt-font-mono`,
`--wt-space`, `--wt-duration`. The unread tint is 7% accent over the page colour. The second answer button's
border uses `--wt-border-strong`, which stays above 3:1 on the tinted row.

Contrast was measured on the rendered page in both themes (light / dark): unread sentence and bold names 15.6 /
13.6; preview and meta (muted, 12px) on an unread row 5.5 / 6.7, on a hovered unread row 4.6 / 5.1; read sentence
6.0 / 7.5 and names 17.2 / 15.3; initials on the avatar 14.5 / 11.8; unread dot 5.5 / 7.2; type icons on their
discs 4.9 to 6.1 / 8.1 to 8.4; answer button 6.1 / 7.9; second answer button 17.2 / 15.3 with its edge 3.4 / 3.7;
envelope and X 5.5 / 6.7 (5.1 / 5.8 hovered); group headings 6.0 / 7.5; Undo link 5.6 / 7.2; focus ring 5.5 to 6.1 / 7.2
to 8.1.

## Keyboard

| Key | Where | What happens |
|---|---|---|
| Tab, Shift + Tab | Feed | Link, answer buttons, envelope, X, then the next row |
| Enter | Row link | Opens it and marks it read |
| Enter, Space | Envelope | Marks read or unread |
| Enter, Space | X | Removes; focus goes to Undo |
| Enter, Space | Undo | Restores the row; focus on its link |
| Enter, Space | Accept, Decline | Answers; focus on the row's link |

## Accessibility notes

- **One link, one name.** Because the sentence is the link, a screen reader announces "link, Piotr Lindqvist
  mentioned you in Launch plan" once, not a link and then loose text. The stretched pseudo-element is not
  exposed; it only widens the click target.
- **Buttons above the link, not inside it.** Interactive controls nested in a link are invalid and unreliable;
  the buttons are siblings, raised with `z-index`, so a click on one never opens the row.
- **Unread is text.** The dot and tint are cues for sighted people; the hidden "Unread. " is the same fact for a
  screen reader, and it disappears when the row is read.
- **Focus never falls.** Undo takes focus when its row is removed and the line waits while it has focus, so it
  cannot disappear under the person; reading or answering a row in the Unread view moves focus to the next
  shown row; answering in the full list moves it to the row's link.
- **Time to react.** The Undo line is a timed message. It is paused while hovered or focused, and when it
  restarts it gets the full time again (WCAG 2.2.1, Timing Adjustable). A screen reader user who has heard
  "Undo is available" is not racing a clock.
- **Quiet but reachable.** Hiding the envelope and X until hover is done with opacity, so they stay focusable
  and focus makes them appear.
- **Time.** `<time>` carries the machine value and the exact moment in its title; the visible text is relative.
- **Touch.** 44px targets at 560px and below and on coarse pointers; the tools sit under the text so a long
  sentence is not squeezed.

## Using it

```js
const feed = document.getElementById("feed");

feed.addEventListener("wt-notification-open", (e) => markReadOnServer(e.detail.id));
feed.addEventListener("wt-notification-toggle", (e) => setReadOnServer(e.detail.id, e.detail.read));
feed.addEventListener("wt-notification-remove", (e) => deleteOnServer(e.detail.id));    // optimistic; undo fires restore
feed.addEventListener("wt-notification-restore", (e) => undeleteOnServer(e.detail.id));
feed.addEventListener("wt-notification-action", (e) => answerOnServer(e.detail.id, e.detail.action));

feed.wtNotifications.markAllRead();   // returns how many changed
feed.wtNotifications.unread;          // a count, for a badge
```

Render rows on the server or from your data in the same markup; the script reads the DOM, so a row you
append later is handled too (it is wired by delegation), but its labels are only set at load, so render them
yourself or reload.

## Lifting it into a page

1. Copy the first `<style>` block between `/* component: start */` and `/* component: end */`; it starts with
   the tokens (delete them if your page defines `--wt-*` already).
2. Copy the feed markup and the removed-line template (Tabler icons, MIT; keep the comment). Write one row per
   notification in the same shape, with a unique `data-id`, and keep the sentence, the hidden flag and the
   `<time>` as shown.
3. Copy the behaviour `<script>` between the component fences. It wires every `[data-wt-nli-feed]` on load and
   defines no globals.
4. Persist what the events report; the feed keeps no data of its own.

## Known limits

- The removal is optimistic and the Undo line goes after five seconds once the pointer and focus have left it.
  A person who looks away without leaving focus on it keeps the line for as long as focus stays; one who tabs
  away has five seconds. Keep deleted notifications recoverable on your side if that matters.
- Labels on the envelope and X, and the hidden "Unread." text, are set when the page loads and when a row changes
  state. Rows added to the DOM later need the same attributes from your own rendering.
- "12 min ago" is static text from your markup; the component does not refresh relative times.
- The row has one link. A row that should open different places for different parts of its sentence is not
  supported.
- No grouping, paging or virtualised rendering: a feed of thousands of rows needs those from outside.
- Tested in Chromium with scripted pointer (including a middle click), keyboard and 360px checks. Not tested
  in Safari or Firefox, or with a screen reader by hand, so how a given reader voices the link name, the
  hidden flag and the live status is unverified.
