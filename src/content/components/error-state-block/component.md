# Error-state block

What a screen, a region or a single action shows when something went wrong. Six ready errors (not found, no
access, server, offline, rate limit, maintenance) in a page size and a section size, and a compact inline
one. Each says what happened, whether it is the person's doing, what is safe, and what to do next. The retry
button shows its progress, a rate limit counts down, an offline error retries by itself when the connection
comes back, and technical details can be copied for support. Plain JavaScript, no dependencies, no network
requests.

## Behaviour

**Pattern:** no APG pattern covers an error screen. The closest are the WAI-ARIA Alert pattern and live
regions for an error that appears on its own (the inline size is `role="alert"`), and, for a block that
replaces a screen or a region, the standard practice of moving focus to its heading so a screen reader is
taken to what happened. Details use the native `<details>` disclosure.

**What must work:**

- A block added to the page after load (a clone of one of the templates) is wired up automatically. If it has
  `data-wt-err-autofocus`, its heading takes focus (the heading has `tabindex="-1"`); a block that was in the
  page at load never steals focus. Page and section blocks are `<section>` regions named by their heading;
  the inline block is a `div role="alert"` with no heading and does not take focus.
- Not found and no access have no retry; they offer ways forward as links and, for no access, a request that
  answers in the note and the live region. The page sends it once: the button then reads "Request sent" and is
  `aria-disabled`, so a second press does nothing.
- Retry (`[data-wt-err-retry]`): sets the block to busy (`data-busy="true"`, spinner, label "Trying again",
  `aria-disabled`), fires `wt-error-retry` with `{ attempt, via }`, and says "Trying again." through a hidden
  live region. While busy, pressing it again, with the mouse or Enter, does nothing. The button stays focusable
  and keeps focus. The host app does the work and calls `block.wtError.settle({ ok, message })`: on failure the
  note shows, and the live region says, "Still not working after 1 try." (or the app's own message) and the button is back; on
  success the app removes or replaces the block and puts focus on the new screen's heading.
- Rate limit (`data-wt-err-countdown="6"`): the retry is unavailable and the time left is shown as
  "Available in 0:06" (hidden from screen readers). The live region speaks once at the start, in words and with
  only what is new ("You can try again in 6 seconds."; the heading was read when focus landed on it), and once
  when the wait is over ("You can try again now."), never every second.
- Offline (`data-wt-err-auto`): when the browser's `online` event fires, it retries by itself (`via:
  "online"`) and says "Connection restored. Trying again." once (the note shows the same words; the generic "Trying again."
  is not spoken on top). An online event while a retry is running is ignored, and once the block has left the
  page it no longer reacts.
- Technical details are closed by default. "Copy details" writes the title and every name and value to the
  clipboard and says "Details copied."; if the clipboard is blocked it selects the text and says to press
  Ctrl+C or Cmd+C. The summary has a drawn chevron that turns when the details open, so the disclosure is
  visible at every size.
- Long values (a request id) wrap rather than widen the page. At 560px and below, targets are 44px high and
  section blocks stack.

## When to use it, and when not

Use it when a request failed, a page is missing or off limits, or the service is not available, and the person
needs to know what to do. Match the size to what failed: the page when the whole screen is lost, a section
when one region failed and the rest works, inline when one action failed.

Do not use it when:

- Nothing is wrong but there is nothing to show. That is an empty state (see the empty-state block), not an
  error. Do not dress it as one.
- A field has invalid input. Put the message next to the field and tie it to it with `aria-describedby`.
- You can recover without asking. Retry quietly in the background and tell the person only if it keeps failing.
- It would blame the person. "Something went wrong on our side" is true of a 500; "You entered invalid data" is
  not an error screen.

## Anatomy

```
section.wt-err[data-variant][data-size=page|section][data-wt-err][aria-labelledby]       or div.wt-err[role=alert] for inline
  span.wt-err__icon [aria-hidden]                       Tabler icon on a disc
  div.wt-err__body
    div.wt-err__main   p.wt-err__code   h2.wt-err__title[tabindex=-1]   p.wt-err__text
    p.wt-err__note                                       plain text: failures, countdown start and end, "details copied"
    div.wt-err__actions   button[data-wt-err-retry] > .wt-err__spin + .wt-err__label     a.wt-err__btn   span.wt-err__timer[aria-hidden]
    details.wt-err__details[data-wt-err-details] > summary + .wt-err__box > dl.wt-err__dl + button[data-wt-err-copy]
  span.wt-sr[role=status]                               added by the script: the one live region, hidden but rendered
```

`data-variant` only sets the icon colour: danger for a server error, warning for no access and rate limit,
accent for maintenance, muted for the rest. The words and the icon carry the meaning; colour is never the only
cue.

## States

| State | How it looks | How it is exposed |
|---|---|---|
| Page, section, inline | Centred and tall; a card with a 48px icon; a row with a coloured edge | `data-size` |
| Idle | Primary button "Try again" | `data-busy="false"` |
| Busy | Grey button with a spinner and "Trying again" | `data-busy="true"`, `aria-disabled`, hidden status |
| Failed again | Note under the text, button back | Note text; spoken by the live region |
| Counting down | Grey button, "Available in 0:24" beside it | `aria-disabled`; live region at start and end |
| Details open | Names, values and a Copy button in a box | Native `<details open>` |
| Copied, copy blocked | "Details copied." or the text selected with instructions | Note text; live region |
| Reduced motion | Spinner still, label still says "Trying again" | `prefers-reduced-motion` |
| Narrow, touch | 44px buttons, stacked section, full-width actions | Media query |

## Tokens it reads

`--wt-bg`, `--wt-surface` (icon disc, inline block, details box), `--wt-surface-2` (hover, unavailable button),
`--wt-text`, `--wt-muted`, `--wt-border`, `--wt-border-strong`, `--wt-accent`, `--wt-on-accent`,
`--wt-danger`, `--wt-warning`, `--wt-focus`, `--wt-radius`, `--wt-radius-sm`, `--wt-font`, `--wt-font-mono`,
`--wt-space`, `--wt-duration`. Button borders use `--wt-border-strong`, which is at least 3:1 on the page and on
the surface.

Contrast was measured on the rendered page in both themes (light / dark): title 17.2 / 15.3; description and
error code (muted, 12px) 6.0 / 7.5; status text 17.2 / 15.3; primary button text on its fill 6.1 / 7.9;
secondary button text 17.2 / 15.3 and its border 3.8 / 4.2; unavailable button text on its fill 5.1 / 5.8;
countdown text 6.0 / 7.5; spinner 6.1 / 8.1; summary 17.2 / 15.3; detail names 5.6 / 6.7 and values 15.9 /
13.8 on the box; copy button border 3.5 / 3.7; inline title 15.9 / 13.8 and text 5.6 / 6.7 on its surface;
inline edge 6.0 / 6.5; the six icons on their discs 5.5 to 6.0 / 6.5 to 8.4; focus ring 5.6 to 6.1 / 7.2 to 8.1.

## Keyboard

| Key | Where | What happens |
|---|---|---|
| Tab, Shift + Tab | Block | Retry, links, "Technical details", then Copy details when open |
| Enter, Space | Retry | Starts the retry; ignored while busy or counting down |
| Enter, Space | Technical details | Opens or closes it (native) |
| Enter, Space | Copy details | Copies and says so |

## Accessibility notes

- **Where focus goes.** A page or section error that replaces content takes focus to its heading, so a screen
  reader reads what happened; a person who was typing elsewhere is not pulled away by the inline error, which
  is announced as an alert instead. Never do both for one error: the heading's text is read twice, and a
  status that repeats the heading (for example "Too many requests. You can try again in 6 seconds.") reads it
  twice too, so the status carries only what is new.
- **Heading level.** The templates use `h2` because the specimen page has its own `h1`. When the error is the
  whole page (a 404 or 403 with nothing else on it), make the heading an `h1`.
- **One live region, always rendered.** Failures, the countdown's start and end, the copy result and "Trying
  again." all go through one polite `role="status"` element that exists from the moment the block is added.
  It is hidden with a clip, not `display:none`: an element that is not rendered has no place in the
  accessibility tree, so text put into it later is not spoken. The visible note under the message is plain
  text and may disappear when empty. A changing second-by-second timer is hidden from assistive technology on
  purpose.
- **Busy without disabled.** The button is `aria-disabled`, not `disabled`, so a keyboard user does not lose
  their place when it gets pressed; the hidden status speaks "Trying again." because a label change on a
  focused button is usually not announced.
- **Honest copy.** Each message says what failed, that nothing was lost where that is true, and one next step.
  The server template does not say nothing was lost, because a dashboard load has no input to lose; the
  inline save error does ("What you typed is still in the box") because the page keeps the field. Add that
  reassurance only where your page really keeps the data. The code shown at the top matches the code in the
  details (Error 502, ERR_UPSTREAM_502).
  The 403 names the account and the group; the 429 gives the limit; the maintenance block gives a time and a
  time zone.
- **Colour.** The icon colour is a hint, not the message; every variant also has its own icon shape and
  words.
- **Touch.** 44px buttons and summary at 560px and below and on coarse pointers.

## Using it

```js
// Clone a template into the page; it wires itself up and, if it has data-wt-err-autofocus, takes focus
screen.replaceChildren(document.querySelector("[data-wt-err-template='server']").content.cloneNode(true));

screen.addEventListener("wt-error-retry", async (e) => {
  const block = e.target.closest("[data-wt-err]");
  try {
    await loadDashboard();
    showDashboard();                       // replace the block and move focus to the new heading
  } catch {
    block.wtError.settle({ ok: false });   // or { message: "You are still offline." }
  }
});
```

`block.wtError` has `retry(via)`, `settle({ ok, message })`, `say(text)` (shows the note and speaks it),
`startCountdown(seconds)`,
`details()` (the text that gets copied), `focus()`, `busy` and `attempt`. Fill the details list from your
real error: the code, the request id and the time are the three things support asks for first.

## Lifting it into a page

1. Copy the first `<style>` block between `/* component: start */` and `/* component: end */`; it starts with
   the tokens (delete them if your page defines `--wt-*` already).
2. Copy the templates you need from the component markup (Tabler icons, MIT; keep the comment) and edit the
   words. Drop the retry button from any error that cannot be retried.
3. Copy the behaviour `<script>` between the component fences. It wires every `[data-wt-err]` on load and every
   one added later, and defines no globals.
4. Mount a block when the error happens, listen for `wt-error-retry`, and call `settle` or replace the block.

## Known limits

- The retry itself is yours: the component handles the state around it and does not make a request.
- A countdown that is longer than a few minutes shows `m:ss` only; it does not switch to hours.
- The offline block reacts to the browser's `online` event. That event means a network interface came up, not
  that your server is reachable, so the retry can still fail and says so.
- Copy uses the Clipboard API, which needs a secure page; the fallback selects the text for a manual copy.
- Tested in Chromium with scripted pointer, keyboard, timing and 360px checks, and with the clipboard
  granted and blocked. Not tested in Safari or Firefox, or with a screen reader by hand, so how a given reader
  voices the status and the focus move is unverified.
