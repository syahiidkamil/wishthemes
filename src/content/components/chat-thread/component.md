# Chat thread

A conversation as bubbles, with a composer. Messages are grouped by sender, days have headings, an unread
divider marks where you stopped reading, delivery state is a word with an icon under the bubble, a typing
line shows when the other person writes, a button offers the jump when new messages arrive out of view,
and Enter sends. The component owns what is on screen; your page owns the network, the history and the
meaning of "delivered".

**Use it** for a support chat, a message thread between two or a few people, or the comment stream of a
live session: a list that grows at the bottom and is read from the bottom.

**Do not use it** when:

- Messages are threaded replies or long posts with titles. Use a comment thread.
- You need rich content: attachments, reactions, voice notes, message editing. This is text and links.
- The list is a feed read from the top (an activity log). Use a feed.

## Behaviour

Pattern: no APG pattern for chat. The message list is an ARIA `log` (a polite live region that announces
additions) which is also a keyboard-focusable scroll box. The **Feed** pattern fits history that loads in
pages, and Load earlier messages follows it.

What must work:

- Group messages by sender within five minutes: the name once, the time once, tighter spacing and flatter
  corners inside the group. A new day starts with a heading ("Yesterday", "Today", or the weekday and date).
- An unread divider ("2 new messages") sits before the first unread message, from `data-unread-from`.
- Mine are on the right on the accent, theirs on the left on a grey ground. Time and delivery state sit
  under the bubble, outside the colour, so every pair of colours is the plain token pair.
- Delivery state for my messages: Sending, Sent, Delivered, Read, Not sent. The state line appears under my
  latest message and under any that are sending or failed. A failed one offers Retry and Delete.
- Typing line: "Hannah is typing" with three dots, a polite status outside the log.
- New messages: at the bottom, the thread stays at the bottom; scrolled up, it stays put and a button says
  "2 new messages". Your own message always scrolls to the end.
- Composer: Enter sends, Shift+Enter makes a new line, Enter while an input method is composing does
  neither. Send is off for empty or blank text. The box grows to six lines and scrolls after that. A counter
  shows when 100 characters are left, and the limit is 1000.
- Web addresses (http and https only) become links that open in a new tab with `noopener noreferrer`.
  Anything else, including typed markup and `javascript:`, stays text.
- Load earlier messages marks itself busy, fires an event, and `prepend()` puts the history above without
  moving what you are reading.
- Whole-thread states: loading, error with Try again, empty, and closed with the reason in place of the
  composer. An offline banner is a status.

## Anatomy

```
.wt-chat[data-wt-chat][data-label][data-source][data-state][data-older][data-unread-from]
├─ p.wt-chat__banner[role=status]                          offline, hidden
├─ .wt-chat__stage
│  ├─ .wt-chat__log[role=log][aria-label][tabindex=0]
│  │  ├─ button.wt-chat__older                              Load earlier messages
│  │  └─ ol.wt-chat__list
│  │     ├─ li[data-sep] (day or unread divider), li.wt-chat__sys (system line)
│  │     └─ li.wt-chat__msg[data-id][data-from=me|them][data-first][data-last]
│  │        ├─ span.wt-chat__sr "Hannah Brightwell, 16:04: "      read by assistive technology
│  │        ├─ p.wt-chat__who[aria-hidden], p.wt-chat__bubble
│  │        └─ div.wt-chat__meta > time, span.wt-chat__state, button.wt-chat__act x2 (failed only)
│  ├─ .wt-chat__state-box                                   loading, error or empty
│  └─ button.wt-chat__jump                                  "2 new messages"
├─ p.wt-chat__typing[role=status]
├─ form.wt-chat__composer > label.sr + textarea.wt-chat__input + button.wt-chat__send
├─ p.wt-chat__closed
└─ [role=status]                                            visually hidden
```

Messages are `{ id, from: "me" | "them" | "system", name?, text, at, status? }` with `at` an ISO time and
`status` one of `sending`, `sent`, `delivered`, `read`, `failed`. `data-source` is the selector of a JSON
script with an array of them.

Root attributes: `data-label` (names the log), `data-time-zone` (default: the visitor's), `data-locale`,
`data-state` (`ready`, `loading`, `error`, `closed`), `data-closed-text`, `data-older` (show the Load
earlier button), `data-unread-from` (a message id), `data-now` (an ISO time for "Today" and "Yesterday", for
tests and demos). `--wt-chat-height` sets the height (34rem by default).

## States

| State | What shows | How to reach it |
|---|---|---|
| Conversation | Bubbles, headings, delivery line | Messages |
| Sending, Sent, Delivered, Read | A word and an icon under my latest bubble | `status` |
| Not sent | Danger-coloured line, Retry and Delete | `status: "failed"` |
| Typing | "Hannah is typing" and dots | `setTyping("Hannah")` |
| Unread divider | "2 new messages" before the first one | `data-unread-from` |
| Scrolled up, news | Jump button with the count | A message arrives out of view |
| Loading earlier | Button busy, history above on `prepend` | Load earlier messages |
| Offline | Banner "Offline. Messages send when you are back." | `setConnection(false)` |
| Loading, error, empty, closed | Placeholders; message and Try again; invitation; reason | `setState` |
| Long content | Wrapping, breaking, markup as text | Long messages |
| Narrow | 88% bubbles, a 16px box, 44px controls | Container under 480px |

## Tokens it reads

`--wt-bg`, `--wt-surface` (banner, closed notice, disabled box), `--wt-surface-2` (their bubbles,
placeholders, disabled Send), `--wt-text`, `--wt-muted` (names, times, counter, typing), `--wt-border`,
`--wt-border-strong` (box and buttons), `--wt-accent` and `--wt-on-accent` (my bubbles, Send, the jump
button, links in their bubbles, the unread rule), `--wt-danger` (Not sent, over the limit, the error
title), `--wt-focus`, `--wt-radius`, `--wt-radius-sm`, `--wt-font`, `--wt-space`, `--wt-duration`. The
jump button's shadow is mixed from `--wt-text`.

## Keyboard

| Key | Where | Result |
|---|---|---|
| Tab | Page | The thread (it scrolls), Load earlier, then Retry and Delete on any failed message, the box, Send |
| Up, Down, Page Up, Page Down, Home, End | The thread, when focused | Scroll it |
| Enter | The box | Sends |
| Shift+Enter | The box | New line |
| Enter or Space | Send, Retry, Delete, Jump, Load earlier, Try again | Activates it |
| Jump | | Moves focus to the box |

## Accessibility notes

- **The log.** `role="log"` with a name, `aria-relevant="additions"` and `tabindex="0"`, so a keyboard user can
  scroll it. Each message begins with a visually hidden "Hannah Brightwell, 16:04:", so a message heard on
  its own says who and when; the visible name is `aria-hidden` so it is not read twice.
- **No flood on load.** The history and any `prepend` happen with `aria-live="off"` on the log and the
  live behaviour restored a frame later, so a screen reader is not asked to read two hundred messages.
  Layout changes (grouping, state lines) are made the same way. Only a genuinely new message is announced.
- **Typing and offline** are separate polite statuses outside the log, so they do not mix with messages.
- **State without colour.** Delivery states are words with icons; Not sent is also danger-coloured, and has
  its own buttons.
- **Composer.** A visible placeholder and a real, visually hidden label ("Message"). The box is 16px on
  narrow containers so iOS does not zoom. Send is disabled when empty.
- **Retry and Delete** carry the message start in their name ("Retry sending: This one fails").
- **Contrast.** Text on the accent is `--wt-on-accent` only, and passes 4.5:1; links in their bubbles are
  `--wt-accent` on `--wt-surface-2`, and pass. Times, names and states use `--wt-muted` on `--wt-bg`.
- **Targets.** Buttons are 36 to 40px; under 480px of container width they are 44px.
- **Reduced motion.** `--wt-duration` is 0, the typing dots and loading placeholders stand still, and the
  scroll to the end is instant.

## How to lift it into a page

1. Copy the CSS between `/* component: start */` and `/* component: end */`.
2. Copy the markup between `<!-- component: start -->` and `<!-- component: end -->`: one root `div`, and a
   JSON script if you want the first page of history inline.
3. Copy the script between its `component: start` and `component: end`. It starts every `[data-wt-chat]`.
   Remove the specimen-only scripts, the demo controls and the fake server.
4. Map the tokens to yours; `--wt-font: inherit` takes the host typeface.
5. Wire your network to the events and methods:

```js
const chat = document.querySelector("#support").wtChat;
chat.root.addEventListener("wt-chat:send", async ({ detail }) => {
  try { await api.send(detail.text); chat.setStatus(detail.id, "sent"); }
  catch { chat.setStatus(detail.id, "failed"); }
});
socket.onmessage = (e) => chat.append(JSON.parse(e.data));        // announced once
```

Methods: `setMessages(list, { unreadFrom })`, `append(message)`, `prepend(list)`, `setStatus(id, status)`,
`remove(id)`, `setTyping(name or null)`, `setConnection(boolean)`, `setState(state)`, `toBottom()`.
Events (bubbling from the root): `wt-chat:send` (`id`, `text`), `wt-chat:retry` (`id`), `wt-chat:delete`
(`id`), `wt-chat:older` (`before`), `wt-chat:reload`.

## Known limits

- The component never talks to a network. A message it sends is only "Sending" until your code says
  otherwise, and it is not restored after a reload; keep drafts and unsent messages yourself.
- Groups are recomputed over the whole conversation on each change, which is fine for a few hundred
  messages. For a thousand, load pages with Load earlier and drop what has scrolled far away.
- No editing, deleting for everyone, replies to a message, reactions, attachments, read receipts per person
  or mentions. Delivery state is for my messages only.
- Times use `Intl.DateTimeFormat` with 24-hour display; set `data-locale` and `data-time-zone` for others.
- Link detection is deliberately small: http and https addresses, trailing punctuation left out.
- Typing is shown for one name at a time.
- Not verified on a screen reader or a real phone; the suppression of announcements is tested through the
  attribute, not by listening. Verified in Chromium.
