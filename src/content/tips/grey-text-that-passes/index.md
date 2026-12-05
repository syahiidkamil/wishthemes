---
title: "Grey text that still passes contrast"
description: "Keep muted text quiet and readable: measure each grey on every background it sits on, and hold body text to 4.5:1 under WCAG 2.2."
date: "2026-12-05"
tags: ["contrast", "accessibility", "colour", "typography"]
themes: ["crm-dashboard", "tech-conference-site", "mobile-app-landing", "accounting-dashboard", "coffee-subscription-store", "web-analytics-dashboard"]
cover: "cover.png"
sources:
  - title: "WCAG 2.2, Success Criterion 1.4.3 Contrast (Minimum)"
    url: "https://www.w3.org/TR/WCAG22/#contrast-minimum"
  - title: "WCAG 2.2, Success Criterion 1.4.11 Non-text Contrast"
    url: "https://www.w3.org/TR/WCAG22/#non-text-contrast"
  - title: "Understanding Success Criterion 1.4.3: Contrast (Minimum)"
    url: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html"
  - title: "Understanding Success Criterion 1.4.11: Non-text Contrast"
    url: "https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html"
  - title: "WCAG 2.2, definition of relative luminance"
    url: "https://www.w3.org/TR/WCAG22/#dfn-relative-luminance"
---

A grey for dates and captions gets approved on a white card. A month later the same grey shows up on an off-white sidebar, and someone on a dim laptop can no longer read when an invoice is due. Nobody changed the grey. They changed what it sits on.

Muted text can stay quiet and still pass WCAG 2.2 AA, as long as you measure each grey against every background it actually sits on.

![The programme section of Joinery 2027, the conference site theme, with talk descriptions and speaker roles in muted grey on a cool off-white ground](cover.png)

## WCAG 2.2 AA asks 4.5:1 for text and 3:1 for controls

WCAG 2.2 sets these minimums at level AA. They are ratios between the relative luminance of two colours, from 1:1 (no difference) to 21:1 (black on white).

| What | Minimum | Where it comes from |
|---|---|---|
| Body text, labels, captions, placeholders | 4.5:1 | 1.4.3 Contrast (Minimum) |
| Large text: 24px and up, or 18.5px and up in bold | 3:1 | 1.4.3, the large-scale exception |
| Borders and parts that identify a control, focus rings, chart marks you need to read | 3:1 | 1.4.11 Non-text Contrast |
| Disabled controls, pure decoration, logos | No requirement | Exceptions in 1.4.3 and 1.4.11 |

The pixel sizes come from W3C's own explanation of the criterion: 18 point and 14 point bold are roughly 24px and 18.5px in CSS. The same page says placeholder text counts as text, which surprises people. A search field whose hint is pale grey has to clear 4.5:1 like any other line.

A threshold is a threshold. 4.39:1 looks close to 4.5:1 on a calculator, and it is still a fail.

## A grey that passes on white can fail on off-white

Here is the classic failure. A light grey, `#9CA3AF`, reads as elegant on a designer's bright screen. On white it measures 2.54:1. On a panel only a shade off white, `#F9FAFB`, it drops to 2.43:1. Neither is close.

A darker grey does better, but watch the margin shrink as the ground darkens:

| Grey | On white `#FFFFFF` | On `#F9FAFB` |
|---|---|---|
| `#9CA3AF` | 2.54 (fails) | 2.43 (fails) |
| `#6B7280` | 4.83 | 4.63 |

That second row is the trap. `#6B7280` passes on both, so it gets approved, and later someone puts it on a hover row or a tinted card that is a step darker again, where nobody measured it.

The catalog's themes deal with this by measuring pairs, not colours. [Joinery 2027](/themes/tech-conference-site), a conference site, has a faint grey (`#636E77`) for placeholders and separators. It measures 5.21:1 on the white surface and 4.77:1 on the page ground, but 4.39:1 on the darker "sunken" panel used for tabs and tags. So its `design.md` says plainly: faint never goes on sunken. Lead copy and meta use a darker muted grey (`#4E5961`, 6.04:1 even on sunken).

[Ferrule CRM](/themes/crm-dashboard) publishes the same kind of table for its quietest ink, `ink-3` (`#626B7D`):

| `ink-3` on | Ratio |
|---|---|
| White surface | 5.36 |
| Table header and board columns (`#F7F8FA`) | 5.04 |
| Hover and chip ground (`#EEF0F4`) | 4.70 |

Three numbers for one grey, and the lowest one is the one that matters. The theme then measured the rendered page as well: a script read the computed colour of 54 elements in each mode against the real background behind them, and the lowest text ratio was 4.85.

## Coloured text needs the same check

The same problem hits coloured text, because bright colours are light colours.

- Joinery's vermilion (`#D23C14`) fills buttons well, but as text on the page ground it measures 4.37:1. Vermilion text uses a darker `accent-text` (`#B83210`, 5.48:1) instead.
- [Lacet](/themes/mobile-app-landing)'s orange button would fail with a white label (3.23:1), so the label is dark ink (4.94:1).
- [Crossfoot](/themes/accounting-dashboard)'s yellow highlighter is 1.38:1 on its paper. It is never text; it is only ever a fill with ink on top.
- [Brimwell Coffee](/themes/coffee-subscription-store)'s cobalt reads well on white, but on its dark ink it is 2.65:1, so the theme forbids that pairing outright.

## Measure dark mode separately

Inverting a light palette does not carry the ratios across. Measure dark mode as its own set of pairs. [Plover](/themes/web-analytics-dashboard), a dark-first analytics dashboard, picks its faintest ink so that it measures 4.85:1 on `surface-3`, the brightest of its raised surfaces and so the worst one that text sits on. The light scheme has its own value for the same token.

## Dividers can be faint; control edges need 3:1

Hairlines that only separate rows can sit far below 3:1. Ferrule's row divider (`#E4E7EC`) is 1.24:1 on white, and that is fine, because nothing depends on seeing it. A checkbox edge is different: it is how you find the control, so 1.4.11 applies. Ferrule draws those with a separate `line-control` grey at 3.34:1.

## Measure pairs with a short formula

Any contrast checker will do, but the formula is short enough to keep in your project:

```js
// WCAG 2.x contrast ratio between two hex colours
function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map(i => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
contrast("#636E77", "#E8ECEE"); // 4.39
```

Then work through it in this order:

1. List every text colour token and every background it can appear on, including hover, selected and tinted states.
2. Measure each pair, in light and dark. Write the table into your `design.md`, with the weakest pair named.
3. Fix the token, not the instance. If a grey fails on one panel, either darken the grey or rule that it never goes there, and write the rule down.
4. Measure the rendered page too. Tokens drift: someone sets an opacity, a panel gets a tint. Reading computed colours from the browser catches what the token table cannot.

## Give your agent the measured table

An agent will happily put `text-gray-400` on a grey card. Give it the measured table and a rule, for example: "Muted text is `#626B7D`. It may sit on `#FFFFFF`, `#F7F8FA` or `#EEF0F4` and nowhere else. Every text pair must measure at least 4.5:1; check before you finish."

## Test your palest text in two minutes

Open your page in Chrome, right-click the palest text you can find and choose Inspect. In the Styles pane, click the swatch next to its `color`: the picker shows the contrast ratio against the background behind it. Then hover a row, open a menu or select a card, and check the same text on each of those grounds. Anything under 4.5:1 fails, however close it looks.
