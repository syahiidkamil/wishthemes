# Breadcrumbs

A trail of links that shows where the current page sits in a site and takes people back up it. The last item
is the current page. A trail with too many levels folds its middle into one button, and a narrow container
folds it sooner.

**Use it** on sites and apps with three or more levels of hierarchy (documentation, a shop's categories, a
file tree), where people arrive from search and need to see the context.

**Do not use it** when:

- The site is flat, or has two levels. A single "Back to Guides" link is clearer.
- The trail would show the path the person took (history). Breadcrumbs show where the page lives, not where
  the visitor has been.
- You need to switch between sibling pages. That is a navigation menu or tabs.

## Behaviour

Pattern: WAI-ARIA Authoring Practices, Breadcrumb.

What must work:

- A `nav` landmark with an `aria-label`, holding an ordered list of links. The last item has
  `aria-current="page"` and is plain text, not a link.
- Separators are drawn with CSS, never typed, so a screen reader hears only the names.
- Folding: past `data-max` levels (4 by default) the middle crumbs hide behind a button that says how many it
  holds. Activating it shows them in place and moves focus to the first revealed crumb. A fold that would
  hide one crumb is skipped, because it saves no room.
- A trail that still wraps onto a second row folds one more level at a time, down to the first crumb, the
  button and the last crumb. It re-measures when the container resizes. Under 480px targets grow to 44px and
  labels shorten sooner.
- A label too long for its limit is cut with an ellipsis, and its full text moves to a `title`.
- An icon-only first crumb (Home) takes its name from `aria-label`; chevron or slash separators; right to
  left layouts flip the separators.

## Anatomy

```
nav.wt-bc[data-wt-breadcrumbs]            landmark and container for the 480px query
│   data-max="4"                          levels before folding (minimum 3)
│   data-separator="slash"                optional; the default is a chevron
└─ ol.wt-bc__list
   ├─ li.wt-bc__item > a.wt-bc__link > span.wt-bc__text     one per ancestor
   ├─ li.wt-bc__item--more > button.wt-bc__more               added by the script when folded
   └─ li.wt-bc__item > span.wt-bc__current[aria-current=page] > span.wt-bc__text
```

The markup is complete without the script: a trail with every level, readable and linkable. The script only
folds and measures.

## States

| State | What shows | How to reach it |
|---|---|---|
| Default | Links in `--wt-muted`, underlined; the current page in `--wt-text`, semi-bold | Any trail up to `data-max` levels |
| Hover | Surface tint, text in `--wt-text`, the underline takes the text colour | Pointer over a link |
| Focus | 2px `--wt-focus` ring, 2px offset | Keyboard focus |
| Folded | First crumb, a button with three dots, then the last levels | More levels than `data-max` |
| Expanded | Every level in place; the button is gone | Activate the button, or `expand()` |
| Long label | Ellipsis, full text in a title | A label past 26ch (40ch for the current page) |
| Icon crumb | A 16px home icon in place of the first label | An `svg` inside the first link, with `aria-label` |
| Single level | Only the current page | One item |
| Narrow | Folds further until the trail fits one row; 44px targets | Container too narrow for the trail, and under 480px for the targets |

## Tokens it reads

`--wt-bg` (the fold button), `--wt-surface-2` (hover tint), `--wt-text`, `--wt-muted` (links, button),
`--wt-border-strong` (separators, link underline, button border), `--wt-focus`, `--wt-radius-sm`,
`--wt-font`, `--wt-space`, `--wt-duration`.

It reads nothing else.

## Keyboard

Every control is a normal Tab stop and keeps its native keys.

| Key | Where | Result |
|---|---|---|
| Tab / Shift+Tab | anywhere | Each ancestor link in order, and the fold button when present. The current page is not a stop |
| Enter | link | Follows it |
| Enter or Space | fold button | Shows every hidden level in place; focus moves to the first one revealed |

## Accessibility notes

- **Landmark.** `nav` with an accessible name ("Breadcrumb"). If a page has two trails, or a second `nav`
  with the same name, make the names different.
- **Current page.** `aria-current="page"` on the last item. It is text here; if you want it to be a link
  (some sites do, so the page can be copied or refreshed), keep the attribute on the link.
- **Separators.** An `::after` on each crumb but the last, drawn with borders, so there is no text to read
  and nothing to select, and a wrapped row never starts with a separator.
- **Fold button.** A native button named "Show 4 more levels" with `aria-expanded="false"` and `aria-controls`
  listing the hidden items, which stay `hidden` in the DOM until it is used, so they are out of the reading
  order and the Tab order. Activating removes the button and moves focus, so focus is never lost.
- **Truncation.** The `title` is a convenience for pointer users; the full text is in the page for screen
  readers either way.
- **Contrast.** Links (`--wt-muted` on `--wt-bg`) 6.0:1 in light, 7.5:1 in dark; on the hover tint
  (`--wt-surface-2`) 5.1:1 and 5.8:1. Separators and the button border (`--wt-border-strong` on `--wt-bg`)
  3.75:1 and 4.15:1.
- **Targets.** 36px high; 44px in a container under 480px.
- **Forced colours.** The separators take `CanvasText`.
- **Reduced motion.** `--wt-duration` drops to 0.

## How to lift it into a page

1. Copy the CSS between `/* component: start */` and `/* component: end */` in the `<style>` block.
2. Copy the markup between `<!-- component: start -->` and `<!-- component: end -->`: one `nav`. Write one
   `li` per level, ancestors as links and the current page as `span[aria-current="page"]`. Drop the icon
   comment if you do not use the Home icon.
3. Copy the script between `/* component: start */` and `/* component: end */`. It starts every
   `[data-wt-breadcrumbs]` and keeps the instance on the nav as `nav.wtBreadcrumbs`.
4. Define the Plain Stock tokens on `:root`, or map them to yours, and set `--wt-font: inherit`.
5. Remove the specimen-only click handler that keeps the example links on the page.

```js
const trail = document.querySelector("#trail").wtBreadcrumbs;
trail.expand();     // show every level
trail.collapse();   // fold again
```

Event, bubbling from the nav: `wt-breadcrumbs:expand`.

Search engines read a trail better with structured data. Add it next to the markup:

```html
<script type="application/ld+json">
{ "@context": "https://schema.org", "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Docs", "item": "https://example.com/docs/" },
    { "@type": "ListItem", "position": 2, "name": "Guides", "item": "https://example.com/docs/guides/" },
    { "@type": "ListItem", "position": 3, "name": "Staging environments" }
  ] }
</script>
```

## Known limits

- The folded levels open in place, not in a menu, so the row grows when expanded. There is no button to fold
  it again; call `collapse()` from your own control if you need one.
- Folding stops at first, button, last. A trail whose three remaining labels are still too wide wraps onto a
  second row instead; the labels are also cut at 26 and 40 characters to make that rare.
- Fitting is measured by looking for a wrapped row after each fold, so it costs a few layout passes at start
  and on each width change. That is nothing for one trail.
- The trail is read once at start. Rebuild the nav to change its levels.
- Truncation uses CSS `ch` limits (26 and 40 characters), tuned for Latin text.
- Uses container queries and `:dir()` (Chrome and Edge 120, Safari 16.4, Firefox 49 for `:dir`, 110 for
  container queries).
