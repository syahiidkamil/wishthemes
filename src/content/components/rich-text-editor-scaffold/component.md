# Rich text editor scaffold

An editable document with a toolbar, a small menu that floats over a selection, a menu of blocks opened by
typing a slash, a link dialog, and paste that keeps only what it understands. It has no dependencies. Its
content is held as the JSON a Tiptap (ProseMirror) editor stores, so the toolbar, the menus, the styles and
the code that saves and loads documents stay when you move to the library.

This is a **scaffold**: a styled, accessible shell you can ship for light use or use as the design while you
install the real engine. For heavy or collaborative editing, move to Tiptap (see below).

**Use it** for a short formatted field where a visitor writes a few paragraphs: a bio, a note, a changelog
entry, a message with headings and lists.

**Do not use it** when:

- You need tables, images, mentions, task lists, comments on text or several people editing at once. Use
  Tiptap or a similar engine.
- The text will be edited for hours. Browser editing commands differ between browsers; an engine owns the
  document model and does not.
- Authors and the stored value should be Markdown. Use the Markdown editor.

## Behaviour

Pattern: no APG pattern for a rich text editor. The page region is a `role="textbox"` with `aria-multiline`.
The formatting row is an APG **Toolbar** (one tab stop, arrow keys). The slash menu follows the **Listbox**
popup idea, and the link dialog is the APG **Dialog (Modal)**. The selection menu is a pointer shortcut, not a
keyboard path.

What must work:

- Toolbar: Undo, Redo, Bold, Italic, Inline code, Link, Heading 2, Heading 3, Bulleted list, Numbered list,
  Quote, Code block, Divider. Toggle buttons carry `aria-pressed` and follow the caret.
- Ctrl or Cmd+B and I (the browser's own), Ctrl or Cmd+K (link dialog), Ctrl or Cmd+E (inline code), Ctrl or
  Cmd+Z and Y. Tab leaves the editor; it never inserts a tab.
- Selecting text shows a small menu (Bold, Italic, Code, Link) beside it, never over the toolbar. It hides when
  the selection collapses. It is hidden from assistive technology and not tabbable, because the toolbar and the
  shortcuts do the same.
- Typing `/` in an empty paragraph opens a menu of seven blocks; more letters filter it; ArrowDown and ArrowUp
  move (wrapping), Enter or Tab applies and removes the typed text, Escape closes and stays closed on that
  line. A slash after other text does nothing. The editor carries `aria-controls` and `aria-activedescendant`
  while the menu is open, and a polite status says how many options there are.
- Typing `## `, `### `, `- `, `* `, `1. ` or `> ` at the start of a line makes that block.
- The link dialog is modal: a labelled field, a message tied to it when the address is not a web or mail
  address, Apply, Cancel, and Remove link when the caret is in a link. A bare `example.com` becomes https; an
  address with an `@` becomes `mailto:`. Escape returns to the text with the selection intact.
- Lists continue on Enter and end on an empty item; Enter in a quote adds a paragraph to the same quote and an
  empty line steps out; Enter in a code block adds a line.
- Paste keeps text, bold, italic, code, safe links, headings, lists, quotes, code blocks and rules. Scripts,
  styles, frames, images, forms, event attributes and `javascript:` links are dropped, and the editor DOM only
  ever holds a fixed list of elements.
- Drop goes through the same filter as paste, at the drop point: the browser never inserts dropped HTML itself,
  so images, frames and style attributes cannot arrive that way. Dragging text inside the editor moves it
  (the original is deleted) unless Ctrl or Alt is held; a dropped file is ignored; a read-only editor ignores
  drops.
- `getJSON()` and `getHTML()` read the document; `setContent(json)` replaces it. Unknown nodes, unknown marks and
  unsafe link addresses in the JSON are dropped, not thrown. An empty editor is one empty paragraph.

## Document model

| Node | Attributes | Content |
|---|---|---|
| `doc` | | blocks |
| `paragraph` | | text, `hardBreak` |
| `heading` | `level` (1 to 3) | text |
| `bulletList`, `orderedList` | `start` (ordered only) | `listItem` |
| `listItem` | | a `paragraph`, then blocks (a nested list) |
| `blockquote` | | blocks |
| `codeBlock` | `language` (always `null` here) | one `text` node |
| `horizontalRule` | | |
| `text` | | `marks`: `bold`, `italic`, `code`, `link` (`href`) |

Marks are written in a fixed order (bold, italic, code, link) so two documents that mean the same thing compare
equal. Typed no-break spaces are stored as plain spaces. The round trip `setContent(json)` then `getJSON()` is
tested to give back the same JSON.

## Anatomy

```
.wt-rte[data-wt-rte][data-source][data-label][data-placeholder][data-readonly]
├─ .wt-rte__toolbar[role=toolbar][aria-controls]    buttons[data-cmd]
├─ .wt-rte__editor[contenteditable][role=textbox][aria-multiline][aria-label][data-empty]
├─ .wt-rte__bubble[role=toolbar][aria-hidden]       Bold, Italic, Code, Link (not tabbable)
├─ ul.wt-rte__menu[role=listbox] > li[role=option]  the "/" menu
├─ p.wt-rte__foot                                   word count and a hint
├─ p.wt-rte__sr[role=status]                        visually hidden
└─ dialog.wt-rte__dialog                            the link dialog
```

`data-source` is the selector of a `<script type="application/json">` holding the first document.

## States

| State | What shows | How to reach it |
|---|---|---|
| Document | Formatted text, toolbar with pressed states | `setContent` |
| Empty | Placeholder, "0 words" | An empty document |
| Selection | The floating menu | Select text |
| Slash menu | A listbox under the line | Type `/` |
| Link dialog | A modal with the address field | Ctrl or Cmd+K, the Link button |
| Invalid address | A red field and a message | An address that is not web or mail |
| Read only | No toolbar, grey ground, not editable | `data-readonly` or `setEditable(false)` |
| Narrow container | 44px tools that wrap, a 16px text size | Container under 480px |

## Tokens it reads

`--wt-bg`, `--wt-surface` (toolbar, footer, read-only ground), `--wt-surface-2` (hover, pressed button, inline
code, code blocks, the active menu option), `--wt-text`, `--wt-muted` (footer, quote text, placeholder, option
hints), `--wt-border`, `--wt-border-strong` (frame, dividers, quote rule), `--wt-accent` and `--wt-on-accent`
(pressed tool, links, Apply), `--wt-danger` (invalid field, Remove link), `--wt-focus`, `--wt-radius`,
`--wt-radius-sm`, `--wt-font`, `--wt-font-mono`, `--wt-space`, `--wt-duration`. Floating shadows are mixed from
`--wt-text`.

## Accessibility notes

- **Names.** The editor is a named multiline textbox with a placeholder (`aria-placeholder`); the toolbar is
  "Formatting" and controls the editor; each button's name carries its shortcut and matches its `title`.
- **Pressed state** is on `aria-pressed` and a border, not colour alone. It is read from the DOM at the caret, so
  a mark you have toggled but not typed under yet is not shown.
- **Slash menu.** It is announced when it opens and as the active option changes, through a polite status. The
  options use `aria-selected`. Not verified with a screen reader.
- **Dialog.** Native `<dialog>` with `showModal()`: focus goes to the field, Escape closes, and focus returns to
  the text with the selection restored.
- **Focus.** 2px rings with a 2px offset; inside the editor the ring is inset so the frame does not clip it.
- **Contrast.** 16 pairs in both schemes: text, muted and accent on bg, surface and surface-2; on-accent on
  accent; danger on bg and surface; border-strong, focus and accent at 3:1 or more.
- **Targets.** 36px tools; 44px under 480px of container width, where the text is 16px so iOS does not zoom.
- **Reduced motion.** `--wt-duration` is 0.

## Moving to Tiptap

The names and shapes here are chosen so the move is a swap of the engine, not a rewrite.

1. Install Tiptap and its starter set, plus the link extension, following its documentation for the version
   you use. This component contains no library code and makes no web requests.
2. Create the editor on the same container (`.wt-rte__editor`, or your own element) and pass the JSON you
   already store as its content. A document from `getJSON()` is a valid document: the node names (`doc`,
   `paragraph`, `heading`, `bulletList`, `orderedList`, `listItem`, `blockquote`, `codeBlock`,
   `horizontalRule`, `hardBreak`, `text`) and marks (`bold`, `italic`, `code`, `link`) are the starter set's.
3. Replace the body of `command(id)` with the library's chain: toggle bold, italic, code, heading with a level,
   bullet list, ordered list, blockquote and code block, set a horizontal rule, undo, redo, and set or unset a
   link. Check the exact command names in the docs of the version you installed.
4. Drive `aria-pressed` from the library's "is active" check instead of reading the DOM.
5. Keep the markup and CSS of the toolbar, the floating menu, the slash menu and the dialog. The library's
   floating-menu and suggestion helpers position and filter; the elements and classes here stay as the look.
6. Move the content rules from `.wt-rte__editor` to the element the library creates (it adds a `ProseMirror`
   class) so headings, lists, quotes and code look the same.
7. Map `wt-rte:update` to the library's update callback, and `getJSON()` to its JSON getter.

Differences to expect: the link mark carries only `href` here, while the library's default also stores `target`,
`rel` and a class; the library keeps trailing empty paragraphs and no-break spaces as typed; its paste handling
is schema-based, not the list in this file.

## How to lift it into a page

1. Copy the CSS between `/* component: start */` and `/* component: end */`.
2. Copy the markup between `<!-- component: start -->` and `<!-- component: end -->`: one root `div` and a JSON
   script (or call `setContent`).
3. Copy the script between its `component: start` and `component: end`; it starts every `[data-wt-rte]`.
4. Map the tokens to yours; `--wt-font: inherit` takes the host typeface.
5. Save what the editor reports, and store the JSON, not the HTML:

```js
const editor = document.querySelector("#bio").wtRichText;
editor.root.addEventListener("wt-rte:update", (e) => draft.save(e.detail.json));
const html = editor.getHTML();   // for display, built only from the allowed elements
```

Methods: `getJSON()`, `getHTML()`, `setContent(json)` (does not fire the event), `setEditable(boolean)`,
`focus()`. Event: `wt-rte:update` (`json`), bubbling from the root.

## Known limits

- It edits with the browser's `contenteditable` and `document.execCommand`, which are deprecated in the
  standards but implemented everywhere; their output differs between browsers. Verified in Chromium only.
  Safari and Firefox are not verified.
- Quote changes and Enter in a quote adjust the DOM directly to keep one quote of paragraphs, and inline code
  is removed by rewriting its block, so an Undo right after them can take two presses.
- Toggling a mark you have not typed under yet is not shown as pressed.
- The link dialog edits the address, not the link text; with nothing selected the address becomes the text.
- No images, tables, task lists, nested quotes, mentions, strike, underline, text colour, alignment or
  collaboration. Heading 1 is read and kept but the toolbar offers 2 and 3.
- The slash menu opens only on a top-level empty paragraph. Input method composition is skipped by the key
  handlers; that path was read, not tested. Not verified on a screen reader or a real phone.
