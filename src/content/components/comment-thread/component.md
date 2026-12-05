# Comment thread

Comments under an article, with replies nested three levels deep and then kept flat, reactions as toggle
buttons, a reply and edit form that opens in place, a menu of actions that depends on who is looking, and the
tools a moderator needs: hide, pin and lock. The component owns what is on screen; your page owns saving,
permission and the meaning of "moderator".

**Use it** under a post, a help article, a changelog entry or a product page: a short-to-medium conversation
that readers scan from the top and sometimes join.

**Do not use it** when:

- The conversation is live and short-lived, read from the bottom. Use the chat thread.
- You need rich text, images, mentions or embeds. Comments here are plain text and links.
- The list is thousands of top-level comments. Page it on the server; this loads what you give it.

## Behaviour

Pattern: no APG pattern for comment threads. The closest are the **Menu Button** (More actions),
**Disclosure** (Hide replies) and **Switch** (Close comments), and each comment is an `article` in a list, as
in the **Feed** pattern.

What must work:

- Top-level comments are sorted by Newest, Oldest or Most helpful (the Helpful reaction count). A pinned
  comment stays first whichever sort is chosen. Replies are always oldest first.
- Replies nest three levels (a comment, its replies, their replies). Anything deeper is shown as a flat run
  at the third level, in time order, each line saying "Replying to Name". The markup never nests a fourth list.
- Reactions (Helpful, Agree, Thanks) are buttons with `aria-pressed` and a count; pressing again takes it back.
- Reply opens a form under the comment with focus in its field. Ctrl or Cmd+Enter posts, Escape or Cancel
  drops the draft. The new reply appears under its parent and takes focus.
- Edit, for your own comments, opens the same form holding the text. Save marks it Edited.
- Delete asks first. A comment with replies becomes a "This comment was deleted." placeholder and its replies
  stay; one without replies disappears. Focus lands on the placeholder, or on the comment it answered.
- The More actions button opens a menu: ArrowDown or ArrowUp (or a click) opens it, arrows, Home and End
  move, Escape closes and returns focus to the button, Tab closes and carries on, a click outside closes.
  Items depend on the viewer: Edit and Delete for your own, Report for someone else's, and for a moderator
  also Delete, Pin to the top (top level only) and Hide from readers.
- Report asks for a reason (a fieldset of radio buttons) and then shows "You reported this".
- Hidden comments: a reader sees only a "Hidden comment" line; the component draws no author, time or text
  for it. A moderator sees who wrote it, a note, and a Show comment button. The component can only hide what it
  is given: your server must leave `body` out of a hidden comment when the viewer is a reader. The specimen
  keeps the body in its JSON only so the moderator view can be demonstrated.
- Hide replies (n) collapses a branch; Show more replies fires an event, and `add()` puts the answer in. The
  heading count is what the viewer can read plus the replies not yet loaded (`moreReplies`), so it does not
  change when they arrive.
- A draft in the new-comment box survives any other action. The limit is 2000 characters and the count shows
  when 200 are left.
- A moderator can close comments with a switch. Closed means no form and no Reply, with a notice; reactions
  and reading still work.
- Whole-thread states: loading, error with Try again, empty, closed.

## Anatomy

```
.wt-cmt[data-wt-cmt][data-source][data-label][data-viewer-id][data-viewer-name][data-viewer-role][data-locked][data-state]
├─ .wt-cmt__bar            h2.wt-cmt__title "Comments (15)" + sort select + (moderator) Close comments switch
├─ form.wt-cmt__form       label.sr + textarea + Post comment, counter       (not when closed)
├─ ol.wt-cmt__list
│  └─ li.wt-cmt__item
│     ├─ article.wt-cmt__comment[data-id][data-depth][aria-labelledby][tabindex=-1]
│     │  ├─ span.wt-cmt__avatar[aria-hidden]  initials
│     │  └─ .wt-cmt__main
│     │     ├─ .wt-cmt__head   name, Moderator or Author badge, time, Edited, Pinned
│     │     ├─ p.wt-cmt__body  text with http and https addresses as links
│     │     ├─ .wt-cmt__panel  reply, edit, delete or report form (when open)
│     │     └─ .wt-cmt__actions  reaction buttons, Reply, Hide replies, More actions (menu)
│     └─ ol.wt-cmt__list   replies (the same shape, indented along a rule)
└─ [role=status]           visually hidden
```

Comments are `{ id, parentId?, author: { id, name, role? }, body, at, editedAt?, pinned?, hidden?, deleted?,
reactions: { helpful: { count, mine? } }, moreReplies? }`. `at` is an ISO time, `role` is `moderator` or
`author` (a badge only), and `moreReplies` is how many replies the server has not sent. `data-source` is the
selector of a JSON script holding the array.

Root attributes: `data-label`, `data-viewer-id`, `data-viewer-name`, `data-viewer-role` (`moderator` turns on
the moderator tools), `data-locked`, `data-state` (`ready`, `loading`, `error`), `data-locale`, `data-now`
(an ISO time that freezes "2 hours ago", for tests and demos).

## States

| State | What shows | How to reach it |
|---|---|---|
| Thread | Comments, replies along a rule, reaction chips | Data |
| Pinned, Edited, Moderator, Author | A badge or a word in the header | Fields on the comment |
| Reply, Edit, Delete, Report open | A panel under the comment | The menu or Reply |
| Hidden, deleted | A neutral line; moderators can open a hidden one | `hidden`, `deleted` |
| Collapsed | "Show replies (n)" | Hide replies |
| More replies | "Show 3 more replies" | `moreReplies` |
| Closed | A notice instead of the form | `data-locked`, the moderator switch |
| Loading, error, empty | Placeholder lines; message and Try again; invitation | `setState` |
| Long content | Wrapping and breaking, markup as text | Long names and strings |
| Narrow | 28px avatar, tighter indent, 44px controls, 16px field | Container under 480px |

## Tokens it reads

`--wt-bg`, `--wt-surface` (panels, the closed notice), `--wt-surface-2` (avatars, hover, placeholders, a pressed
reaction, a disabled button), `--wt-text`, `--wt-muted` (times, flags, counters), `--wt-border` (the rule beside
replies, panels), `--wt-border-strong` (fields, buttons, chips), `--wt-accent` and `--wt-on-accent` (Post, links,
a pressed reaction, the switch), `--wt-danger` (Delete, the over-limit count, the error title), `--wt-focus`,
`--wt-radius`, `--wt-radius-sm`, `--wt-font`, `--wt-space`, `--wt-duration`. The menu's shadow is mixed from
`--wt-text`.

## Keyboard

| Key | Where | Result |
|---|---|---|
| Tab, Shift+Tab | Page | Through the sort, the box, then each comment's buttons |
| Enter or Space | Any button | Activates it; a reaction toggles |
| ArrowDown, ArrowUp | More actions button | Opens the menu on the first or last item |
| ArrowDown, ArrowUp, Home, End | A menu | Move, wrapping at the ends |
| Enter | A menu item | Runs it |
| Escape | A menu | Closes it, focus back on the button |
| Escape | A reply, edit or report panel | Closes it, focus back on its button |
| Tab | A menu | Closes it and moves on from its button |
| Ctrl or Cmd+Enter | A reply, edit or new-comment box | Posts it |
| Arrow keys | A report reason | Choose another reason |
| Space | Close comments | Toggles it |

## Accessibility notes

- **Structure.** An ordered list of articles; each article is named by its author through `aria-labelledby`,
  and is focusable (`tabindex="-1"`) so focus can land on a comment after posting, editing or revealing.
- **Menu.** `aria-haspopup="menu"`, `aria-expanded` and `aria-controls` on the button; `role="menu"` with
  `role="menuitem"` items and one tab stop. The button's name says whose comment ("More actions for Hannah
  Brightwell's comment"). Reply names its target too.
- **Reactions** are `aria-pressed` buttons with the count in the name, so state does not rely on colour: a
  pressed one is also bold and the border changes.
- **Focus.** After every action focus goes somewhere real: the button you used, the new comment, the parent of a
  deleted one, the switch. When the control is replaced (loading), focus parks on the heading, never on the page.
- **Announcements.** One polite status: "Reply posted.", "Comment saved.", "Comment deleted.", "Sorted by
  oldest.", "Comments closed.", "3 replies loaded." Nothing is announced for a plain reaction toggle.
- **Hidden is not drawn.** A comment hidden from readers is not rendered as text, a screen reader cannot reach
  it, and it is not just a CSS rule. Data you pass in still sits in the page (the JSON script, the object in
  memory), so for real secrecy leave `body` out on the server for readers.
- **Contrast.** Text and muted text on the page, panel and placeholder grounds, accent on all three, on-accent on
  accent, danger on all three: 17 pairs, in both schemes, at 4.5:1 for text and 3:1 for borders and focus.
- **Targets.** Buttons are 32 to 36px; under 480px of container width they are 44px and the field is 16px so iOS
  does not zoom.
- **Reduced motion.** `--wt-duration` is 0 and the loading placeholders stand still.

## How to lift it into a page

1. Copy the CSS between `/* component: start */` and `/* component: end */`.
2. Copy the markup between `<!-- component: start -->` and `<!-- component: end -->`: one root `div` and a JSON
   script (or leave the root empty and call `setComments`).
3. Copy the script between its `component: start` and `component: end`; it starts every `[data-wt-cmt]`. Remove
   the specimen scripts (view as, the fake "more replies" server).
4. Map the tokens to yours; `--wt-font: inherit` takes the host typeface.
5. Set the viewer and wire the events to your server:

```js
const thread = document.querySelector("#comments").wtComments;
thread.root.addEventListener("wt-comments:post", async ({ detail }) => {
  const saved = await api.post({ parentId: detail.parentId, text: detail.text });
  // the page already shows it; reconcile the id if yours differs
});
thread.root.addEventListener("wt-comments:more", async ({ detail }) =>
  thread.add(await api.replies(detail.parentId)));
```

Methods: `setComments(list)`, `add(list)`, `setState("ready" | "loading" | "error")`,
`setViewer({ id, name, role })`. Events (bubbling from the root): `wt-comments:post` (`id`, `parentId`,
`text`), `edit` (`id`, `text`), `delete` (`id`, `kept`), `react` (`id`, `reaction`, `on`), `report` (`id`,
`reason`), `moderate` (`id`, `action`: `pin`, `unpin`, `hide`, `unhide`), `lock` (`locked`), `more`
(`parentId`), `reload`.

## Known limits

- It never talks to a network and does not decide who may do what. The menu is built from `data-viewer-role` and
  the author id, which a visitor can change in the console: your server must check every action again.
- The reactions are the three in the file; renaming them is an edit to one constant. Report reasons likewise.
- Delete asks first; there is no undo. Add one by delaying your own deletion and offering a status line.
- No mentions, markdown, images, edit window, permalinks to a single comment, or live updates. Drafts live in
  memory and are lost on reload.
- Times are written once when drawn ("2 hours ago") and do not tick. Dates older than two weeks use the locale.
- Sort and pinning apply to top-level comments; replies stay in time order.
- Each change redraws the whole thread, fine for a few hundred comments. Load more with Show more replies and
  drop what is far away for more.
- Not verified on a screen reader or a real phone. Verified in Chromium, light and dark.
