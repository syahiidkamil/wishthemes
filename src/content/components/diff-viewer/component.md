# Diff viewer

Shows what changed between two versions of some text, from the output of `git diff`: one block per file, line
numbers on both sides, a sign and a word on every changed line, the changed words inside a modified line
marked, long unchanged stretches folded, and keys to step from change to change. Unified and split views.

**Use it** to review a commit, a pull request or a release: code, configuration, a changelog or a document
kept in a repository.

**Do not use it** when:

- The two versions are prose that a person edited, with tracked changes and comments. That is a review or
  suggestion tool, with accept and reject.
- The data is two tables or two objects. Compare them as structured values, not as lines of text.
- Someone has to edit the lines. This is a reader. It has no cursor, no syntax highlighting and no comments.
- You need to resolve a merge conflict. That needs three sides and a way to pick one.

## Behaviour

Pattern: none in the WAI-ARIA Authoring Practices. The nearest is a data table, so each file is a real
`table` with a caption and column headers, and a file's heading is a disclosure button.

What must work:

- The patch is parsed as unified diff text (`diff --git`, `@@` hunks). Line numbers come from the hunk
  headers. CRLF text, a context line whose single space was stripped, and the `\ No newline at end of file`
  marker all parse. Text that holds no file says so and does not guess.
- Every changed line says what it is in words, not only in colour or a sign: "Added" or "Removed" is read
  before the code, and the visible `+` and `−` are hidden from assistive technology so they are not read twice.
- A removed run followed by an added run is paired line by line, and the words that differ are marked inside
  both: `del` (struck through) on the old line, `ins` (underlined) on the new one. A pair that shares less than
  40% of its text gets no word marks, because the whole line changed.
- Unchanged runs of four or more lines beyond three lines of context fold behind a button that says how many
  lines it holds. Opening it moves focus to the first revealed line and announces the count.
- Each file has a heading button (`aria-expanded`, `aria-controls`). A deleted file starts closed; a file
  with more than 600 changed lines (`data-max-lines`) waits behind a Show diff button. Binary files show a
  note.
- N and P (or the Next change and Previous change buttons) move to the next and previous change across all
  open files. The row gets focus and an accent bar, scrolls to the middle of the window, and "Change 3 of 8,
  src/billing/invoice.ts, line 21." is announced. Closed and unshown files are not counted.
- Split view puts old on the left and new on the right, with a removed line and its replacement on the same
  row and a hatched cell where a side has nothing. In a container narrower than 720px it is not offered and
  the diff is unified, whatever was chosen; widening the container restores the choice.
- A file whose lines are wider than the box becomes a named, focusable scroll region, so the keyboard can
  scroll it. A file that fits is not a Tab stop. Wrap lines turns scrolling into wrapping.
- Patch text is only ever set with `textContent`. Markup inside a patch is shown, never run.

## Anatomy

```
section.wt-df[data-wt-diff]                 container for the 720px query; role=group, named by data-label
│   data-source="#id"                       a <script type="text/plain"> holding the unified diff
│   data-label="Changes in release 0.14.2"  the group name and the start of every table caption
│   data-view="split"                       start in split view (unified if left off)
│   data-wrap                               start with long lines wrapped
│   data-max-lines="600"                    files with more changed lines wait behind Show diff
│   data-heading-level="2"                  the heading level of the file titles (3 if left off)
├─ div.wt-df__bar                           hidden when there is nothing to show
│  ├─ p.wt-df__summary                      "5 files changed, 31 additions, 12 deletions"
│  └─ div.wt-df__controls                   Unified | Split, Wrap lines, Collapse all, previous, "3 of 8", next
├─ div.wt-df__files
│  └─ section.wt-df__file[data-open]
│     ├─ div.wt-df__file-head
│     │  ├─ h2..h6.wt-df__file-title > button.wt-df__toggle     the path (old to new for a rename)
│     │  ├─ span.wt-df__badge                                   Modified, Added, Deleted, Renamed, Binary
│     │  └─ span.wt-df__stat                                    +15 −4, with the words for speech
│     └─ div.wt-df__body > div.wt-df__scroll > table.wt-df__table
│        ├─ caption, thead                                      for assistive technology, no height
│        └─ tbody: .wt-df__hunk, .wt-df__gap, .wt-df__fold, tr.wt-df__row
└─ div.wt-df__sr[role=status]
```

A row in unified view is `old number | new number | sign | code`; in split view it is `old number | old code
| new number | new code`.

## States

| State | What shows | How to reach it |
|---|---|---|
| Default | Summary, controls and every file open, folds closed over long unchanged runs | A patch |
| Modified, Renamed, Added | A badge with the word; a rename shows both paths | The patch's own headers |
| Deleted | A badge, the file starts closed | `deleted file mode` |
| Binary | "Binary file not shown." | `Binary files ... differ` |
| Large | "Large diff not shown. 19 lines changed." and Show diff | More changed lines than `data-max-lines` |
| Folded run | A button "Show 5 unchanged lines" | Four or more lines beyond context |
| Skipped lines | "5 unchanged lines not shown" between hunks | A gap the patch leaves |
| Current change | A 3px accent bar on the first row of the change | N, P, the buttons |
| Split | Two panes, hatched empty sides | `data-view="split"`, the button |
| Wrapped | Long lines wrap, no sideways scroll | `data-wrap`, the button |
| Narrow | Unified only, 44px controls, tighter numbers, previous and next as icons | Container under 720px |
| Empty | "No changes. The two versions are identical." | An empty patch |
| Unreadable | "This is not a unified diff." as an alert | Text with no `diff --git` |

## Tokens it reads

`--wt-bg`, `--wt-surface` (file headings, hunk headers, fold buttons), `--wt-surface-2` (hover, pressed
buttons), `--wt-text`, `--wt-muted` (line numbers, badges, hunk headers), `--wt-border`, `--wt-border-strong`
(buttons, badges), `--wt-accent` (current change, pressed bar), `--wt-success` and `--wt-danger` (the
stat numbers and the tints), `--wt-focus`, `--wt-radius`, `--wt-radius-sm`, `--wt-font`, `--wt-font-mono`,
`--wt-space`, `--wt-duration`.

**Departure from the token table.** The added and removed lines are tints of two tokens over the page, made
with `color-mix`:

| Variable | Value | Used for |
|---|---|---|
| `--df-add` | `color-mix(in srgb, var(--wt-success) 12%, var(--wt-bg))` | Added lines |
| `--df-del` | `color-mix(in srgb, var(--wt-danger) 12%, var(--wt-bg))` | Removed lines |
| `--df-add-word`, `--df-del-word` | the same at 30% | The changed words inside a line |

They are not new colours: they follow the tokens in light and dark. Where `color-mix` is missing the lines
fall back to `--wt-surface` and `--wt-surface-2`, and the sign, the words and the underline and strike-through
on changed words still tell added from removed. Text on the tints is always `--wt-text`, or `--wt-muted` for
line numbers; the tints were chosen so both stay above 4.5:1.

## Keyboard

| Key | Where | Result |
|---|---|---|
| Tab / Shift+Tab | anywhere | The view buttons, Wrap lines, Collapse all, previous and next; then for each file its heading button, its scroll region if it scrolls, and its fold buttons. Unchanged lines are not stops |
| Enter or Space | a file heading | Open or close the file; focus stays on the button |
| Enter or Space | a fold button | Show the folded lines; focus moves to the first of them |
| N | anywhere in the viewer | Next change |
| P | anywhere in the viewer | Previous change |
| Arrow keys, Home, End | a focused scroll region | Scroll the lines sideways |

N and P are left alone when Control, Command or Alt is held, and when focus is in a field.

## Accessibility notes

- **Tables.** Each file is a `table` with a caption ("Changes in release 0.14.2: src/billing/invoice.ts, 15
  additions, 4 deletions") and column headers (Old line, New line, Change, Code), both set to no height so
  they are for assistive technology only. Split view names its four columns the same way.
- **Words, not only colour.** Added and Removed are spoken; the visible signs are hidden from speech; the
  changed words carry an underline or a strike-through; a rename says "renamed to"; the stat is spoken as
  "15 additions, 4 deletions".
- **Headings.** File titles are real headings so a screen reader can jump between files. Set
  `data-heading-level` to fit the page.
- **Live region.** One polite `role="status"`: "Change 3 of 8, src/billing/invoice.ts, line 21.", "4
  unchanged lines shown.", "Split view.", "All files collapsed." It stays quiet on load. The unreadable
  patch message is an alert.
- **Focus.** Rows are given `tabindex="-1"` only when they receive focus by script, so they never join the Tab
  order. After a file is opened, closed or revealed with Show diff, focus returns to its heading button. A
  sticky page header needs `scroll-margin-block` on `.wt-df__row`.
- **Scrolling.** A box that scrolls is `role="region"` with the caption as its name and `tabindex="0"`; a box
  that does not scroll is neither.
- **Long rows.** Hunk headers, skipped-line counts and fold buttons are pinned to the left edge at the width of
  the file box, so they stay readable while the code scrolls sideways.
- **Contrast.** Measured in both themes on the real tints. Code on added lines 14.6:1 light and 12.2:1 dark,
  on removed lines 14.1:1 and 12.7:1; line numbers on added lines 5.1:1 and 6.0:1, on removed lines 5.0:1
  and 6.2:1; changed words 11.2:1 and 7.9:1 (added), 10.3:1 and 8.8:1 (removed); the +N stat (`--wt-success`
  on `--wt-surface`) 4.9:1 and 8.2:1; the −N stat 6.0:1 and 6.5:1; hunk headers and badges 5.6:1 and 6.7:1.
  Button borders 3.75:1 and 4.15:1 against the page; the focus ring 5.6:1 or better.
- **Targets.** Controls are 36px high, and 44px in a container under 720px, where previous and next are 44px
  squares with their names kept for assistive technology.
- **Reduced motion.** `--wt-duration` drops to 0, so the chevron and hover changes are instant, and stepping
  scrolls without animation.
- **Forced colours.** The added-line sign is underlined and the current change gets a system-colour bar.

## How to lift it into a page

1. Copy the CSS between `/* component: start */` and `/* component: end */` in the `<style>` block.
2. Copy the one `section` between `<!-- component: start -->` and `<!-- component: end -->`, set its
   attributes, and put the patch in a script that the browser will not run:

```html
<section class="wt-df" data-wt-diff data-source="#patch" data-label="Changes in 0.14.2" data-heading-level="2"></section>
<script type="text/plain" id="patch">
diff --git a/src/billing/invoice.ts b/src/billing/invoice.ts
@@ -1,3 +1,3 @@
...
</script>
```

3. Copy the script between `/* component: start */` and `/* component: end */`. It starts every
   `[data-wt-diff]` and keeps the instance on the element as `el.wtDiff`.
4. Define the Plain Stock tokens on `:root`, or map them to yours, and set `--wt-font: inherit`.
5. To load a patch yourself:

```js
const viewer = document.querySelector("#release-diff").wtDiff;
const patch = await fetch("/api/releases/0.14.2.diff").then((r) => r.text());
viewer.setPatch(patch);        // renders again; an empty string shows the empty state
```

Methods: `setPatch(text)`, `setView("unified" | "split")`, `setWrap(boolean)`, `setAllOpen(boolean)`, `go(1 |
-1)`. Everything else is rendered from those.

## Known limits

- Unified diff text in, nothing else. It does not compare two strings (run `git diff --no-index` or a diff
  library first), and it does not read `diff --stat`, combined (merge) diffs or Subversion output.
- Closing and reopening a file, or switching view, folds its unchanged runs again; opened folds are not
  remembered.
- Folded lines can only be shown, not hidden again. The viewer only holds the lines the patch holds, so it
  cannot reveal the lines between hunks ("5 unchanged lines not shown").
- Word marks pair lines in order inside one change and compare words and punctuation, not meaning. A moved
  line shows as a removal and an addition. Lines over 400 tokens get no word marks.
- No syntax highlighting, no comments on lines, no "viewed" checkboxes. Colouring code needs a tokenizer that
  you choose; call it on `.wt-df__code code` after a render.
- The whole file is rendered as soon as it is open, so a very large file should stay behind Show diff or be
  paged on your side. Rows are not virtualised.
- The split threshold is 720px of the viewer's own width, not the window's.
- Uses container queries, `cqw` units and `color-mix` (Chrome and Edge 111, Safari 16.4, Firefox 113).
