# Empty state block

What a screen shows when it has nothing to list: a drawing, a title, one sentence, a primary
action and an optional secondary one. Four variants share one piece of markup: **first use**,
**no results**, **error** and **no permission**. There are two sizes: **full**, centred, for a page
or a main panel, and **compact**, with the drawing beside the words, for side panels, table bodies
and menus. The markup and CSS are the component. A short optional script gives async actions
(retry, request access) a busy state.

The drawings are the catalog's own empty-state assets, pasted inline so they take the page's
colours. Both themes come from the same tokens.

**Use it** wherever a list, table, search or page can legitimately be empty, or cannot load or
show its content, and you can tell the person what to do next.

**Do not use it** for a short wait (show the content's own loading skeleton), for a form
validation error (put it by the field), for a whole-site 404 page (a full page with navigation,
not a block inside one), for a toast or confirmation, or when the only honest next step is
"nothing". Then a single line of text is better than a drawing.

## Anatomy

```
.esb  (the block; also a size container, so it adapts to the box it sits in)
└── .esb-inner
    ├── .esb-art            aria-hidden; one pasted SVG; maps the asset's colour properties
    ├── .esb-title          a heading, at whatever level fits your outline
    │   └── .esb-query      optional: the person's own words, echoed
    ├── .esb-text           one sentence: why it is empty, or what to try
    ├── .esb-actions
    │   ├── .esb-btn.esb-btn--primary    the next step (a link or a button)
    │   └── .esb-btn                     optional second step
    └── [data-esb-live]     optional, visually hidden, aria-live="polite": busy and outcome messages
```

Modifiers: `.esb--compact` for the compact size, `.esb-art--small` for a 160px drawing in the full
size. `data-variant` records the variant but changes no styling.

## Variants and their drawings

| Variant | Drawing (full / compact) | Write it like |
|---|---|---|
| First use | `empty-state-first-run.svg` / `-small.svg` | Title says what will live here, as the first action ("Send your first invoice"). Primary creates; secondary imports. |
| No results | `empty-state-no-results.svg` / `-small.svg` | Echo the query in `.esb-query` (set with `textContent`). Primary clears the search or filter. |
| Error | `empty-state-404.svg` / `-small.svg` | Say what failed in plain words and that nothing was lost. Primary retries (with the busy state); secondary goes somewhere that explains. |
| No permission | `empty-state-404-small.svg` in both sizes | Name the area and who has access. Primary requests access and then stays disabled ("Access requested"); secondary goes back. |

No permission draws nothing new: it reuses the small 404 drawing (a route that leaves the map),
at 160px in the full size with `.esb-art--small`.

## States

| State | How | Look |
|---|---|---|
| Full | default | centred column, 240px drawing, 18/28 title, text up to 48 characters a line, actions in a centred row |
| Compact | `.esb--compact` | 96px drawing in a left column, 14/20 title, actions left-aligned |
| Narrow container | automatic, below 360px of the block's own width | compact stacks (80px drawing on top). Full-size actions stack and stretch to 320px at most. |
| Long content | automatic | titles balance over lines (`text-wrap: balance`), long words and queries break (`overflow-wrap: anywhere`), buttons wrap their labels |
| Action: hover | pointer | primary darkens toward `--wt-text`; secondary fills `--wt-surface-2` |
| Action: focus | `:focus-visible` | 2px `--wt-focus` ring, 2px offset |
| Action: busy | `data-busy` + `aria-disabled="true"`, set by the script | Keeps the primary colour, shows a spinner and the busy label ("Trying again"). Further presses are ignored. |
| Action: disabled | `aria-disabled="true"` | `--wt-surface-2` fill, `--wt-muted` text, `not-allowed` cursor. Stays focusable, and clicks are blocked by the script. |
| Touch | under 560px wide, or `pointer: coarse` | 44px button height (36px otherwise) |

## Tokens it reads

| Token | Used for |
|---|---|
| `--wt-text` | title, secondary button text |
| `--wt-muted` | sentence, disabled text, and the drawing's line work (see below) |
| `--wt-bg` | secondary button fill |
| `--wt-surface-2` | secondary hover, disabled fill |
| `--wt-border` | disabled border |
| `--wt-border-strong` | secondary button border; the drawing's tint plate (see below) |
| `--wt-accent`, `--wt-on-accent` | primary button; the drawing's one focal mark |
| `--wt-focus` | focus ring |
| `--wt-radius` | buttons |
| `--wt-font`, `--wt-space`, `--wt-duration` | type, every gap, hover fade (zero under reduced motion) |

### How the drawing takes the tokens

The empty-state SVGs read their own properties, each with a fallback: `--wt-ink` (line work),
`--wt-accent` (the focal mark) and `--wt-tint` (the offset plate, drawn at 16%). `--wt-surface`
is mapped too, so a revision of the art that fills shapes with it stays in the same family. The
wrapper maps them onto the component tokens:

```css
.esb-art {
  --wt-ink: var(--wt-muted);           /* line work in the secondary text colour */
  --wt-tint: var(--wt-border-strong);  /* offset plate, 16% in the art */
  --wt-surface: var(--wt-border-strong);
  /* --wt-accent is not set: the art inherits the page's --wt-accent. */
}
```

Do not write `--wt-accent: var(--wt-accent)` on the wrapper. A custom property that refers to
itself is a cycle, which makes it invalid, and the SVG then falls back to its own hard-coded
accent. The specimen's test checks that the focal mark is painted in `--wt-accent` in both themes.

Overriding `--wt-surface` on `.esb-art` affects only what is inside the wrapper (the SVG), not the
page around it.

### Contrast (verified, both themes)

Text on bg 15.3:1 or better; muted on bg 6.03:1 or better; on-accent on accent 6.09 (light) and
7.85 (dark); muted on surface-2 (disabled) 5.09 or better; secondary border on bg 3.75 or better;
focus ring on bg 6.09 or better. The drawing is decorative and hidden, so it is not held to a
contrast ratio.

## Keyboard

| Key | Where | Result |
|---|---|---|
| Tab, Shift+Tab | the block | Primary action, then secondary, in reading order. The drawing and text are not stops. |
| Enter | link action | Follows it |
| Enter, Space | button action | Activates it |
| Enter, Space | busy or disabled action | Nothing. Focus stays on the button, which still announces its state. |

The block traps nothing and moves no focus by itself. When it replaces content because of
something the person did, move focus yourself (see below).

## Accessibility notes

- **Drawing.** `.esb-art` is `aria-hidden="true"`: the title already says what the picture
  shows. The SVG keeps its own `role="img"` and `<title>` from the asset file, which the wrapper
  hides. `pointer-events: none` on the SVG stops its `<title>` from showing as a hover tooltip.
- **Heading.** `.esb-title` is a real heading. Choose the level from where the block sits
  (h2 for a page's main area, h3 or h4 inside a panel).
- **Announcing the change.** A live region only speaks if it exists before its text changes, so
  a block inserted into the page is not announced on its own. Keep a persistent polite region in
  the container that changes (the search demo uses one under the list: "6 invoices", "No invoices
  match") and update it after the swap, debounced while typing.
- **Focus after a swap.** If the person's action removes the element they were on (deleting the
  last row, a retry that succeeds), focus the new content's heading (`tabindex="-1"`) or the
  block's primary action. Never leave focus on a removed node. The error demo moves focus to the
  "Invoices loaded" heading. Clear search returns focus to the search field.
- **Busy and disabled** use `aria-disabled="true"`, not `disabled`, so the button keeps focus and
  is still found by a screen reader. The script blocks activation in the capture phase, before
  your own handlers run.
- **Echoed queries** go in with `textContent`, never `innerHTML`. The test types
  `<b>"x"` and checks that it shows as text.
- **Motion.** The spinner stops under `prefers-reduced-motion` (the busy label still says
  what is happening). The hover fade reads `--wt-duration`, which is zero there.
- **Forced colours.** Buttons keep visible borders, and disabled uses `GrayText`.

## Lift it into a page

1. Copy the fenced blocks from `index.html`: the styles between `component: start (styles)` and
   `component: end (styles)`, one block's markup from the `component: start (markup)` fence (the
   other specimen blocks use the same structure), and, if you have async actions, the script
   between `component: start (script)` and `component: end (script)`. Leave the specimen code.
2. Paste the drawing for your variant into `.esb-art`, straight from
   `src/content/assets/empty-state-*/`. If one page holds the same drawing twice, the no-results
   drawing's clip-path ids must be renamed in the second copy (`wt-a001-out` to `wt-a001-out-2`,
   with its `url(#...)` references), because ids must be unique on a page. The specimen does
   exactly this.
3. Define the `--wt-*` tokens (copy the `:root` blocks) or map them to your theme. Keep the
   `.esb-art` mapping, or point `--wt-ink` and `--wt-tint` at your own colours.
4. Write the words: a title that names the situation, one sentence, actions that are verbs.
5. Async actions (optional): mark the button and give it a label span.

   ```html
   <button type="button" class="esb-btn esb-btn--primary"
           data-esb-action="retry" data-esb-busy-label="Trying again">
     <svg class="esb-icon esb-spin" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9"/></svg>
     <span class="esb-btn-label">Try again</span>
   </button>
   <p class="esb-vh" aria-live="polite" data-esb-live></p>
   ```

   ```js
   block.addEventListener("esb:action", (e) => {
     if (e.detail.action === "retry") e.detail.waitUntil(loadInvoices());
   });
   block.addEventListener("esb:settled", (e) => {
     if (!e.detail.ok) e.detail.announce("Still not loaded. Try again in a moment.");
   });
   ```

   While the promise runs, the button is busy and ignores presses, and the busy label is announced
   in `[data-esb-live]`. Afterwards the button returns to normal, unless you set
   `aria-disabled="true"` in `esb:settled`, as the access request does. The listener is
   delegated from `document`, so blocks added later work without setup.

## Known limits

- The drawing must be pasted inline to take the tokens. As an `<img>` it shows the asset's
  fallback colours.
- No variant-specific colour: an error is not red. The words and the drawing carry it, so a
  transient failure does not look like an alarm. Add a `--wt-danger` treatment yourself if your
  product needs one.
- There is no dismiss or "don't show again". First-use states disappear when there is content.
- The script does not time out a promise that never settles. Your request code owns timeouts.
- Container queries are required for the narrow layouts (all current browsers). Without them,
  the block keeps its wide layout.
