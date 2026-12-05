Sixty everyday interface icons and five filled twins, drawn as one family on a 20 unit grid: navigation, actions, status, communication, media, commerce, files, people, environment, time and social. Every stroke is 1.5 with flat (butt) ends and sharp (miter) corners, so the set sits well beside flat-terminal type such as Overpass, Inter or IBM Plex Sans. The art reads only `currentColor`, so the icons take the colour of the text around them, and one custom property, `--icon-stroke`, changes the weight of the whole set.

## Files

Each icon is its own file, `<id>.svg`, about 0.3 to 0.8 KB. `sprite.svg` (26 KB) holds all 65 as `<symbol>` elements with the same ids. `preview.png` (1440 wide) shows every icon at 20px with its id.

| Group | Ids |
|---|---|
| Navigation | `menu` `home` `arrow-left` `arrow-right` `arrow-up` `arrow-down` `chevron-left` `chevron-right` `chevron-up` `chevron-down` `more-horizontal` `external-link` `log-in` `log-out` `globe` `map-pin` |
| Actions | `search` `check` `x` `plus` `minus` `pencil` `trash` `copy` `download` `upload` `link` `eye` `filter` `refresh` `lock` `settings` |
| Status | `bell` `info` `check-circle` `alert-triangle` `alert-circle` `x-circle` `shield-check` `help-circle` |
| Communication | `mail` `phone` `message-circle` `send` |
| Media and commerce | `play` `image` `shopping-cart` `credit-card` |
| Files | `file` `folder` |
| People | `user` `users` |
| Environment and time | `sun` `moon` `calendar` `clock` |
| Social | `heart` `star` `bookmark` `share` |
| Filled twins | `bell-filled` `heart-filled` `star-filled` `bookmark-filled` `check-circle-filled` |

## Colour and weight

| Property | Fallback | Role |
|---|---|---|
| `color` (read as `currentColor`) | the surrounding text colour | Every stroke and fill. Set `color` on the icon or any parent. |
| `--icon-stroke` | `1.5` | Stroke width in screen pixels. `1` for a light look, `2` for a heavy one. Fills (dots, the filled twins) do not change. |

The stroke width does not scale with the icon (`vector-effect="non-scaling-stroke"`): it is 1.5 screen pixels at 16, 20 or 24px alike, so a row of mixed sizes keeps one line weight.

## Inline

Paste the file's markup where the icon goes. It already carries `aria-hidden="true"`; set the size with `width` and `height` or with CSS:

```html
<button class="btn">
  <!-- contents of search.svg -->
  Search
</button>
```

```css
.btn svg {
  width: 20px;
  height: 20px;
  flex: none;
}
.toolbar {
  --icon-stroke: 1.25;
}
```

## From the sprite

Serve `sprite.svg` from your own site and point `<use>` at an id. Colour and `--icon-stroke` reach the icon the same way as inline:

```html
<svg width="20" height="20" aria-hidden="true"><use href="/icons/sprite.svg#bell"/></svg>
```

Or paste the whole sprite once near the top of `<body>` (it hides itself) and use `href="#bell"`. Browsers only load an external sprite from the same origin, so a sprite on another domain will not show: copy it to your own site or inline it. Both routes were checked in Chromium against the single files: every icon renders, with at most a 2 out of 255 antialiasing difference on a few edge pixels.

## Sizes

- **20px and 24px at 1x, any size at 2x (retina).** Edges fall on whole units of the grid, so at 20px they land on whole pixels and stay crisp.
- **16px at 1x works but is soft.** One unit is 0.8px there, so edges smear to grey and the flat ends blur. The busiest icons (`globe`, `users`, `shopping-cart`) start to fill in. Prefer 20px in dense tables and toolbars.
- At large sizes the line stays 1.5px, so it looks lighter as the icon grows. Raise `--icon-stroke` with the size when you want the drawing to scale as a whole.

## Names and aliases

The ids follow the older, widely used names. If your code uses the newer container-first names, map them like this:

| Id in this set | Alias |
|---|---|
| `home` | `house` |
| `check-circle` | `circle-check` |
| `alert-triangle` | `triangle-alert` |
| `x-circle` | `circle-x` |
| `alert-circle` | `circle-alert` |
| `more-horizontal` | `ellipsis` |
| `filter` | `funnel` |

## Drawing rules

- 20 unit canvas with a 16 unit live area (2 to 18). Keylines: circle 16, square 14, tall 12 by 16, wide 16 by 12.
- One 1.5 stroke, centred, with butt caps and miter joins (limit 4). Outer edges sit on whole units, so centre lines fall on .25 or .75.
- Angles of 0, 45 and 90 degrees and circular arcs. The warning triangle, the play triangle, the star and the paper plane are the named exceptions.
- 45 degree ends sit on .5 so their outer corners land on whole units. The x, check and chevrons share one span, 3.5 to 16.5.
- Gaps of at least 2 units, dots 2 units across. A hole smaller than 2.5 units becomes a dot.
- Solid parts (the calendar header, gear teeth, pencil cone, card stripe, phone cups) are fills, never two strokes that only touch, so no seam opens at any size.

## Accessibility

- Next to a visible label, keep `aria-hidden="true"` and let the text speak.
- For an icon-only button, put the name on the button, not the icon: `<button aria-label="Delete invoice">` with the `trash` icon inside.
- When an icon stands alone and carries meaning (a status in a table cell, say), drop `aria-hidden` and add `role="img"` and `aria-label="Overdue"` to the `<svg>`.
- Do not use colour alone for status. `check-circle`, `alert-triangle` and `x-circle` already differ in shape, so keep the shape and the colour together.

## Tips

- Align an icon to text with `display: block` on the svg inside a flex row with `align-items: center`. The icons are already centred in their box, so no nudging is needed.
- Use the filled twin for an on state (a saved bookmark, a liked item, a starred row) and the line icon for off. They are the same size, so nothing shifts when they swap.
- `check-circle-filled` knocks the tick out of the disc, so the page colour shows through it. Put it on a plain surface.

## Origin and licence

The set is original work. Each icon was drawn from the real object or the trade's own symbol, with Lucide, Tabler, Heroicons, Feather and Phosphor closed, and compared with them only after drawing:

- **Path data.** No path in this set is identical to one in lucide-static or @tabler/icons. One part lines up with Lucide after scaling: the x inside `x-circle`. An x in a ring with a 2 unit gap has only one possible span, and it lands on Lucide's. The ring itself differs.
- **Stroke overlap.** Measured on stroke rasters at 8x, no object icon reaches an overlap of 0.8 with Lucide or with Material Symbols Sharp. The arrows, chevrons, `x`, `check`, `plus`, `minus`, `more-horizontal`, `home`, `heart` and `star` are simple enough that any set draws them alike, and were not held to that line.

MIT licensed, like the rest of Wish Themes.
