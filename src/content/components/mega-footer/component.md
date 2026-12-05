# Mega footer

The footer of a product or company site: a sign-up band, the brand with its contact details, three groups of
links and a legal bar. On wide screens everything is in view. Under 720px the link groups fold into
disclosure buttons, so a phone gets a short footer with the same links one tap away.

**Use it** at the bottom of a site with more than a handful of pages to link to: a SaaS product, a studio, a
publication, a shop.

**Do not use it** when:

- The page only needs a copyright line and two links. A plain footer is smaller and just as good.
- The groups are the site's main navigation. The footer repeats and extends it; it does not replace it.
- You need a full sitemap of dozens of links. Link to a sitemap page and show the ten that matter.
- You need a cookie banner or consent manager. "Cookie settings" is a link to one; this does not build it.

## Behaviour

Pattern: WAI-ARIA Authoring Practices, Disclosure (Show/Hide), applied to each link group at narrow widths.
Above that the footer is plain landmarks and lists, with no pattern to follow.

What must work:

- The footer is the page's `contentinfo` landmark: a `footer` that is not inside an `article`, `aside`, `main`,
  `nav` or `section`. Link groups sit in one `nav` named "Footer", the legal links in a second `nav` named
  "Legal". Each list is named by its heading.
- Under 720px of the footer's own width each group's heading holds a button (`aria-expanded`,
  `aria-controls` the list). A closed list is `hidden`, so its links are not Tab stops. Several groups can be
  open at once. Opening and closing are announced by the screen reader from the button's state; focus stays on
  the button.
- Above 720px there are no buttons: the heading is plain text and every list is shown. A footer that is
  resized across the line drops what was open and starts closed again, or open where `data-open` says.
- Without scripting every group is open and the headings are plain. Nothing is lost.
- The sign-up form says what is wrong in words. An empty field says "Enter your email address."; an address
  that is not one says "Enter an email address like name@studio.example." The field is marked
  `aria-invalid`, the message is an alert that the field points to with `aria-describedby`, and focus goes to
  the field. Typing again clears both.
- A good address puts the form in a sending state and asks you to send it, with a cancelable
  `wt-footer:subscribe` event. In the sending state the button stays focusable but says "Subscribing" and
  ignores presses (`aria-disabled`), the field is read only and the form is `aria-busy`. Your code then
  calls `setState("success")` or `setState("failed")`. If nothing cancels the event the form succeeds on its
  own, so it works before you wire it up.
- Success replaces the form with a confirmation that names the address and offers "Use a different address".
  Focus moves to the confirmation so it is read out. A failure brings the form back with the address kept
  and a message that is not about the address.
- Contact details are real links (`mailto:`, `tel:`) and every destination is named in words. There are no
  brand icons; social destinations are text links.

## Anatomy

```
footer.wt-mf[data-wt-footer]             container for the 720px and 880px queries; the page's contentinfo
│   data-open="resources company"        groups to start open when narrow, by data-key
└─ div.wt-mf__inner                      max width 72rem, set with --wt-mf-max
   ├─ div.wt-mf__band
   │  ├─ h2.wt-mf__band-title + p.wt-mf__band-text
   │  └─ div.wt-mf__news-box > div.wt-mf__news[data-wt-footer-news]
   │     ├─ form > label + div.wt-mf__field (input + button) + p.wt-mf__hint + p.wt-mf__error
   │     └─ div.wt-mf__done                the confirmation, hidden until success
   ├─ div.wt-mf__main
   │  ├─ div.wt-mf__about-block             brand link, one line, contact links, hours, follow links
   │  └─ nav.wt-mf__cols[aria-label="Footer"]
   │     └─ div.wt-mf__col[data-wt-footer-col][data-key] > h2.wt-mf__h + ul.wt-mf__list
   └─ div.wt-mf__bar > p (copyright) + nav[aria-label="Legal"] > ul.wt-mf__legal
```

The sign-up block works on its own: wrap `.wt-mf__news-box` in an element with the class `wt-mf` and give the
`data-wt-footer-news` element a `data-state` (`invalid`, `busy`, `failed` or `success`) and a `data-email` to
start in that state.

## States

| State | What shows | How to reach it |
|---|---|---|
| Wide | Sign-up beside its words; brand block and three groups in a row; legal bar | Footer 880px or wider |
| Medium | Brand block above the three groups | 720px to 879px |
| Narrow | One column; groups are 44px disclosure buttons; targets are 44px | Under 720px |
| Group closed or open | Chevron down or up; list hidden or shown | The button, `data-open`, `toggle(key)` |
| Sign-up, idle | Label, field, Subscribe, the privacy hint | Default |
| Not accepted | Red border, an icon and a sentence, focus in the field | Empty or malformed address |
| Sending | Button says Subscribing, field read only | Valid address submitted |
| Failed | The form with the address kept and your message | `setState("failed", { message })` |
| Done | A confirmation with the address and a way back | `setState("success")` |

## Tokens it reads

`--wt-bg` (field, confirmation), `--wt-surface` (the footer), `--wt-surface-2` (the sending button),
`--wt-text`, `--wt-muted` (links, copyright, hint, the confirmation's edge), `--wt-border` (rules between
sections), `--wt-border-strong` (the field's edge), `--wt-accent` and `--wt-on-accent` (Subscribe),
`--wt-danger` (error, invalid field), `--wt-success` (confirmation icon), `--wt-focus`, `--wt-radius`,
`--wt-radius-sm`, `--wt-font`, `--wt-space`, `--wt-duration`.

It reads nothing else and adds no tints or colours. The field's edge, `--wt-border-strong`, is 3.47:1 against
`--wt-surface` in the light theme and 3.74:1 in the dark, over the 3:1 a field edge needs. Set `--wt-mf-max`
to change the content width.

## Keyboard

| Key | Where | Result |
|---|---|---|
| Tab / Shift+Tab | anywhere | Email field, Subscribe, Privacy notice, brand, contact, follow links, then each group (its button when narrow, its links when wide), then the legal links |
| Enter | the email field | Submit |
| Enter or Space | a group button (narrow) | Open or close the group; focus stays on the button |
| Enter or Space | Subscribe | Submit; ignored while sending |
| Enter or Space | Use a different address | Clear the form and focus the field |

The optional arrow-key moves of the accordion pattern (Up, Down, Home, End between the group buttons) are not
implemented: there are three buttons and Tab reaches each.

## Accessibility notes

- **Landmarks.** One `contentinfo`, two named `nav` regions. If the page already has a navigation named
  "Footer", rename these. When you show several footers on one page, as the specimen does, only the real
  one is a `footer` element; the examples are `div role="group"`.
- **Headings.** Group headings are `h2` in the specimen. Choose the level that fits your outline. They are
  sentence case at 14px, not small uppercase labels.
- **Disclosure.** The button is inside the heading, so the heading still shows in a screen reader's heading
  list; the list is labelled by the heading. Hidden lists are removed from the Tab order and the tree.
- **Form.** The label is visible and tied to the field with `for`; the hint and the error are tied with
  `aria-describedby`; the field has `autocomplete="email"` and `inputmode="email"`; `novalidate` lets the
  component write its own sentences instead of the browser's.
- **Errors in words and shape.** The message has an icon and a sentence, the field edge changes colour and
  gains an inner line, so the cue is not colour alone. It is announced as an alert; focus goes to the field.
- **Busy.** The button is `aria-disabled`, not `disabled`, so it keeps focus and its place; the form is
  `aria-busy`.
- **Confirmation.** A `role="status"` box that takes focus (`tabindex="-1"`), so it is read when it appears.
- **Contrast.** Measured on the rendered page in both themes. Headings and links in `--wt-text` 15.9:1 light
  and 13.8:1 dark; links, hint, hours and copyright in `--wt-muted` on `--wt-surface` 5.6:1 and 6.7:1; the
  placeholder 6.0:1 and 7.5:1; Subscribe text on accent 6.1:1 and 7.9:1, and the button against the footer
  5.6:1 and 7.2:1; error text 6.0:1 and 6.5:1; the invalid field edge 6.5:1 and 7.2:1; the field
  edge 3.47:1 and 3.74:1; the confirmation edge 5.6:1 and 6.7:1; the confirmation icon 5.3:1 and 9.1:1.
- **Targets.** Fields and Subscribe are 36px high, group links 28px (WCAG 2.2 asks for 24px). In a footer
  under 720px, and in a sign-up box under 360px, fields and buttons are 44px; narrow group buttons, group
  links, the brand link, contact, follow and legal links are 44px.
- **Reduced motion.** `--wt-duration` drops to 0, so the chevron turn and the hover colours are instant.
- **Right to left.** Layout uses logical properties and the button text aligns to the start, so the chevron
  moves to the left end under `dir="rtl"`.
- **Forced colours.** The sending button gets a dashed border and an invalid field a thicker one.

## How to lift it into a page

1. Copy the CSS between `/* component: start */` and `/* component: end */` in the `<style>` block.
2. Copy the `footer` between `<!-- component: start -->` and `<!-- component: end -->`. Replace the brand
   name, links, address and copyright. Keep one unique `id` pair per sign-up (`for` and `id`, and the hint and
   error ids named in `aria-describedby`).
3. Copy the script between `/* component: start */` and `/* component: end */`. It starts every
   `[data-wt-footer]` (kept as `el.wtFooter`) and every `[data-wt-footer-news]` (kept as `el.wtNews`).
4. Define the Plain Stock tokens on `:root`, or map them to yours, and set `--wt-font: inherit`.
5. Send the address yourself:

```js
document.addEventListener("wt-footer:subscribe", async (event) => {
  event.preventDefault();                       // you own the request; the form stays in its sending state
  const news = event.target.closest("[data-wt-footer-news]").wtNews;
  try {
    const res = await fetch("/api/newsletter", { method: "POST", body: JSON.stringify({ email: event.detail.email }) });
    news.setState(res.ok ? "success" : "failed", res.ok ? {} : { message: "That address is already on the list." });
  } catch {
    news.setState("failed");                    // the default message, the address kept
  }
});
```

Methods: Footer `toggle(key, open?)` (returns false when the footer is wide); Newsletter `setState(state, {
message, quiet })`, `reset()`, `submit()`. Events, bubbling: `wt-footer:toggle` (`detail.key`, `detail.open`)
and `wt-footer:subscribe` (`detail.email`, cancelable).

## Known limits

- It does not send anything and has no double opt-in, consent log or spam protection. Those belong to your
  endpoint.
- No language or region selector, no back-to-top link, no status indicator and no social icons; add a text
  link where you need one.
- The sentences ("You are on the list", the two error messages) are English strings at the top of the
  script. Change them there, or pass `message` to `setState`.
- Three link groups. A fourth fits the wide grid only by changing `repeat(3, ...)`; the narrow layout takes
  any number.
- The 720px and 880px breakpoints are container queries on the footer's own width; the 720px line is also a
  constant in the script (`NARROW_BELOW`) and the two must agree.
- Open groups are not remembered across a resize past 720px or across page loads.
- Uses container queries (Chrome and Edge 105, Safari 16, Firefox 110).
