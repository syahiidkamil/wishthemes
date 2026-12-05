# Code block with copy

A block of source code with a quiet syntax palette, optional language tabs, line numbers, highlighted
lines, a Wrap switch and a Copy button that still gives a way out when the clipboard is blocked. It
colours the code itself with a small built-in tokenizer (bash, JavaScript, JSON, Python, shell sessions),
so a page needs no highlighter library to show a short snippet.

**Use it** for the snippets in documentation, onboarding and settings pages: an API call in three
languages, a config file, a terminal session someone will paste.

**Do not use it** when:

- The code is long or editable. This is a display component; for a file viewer or an editor use a real
  one (CodeMirror, Monaco).
- You need accurate highlighting for many languages or full grammars. The tokenizer is regular expressions
  only (see "Moving to a highlighter" below).
- The text is one command inside a sentence. Use inline `<code>`.

## Behaviour

**Pattern.** No WAI-ARIA Authoring Practices pattern covers a code block itself. The language tabs follow
the APG Tabs pattern with automatic activation; Copy and Wrap are plain buttons (Wrap is a toggle button
with `aria-pressed`). The scrolling code area follows the usual "named scroll region" advice: it is
focusable only while it scrolls.

What must work:

1. A block with several languages has a tablist, one tab per language, roving `tabindex` (0 on the selected
   tab, -1 on the rest), Left and Right moving and selecting (wrapping at the ends), Home and End, and
   exactly one visible panel. Tab leaves the tablist for the next control.
2. A block with one language shows a title (a file name) instead of tabs and has no tablist.
3. Copy puts the active panel's source on the clipboard: no line numbers, no prompts, no command output,
   indentation and newlines kept exactly.
4. Copy confirms with a changed label ("Copied") for two seconds and a message in a polite live region
   ("Copied JavaScript to the clipboard."). Focus stays on the button.
5. When the Clipboard API is refused the component tries a hidden textarea and `execCommand("copy")`. When
   that fails too it selects the code, shows "Press Ctrl+C" (or Cmd+C), and says so in the live region. It
   never fails silently.
6. A panel with no code shows a message; Copy and Wrap are disabled while it is open and return when a
   panel with code is selected.
7. Line numbers and the shell prompt are generated content: never selected, never copied. Highlighted lines
   show an accent bar and a different ground, and are also announced as text ("Lines 2 to 3 are
   highlighted.") through `aria-describedby`.
8. Wrap is a toggle (`aria-pressed`). Off, long lines scroll sideways inside the block and the block becomes
   a named, focusable region (arrow keys scroll it) only while it overflows. On, lines fold with a hanging
   indent beside the line numbers and nothing scrolls sideways.
9. In a shell session, lines starting with `$ ` are commands (prompt in the gutter), lines continuing a
   trailing backslash are part of the command, and every other line is muted output. Copy takes the
   commands only.
10. Under 480px of container width the tabs take a full row, the buttons their own row, and every target is
    44px high.

## Anatomy

```
figure.wt-code[data-wt-code]            root; container for the 480px query; aria-label names the block
├─ .wt-code__bar
│  ├─ .wt-code__tabs[role=tablist]      language tabs (or p.wt-code__title for one language)
│  │  └─ button.wt-code__tab[role=tab]
│  └─ .wt-code__actions
│     ├─ button[data-action=wrap]       toggle, aria-pressed
│     └─ button[data-action=copy]       label swaps Copy / Copied / Press Ctrl+C; hidden " code" suffix
├─ .wt-code__panel[role=tabpanel]       one per tab; a lone panel has no role
│  └─ pre.wt-code__pre > code[data-lang][data-highlight]
│     └─ span.wt-code__line × n         inline-blocks separated by real newlines
└─ [data-live]                          visually hidden role="status"
```

Attributes you write:

| Where | Attribute | Effect |
|---|---|---|
| `figure` | `data-wt-code` | Initialises the block |
| `figure` | `data-line-numbers` | Shows line numbers |
| `figure` | `aria-label` | Names the block (also names the scroll region) |
| `code` | `data-lang` | `bash`, `javascript`, `json`, `python`, `shell-session`; anything else is plain text |
| `code` | `data-highlight` | Lines to mark, `"2,4-6"` |
| `tab` | `aria-selected="true"` | Which tab starts selected (default the first) |

The code goes inside `<code>` as plain text. Escape `<` and `&` as you would anywhere in HTML. Leading blank
lines, trailing whitespace and the indentation your markup adds are removed before the code is shown.

## States

| State | What shows | How to reach it |
|---|---|---|
| Default | First tab selected, code coloured, line numbers if enabled | Load |
| Tab selected | Underline in accent, weight 600; one panel visible | Click or arrow keys |
| Highlighted lines | `--wt-bg` ground and a 3px accent bar, plus a text note for screen readers | `data-highlight` |
| Copied | Check icon, label "Copied", button ground and border change; reverts after 2s or on tab change | Copy succeeds |
| Manual copy | Warning border and text, label "Press Ctrl+C", code selected; reverts after 6s or on tab change | Every copy strategy failed |
| Wrap on | `aria-pressed="true"`, lines fold | Wrap button |
| Scrolling | Code area is a named region and a tab stop | Content wider or taller than the box (max height 26rem) |
| Empty panel | Message in the panel, Copy and Wrap disabled | A panel without `<code>` |
| Single language | Title instead of tabs | No tablist in the markup |
| Shell session | Prompt gutter, muted output, copy takes commands only | `data-lang="shell-session"` |
| Narrow | Stacked bar, 44px targets | Container under 480px |

## Tokens it reads

`--wt-surface` (block and bar ground), `--wt-bg` (highlighted lines, pressed buttons), `--wt-surface-2`
(tab and button hover), `--wt-text`, `--wt-muted` (line numbers, comments, output, unselected tabs, pressed
borders), `--wt-border`, `--wt-accent` (selected tab, keywords, flags, the highlight bar),
`--wt-success` (strings), `--wt-warning` (numbers, literals, variables, the manual-copy state),
`--wt-focus`, `--wt-radius`, `--wt-font`, `--wt-font-mono`, `--wt-space`, `--wt-duration`.

Syntax colour is only those five hues plus weight and style, so the palette follows whatever the host maps
the tokens to. `--wt-danger`, `--wt-on-accent`, `--wt-border-strong` and `--wt-radius-sm` are not used.

## Keyboard

| Key | Where | Result |
|---|---|---|
| Tab / Shift+Tab | anywhere | Selected tab, Wrap, Copy, then the code area (only while it scrolls) |
| Left / Right | tab | Selects the previous or next tab and moves focus; wraps at the ends |
| Home / End | tab | First or last tab |
| Enter or Space | Copy | Copies the active panel. Focus stays on the button |
| Enter or Space | Wrap | Toggles wrapping |
| Arrow keys, Page Up and Down, Home and End | code area (focused) | Native scrolling |

## Accessibility notes

- **Tabs.** `role="tablist"` with a name ("Language"), `role="tab"` with `aria-selected`, `aria-controls`
  and a roving `tabindex`, and `role="tabpanel"` labelled by its tab. Activation is automatic because the
  panels are already in the page, so showing one costs nothing. A panel is not a tab stop; the code area
  inside it is, when it scrolls.
- **Names.** The block is a `<figure>` named by `aria-label`. Copy reads "Copy code": the visible word
  "Copy" plus a visually hidden " code", so the name contains the visible label. While it reads "Copied" or
  "Press Ctrl+C" the name follows the visible text.
- **Live region.** One polite `role="status"` per block. It announces the copy result and the manual-copy
  instruction, and says nothing on load or when tabs change.
- **Scroll region.** The `<pre>` gets `role="region"`, `tabindex="0"` and an `aria-label` ("Webhook
  delivery log code") only while it overflows, so nobody meets an empty tab stop and keyboard users can
  scroll long code.
- **Highlighted lines** are shown by ground and bar, and described in text for assistive technology
  (`aria-describedby`). The bar does not rely on hue: it is a 3px edge and a changed ground. In forced
  colours it becomes a system-colour border.
- **Selection by hand.** Lines are inline blocks joined by real newlines, so a manual selection copies
  line breaks, and the generated numbers and prompts stay out of it.
- **Colour is never alone.** Syntax colour is decoration; the code reads the same in grey. Output lines in a
  session are separated by position and the missing prompt as well as by their muted colour.
- **Contrast.** Every token colour passes 4.5:1 on `--wt-surface` and on `--wt-bg` in both themes
  (`--wt-success` 4.91, `--wt-warning` 5.48, `--wt-accent` 5.63, `--wt-muted` 5.57 in light on surface). The
  highlight ground is `--wt-bg`, not `--wt-surface-2`, because strings on `--wt-surface-2` in light
  would measure 4.49:1. Pressed and copied borders use `--wt-muted`, the specimen's choice;
  `--wt-border-strong` now clears 3:1 on every ground (3.47:1 on `--wt-surface` in light).
- **Targets.** Controls are 36px, tabs 44px, and everything is 44px in the narrow layout.
- **Reduced motion.** `--wt-duration` drops to 0; the component has no other animation.

## How to lift it into a page

1. Copy the CSS between `/* component: start */` and `/* component: end */` in the `<style>` block.
2. Copy the markup between `<!-- component: start -->` and `<!-- component: end -->` for one block (the
   specimen has seven, from single-language to tabbed). Change the `aria-label`, the tab names and the
   code. Keep the tab and panel counts equal and in the same order.
3. Copy the script between `/* component: start */` and `/* component: end */` and load it after the
   markup. It initialises every `[data-wt-code]`. Remove the specimen-only scripts and `id="create-webhook"`.
4. Define the Plain Stock tokens on `:root`, or map them (`--wt-accent: var(--brand-600)`), and set
   `--wt-font: inherit` if the host should supply the UI face. The code always uses `--wt-font-mono`.
5. Icons are Tabler (outline, MIT), inline, with the licence comment above the markup.

The script puts a small API on each block (nothing goes on `window`):

```js
const block = document.querySelector("#create-webhook").wtCode;
block.select(1);      // second tab
block.copy();         // same as pressing Copy
block.setWrap(true);

// Replace the copy strategy, for example to log it or to use a host clipboard helper.
block.writeText = async (text) => myClipboard.write(text);   // reject or return false to fail
```

One bubbling event from the block: `wt-code:copy` with `detail: { ok, label, text }`.

## Moving to a highlighter

The built-in tokenizer is about 60 lines and covers five languages by regular expression. It does not
parse: template-literal interpolation, nested strings and unusual syntax are coloured by simple rules. To
use Shiki or Prism instead, run it at build time to produce `<span class="wt-code__line">` elements with
token spans (`t-key`, `t-str`, `t-num`, `t-com`, `t-flag`, `t-var`, `t-cmd`, `t-dim`) or map its classes to
those, and delete `tokenize`. `buildPanel` already takes the plain text for copying from the source before
it is replaced, so keep that part and skip only the line building.

## Known limits

- Highlighting is approximate. `$VARIABLE` inside a double-quoted bash string is part of the string colour,
  and JavaScript regular expression literals are not recognised.
- One copy action per block (the active panel). There is no "copy this line" or per-file copy for several
  files in one block.
- Tabs are not synchronised between blocks on a page (a docs site usually does this with a stored language
  preference; the component leaves it to the host).
- The manual-copy selection covers the whole code area, so for a shell session it includes the output
  lines; only the button copies commands alone.
- Highlighted lines are fixed in the markup; there is no focus or diff markup (`+` and `-` lines).
- Wrap is per block and is not remembered.
- Uses container queries (Chrome and Edge 105, Safari 16, Firefox 110).
