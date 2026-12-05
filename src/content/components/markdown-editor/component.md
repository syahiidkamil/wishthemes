# Markdown editor

A plain textarea with a formatting toolbar, keyboard shortcuts and list continuation, beside a live preview.
With room it shows both panes and a divider you can drag or move with the arrow keys; without room it shows
Write and Preview as tabs. The preview is built from text nodes and a short list of elements, so what a
visitor types can never become markup or run. Your page owns saving and what happens to the text.

**Use it** for the body of a post, a note, a description, a comment with formatting: any field where the
author benefits from seeing the result and the stored value is Markdown.

**Do not use it** when:

- Authors expect Word-style editing and never want to see the marks. Use the rich text editor.
- You need tables, images, nested lists or embedded HTML. This renders a deliberately small subset.
- The text is one line. A normal field is better.

## Behaviour

Pattern: no APG pattern for an editor. It is assembled from three: **Toolbar** (the formatting buttons, one
tab stop, arrow keys between them), **Tabs** (Write and Preview, when narrow) and **Window Splitter** (the
divider, when wide).

What must work:

- The box is a native `<textarea>`: it submits in a form (`data-name`), spell checks, and Tab moves focus out of
  it. Nothing traps the keyboard.
- Toolbar: Bold, Italic, Heading, Link, Quote, Code, Bulleted list, Numbered list. Arrow keys, Home and End
  move between buttons, with one tab stop. After a click focus and the selection stay in the box.
- Bold and Italic wrap the selection, or insert a selected placeholder; pressing them again takes the marks
  off. Heading cycles the caret's line: plain, level 2, level 3, plain. Quote and the two lists act on every
  line the selection touches, and again remove it; a list button replaces the other list's marker.
- Code is inline for one line and a fenced block for several. Link wraps the text as `[text](https://)` and
  selects the address to type over; a selected address becomes the target.
- Ctrl or Cmd+B, I and K do Bold, Italic and Link. Edits are made through the browser's own text insertion, so
  Ctrl or Cmd+Z undoes a toolbar edit in one step.
- Enter at the end of a bullet, number or quote line starts the next one (numbers count up, indentation is
  kept); on an empty item it ends the list. Shift+Enter, a selection, or the middle of a line behave normally.
- The preview follows typing. Headings are demoted one level (`##` is an `h3`) so the page keeps its own `h1`.
  Web, mail and in-page links work; web links open in a new tab with `noopener noreferrer`. Other schemes are
  dropped and the label stays. Images and raw HTML are shown as typed.
- Wide containers (640px and up) show two panes; the divider is a separator from 20 to 80 percent. Narrower
  ones show tabs, and the preview is drawn when it is opened.
- A footer counts words and characters. A read-only editor hides the toolbar and ignores edits but still
  follows `setValue`.

## Anatomy

```
.wt-md[data-wt-md][data-source][data-label][data-name][data-placeholder][data-readonly][data-layout=split|tabs]
├─ .wt-md__tabs[role=tablist]            Write, Preview (hidden when wide)
├─ .wt-md__panes
│  ├─ .wt-md__write                      the Write tab panel
│  │  ├─ .wt-md__toolbar[role=toolbar][aria-controls]   buttons[data-cmd] with inline icons
│  │  └─ textarea.wt-md__input[aria-label]
│  ├─ .wt-md__sep[role=separator][aria-valuenow 20..80]  the divider (hidden when narrow)
│  └─ .wt-md__preview
│     ├─ .wt-md__phead                   "Preview" (hidden when narrow)
│     └─ .wt-md__out[tabindex=0]         role region "Preview", or the Preview tab panel
└─ p.wt-md__foot                         "92 words, 535 characters" and a syntax hint
```

`data-source` is the selector of a `<script type="text/markdown">` holding the first text (common indentation
is removed, so it can be indented in the page). `data-label` names the box; `data-name` is the form field
name; `--wt-md-height` sets the pane height (24rem by default).

## States

| State | What shows | How to reach it |
|---|---|---|
| Two panes | Toolbar and box, divider, preview | Container 640px or wider |
| Tabs | Write and Preview tabs, one panel at a time | Container under 640px |
| Empty | Placeholder, "Nothing to preview yet." | No text |
| Read only | No toolbar, a grey box | `data-readonly` |
| Hostile text | Markup shown as text, links dropped | Typed HTML, `javascript:` |
| Narrow container | 44px controls, a 16px box, no syntax hint | Container under 480px |

## Tokens it reads

`--wt-bg` (box and preview), `--wt-surface` (toolbar, tabs, preview heading, footer, divider, read-only box),
`--wt-surface-2` (hover, inline code, code blocks), `--wt-text`, `--wt-muted` (placeholder, footer, quotes, the
divider grip), `--wt-border` (separators between parts), `--wt-border-strong` (the frame, the quote rule),
`--wt-accent` (selected tab, links), `--wt-focus`, `--wt-radius`, `--wt-radius-sm`, `--wt-font`,
`--wt-font-mono` (the box and code), `--wt-space`, `--wt-duration`.

## Keyboard

| Key | Where | Result |
|---|---|---|
| Tab | Page | Toolbar (one stop), then the box, then the divider and preview |
| Left, Right, Home, End | Toolbar | Move between buttons, wrapping |
| Enter or Space | A toolbar button | Applies it; focus returns to the box |
| Ctrl or Cmd+B, I, K | Box | Bold, Italic, Link |
| Ctrl or Cmd+Z | Box | Undoes the last edit, including a toolbar one |
| Enter | Box, end of a list or quote line | Next item; on an empty item, ends the list |
| Left, Right | Divider | Move by 2 percent (Shift: 10) |
| Home, End | Divider | The minimum or maximum |
| Left, Right, Home, End | Tabs | Select Write or Preview and move focus |

## Accessibility notes

- **Names.** The box is named by `data-label`, the toolbar "Formatting" with `aria-controls` pointing at the box,
  each button by its name and shortcut ("Bold (Ctrl+B)", which is also its `title`). Icons are `aria-hidden`.
- **One role per layout.** With two panes the preview is a labelled `region` and there are no tabs. With tabs, the
  Write and Preview panels are `tabpanel`s named by their tabs, and the divider and its heading are hidden.
- **Divider.** `role="separator"` with `aria-orientation`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax`,
  a readable `aria-valuetext` ("60% editor, 40% preview") and `aria-controls` the write pane.
- **Not a trap.** Tab is never captured. The preview is a keyboard-focusable scroll box.
- **Contrast.** Text and muted text on page, surface and code grounds, links on page and surface at 4.5:1; the
  divider grip, frame, quote rule and focus ring at 3:1 or more, in both schemes. `--wt-border-strong` is at
  least 3:1 on page, surface and surface-2; the grip uses `--wt-muted` because it sits on the surface band.
- **Targets.** Tools are 36px; under 480px of container width they and the tabs are 44px.
- **Reduced motion.** `--wt-duration` is 0.

## How the preview stays safe

It reads the text with a small parser and creates elements by name (`h2` to `h6`, `p`, `ul`, `ol`, `li`,
`blockquote`, `pre`, `code`, `strong`, `em`, `a`, `hr`) and text nodes. There is no HTML string anywhere, so no
sanitiser is needed. A link is kept only if its address starts with `http://`, `https://`, `mailto:` or `#`;
otherwise the label is kept as text. `![alt](url)` is shown as typed, so nothing is fetched. Test it with
`setValue` and the hostile example in the specimen.

## How to lift it into a page

1. Copy the CSS between `/* component: start */` and `/* component: end */`.
2. Copy the markup between `<!-- component: start -->` and `<!-- component: end -->`: one root `div`, and a
   `text/markdown` script if you want a first value (or call `setValue`).
3. Copy the script between its `component: start` and `component: end`; it starts every `[data-wt-md]`.
4. Map the tokens to yours; `--wt-font: inherit` takes the host typeface.
5. Put the root inside your form with a `data-name`, or read the text yourself:

```js
const editor = document.querySelector("#notice").wtMarkdown;
editor.root.addEventListener("wt-md:change", (e) => draft.save(e.detail.value));
const markdown = editor.getValue();   // store this, never the rendered HTML
```

Methods: `getValue()`, `setValue(text)` (does not fire the event), `focus()`. Event: `wt-md:change`
(`value`), bubbling from the root.

If you render the stored Markdown elsewhere, use a maintained library with sanitising (for example a CommonMark
parser with HTML turned off). This preview is a safe view for the author, not a publishing pipeline.

## Known limits

- A small subset: no tables, no images, no nested lists (an indented item joins the one above), no footnotes, no
  line breaks inside a paragraph, no setext headings, and raw HTML is shown as text.
- Link addresses cannot contain spaces; parentheses must balance.
- The preview does not scroll with the box.
- The toolbar does not show which marks are active at the caret.
- If the browser refuses `execCommand("insertText")`, the edit still works through `setRangeText`, but the
  browser's undo is lost for it. Not exercised in a browser that refuses it.
- Typing while an input method is composing is left alone by the shortcuts and Enter handling; that path was
  read, not tested with a real input method. Not verified on a screen reader or a real phone. Verified in
  Chromium, light and dark.
