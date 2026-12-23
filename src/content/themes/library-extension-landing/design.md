---
version: alpha
name: "Browser Extension Landing / Shelf Slip"
description: "Landing page for Shelf Slip, an invented free browser extension that shows library copies on a bookshop's page. White ground, shelf-green accent, Merriweather Sans, and a working demo in a browser window: an invented shop's book page with the extension's slip in its corner."

colors:
  bg: "#FFFFFF"
  on-bg: "#121A1C"
  ink: "#121A1C"
  on-ink: "#FFFFFF"
  muted: "#50606A"
  panel: "#EFF6EF"
  on-panel: "#121A1C"
  accent: "#256627"
  on-accent: "#FFFFFF"
  accent-deep: "#1A4C1D"
  on-accent-deep: "#FFFFFF"
  line: "#DCE5E7"
  edge: "#74858C"
  warn: "#8A4B00"
  chrome: "#E4EAEC"
  chrome-bar: "#F5F7F8"
  shop-bg: "#FBF8F3"
  shop-ink: "#2A2421"
  shop-muted: "#6A5F57"
  shop-line: "#E8DFD3"
  cover-tide: "#243352"
  cover-tide-ink: "#F2EBDD"
  cover-monsoon: "#7C3A2C"
  cover-monsoon-ink: "#F8EADD"
  cover-market: "#D9A441"
  cover-market-ink: "#1F1A12"

typography:
  h1:
    fontFamily: "Merriweather Sans, Segoe UI, system-ui, sans-serif"
    fontSize: 46px
    fontWeight: 600
    lineHeight: 1.14
    letterSpacing: -0.025em
  h1-mobile:
    fontFamily: "Merriweather Sans, Segoe UI, system-ui, sans-serif"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 1.14
    letterSpacing: -0.025em
  h2:
    fontFamily: "Merriweather Sans, Segoe UI, system-ui, sans-serif"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.015em
  lede:
    fontFamily: "Merriweather Sans, Segoe UI, system-ui, sans-serif"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.65
  body:
    fontFamily: "Merriweather Sans, Segoe UI, system-ui, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  table:
    fontFamily: "Merriweather Sans, Segoe UI, system-ui, sans-serif"
    fontSize: 14.5px
    fontWeight: 400
    lineHeight: 1.55
    fontVariantNumeric: "tabular-nums lining-nums"
  slip-total:
    fontFamily: "Merriweather Sans, Segoe UI, system-ui, sans-serif"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.35
    fontVariantNumeric: "tabular-nums lining-nums"
  slip-row:
    fontFamily: "Merriweather Sans, Segoe UI, system-ui, sans-serif"
    fontSize: 12.5px
    fontWeight: 400
    lineHeight: 1.3
    fontVariantNumeric: "tabular-nums lining-nums"
  shop-title:
    fontFamily: "Georgia, Times New Roman, serif"
    fontSize: 29px
    fontWeight: 400
    lineHeight: 1.18
  code:
    fontFamily: "ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.7

rounded:
  control: 8px
  card: 12px
  url: 999px
  shop-button: 2px
  spine: 1px

spacing:
  page-pad: "clamp(20px, 6.6vw, 96px)"
  column: 336px
  column-gap: 48px
  section: 80px
  section-mobile: 56px

layout:
  max-width: 1440px
  grid: "336px text column and one content column, the same in the first view and in every section"
  breakpoints: "1200px stacks the first view, 900px stacks sections and opens the menu button, 640px turns tables into records"
  demo: "The window's page is a size container: the slip sits in the corner from 700px wide and flows under the book below that"

components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.control}"
    height: 44px
  button-primary-hover:
    backgroundColor: "{colors.accent-deep}"
    textColor: "{colors.on-accent-deep}"
  button-quiet:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    borderColor: "{colors.edge}"
    rounded: "{rounded.control}"
    height: 36px
  slip:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    borderTop: "3px solid {colors.accent}"
    rounded: "{rounded.card}"
    width: 292px
  spine:
    width: 6px
    height: 17px
    onShelf: "{colors.accent}"
    out: "1px {colors.edge} outline"
  permission-panel:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.card}"
  code-block:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.card}"
---

# Shelf Slip

## Intent

A free browser extension has two jobs on its landing page: show the thing working, and earn the right to ask for access to web pages. The first view does the first with a demo that runs, not a screenshot: a book page at an invented shop, with the extension's slip in its corner. The sections below do the second in plain tables and nine lines of code.

The moment shown is Monday 14 December 2026. A reader in Singapore is about to buy a paperback that the library has on the shelf.

## What was studied

Public pages captured and read on 23 December 2026. One pattern from each, changed.

| Source | Pattern taken | What changed |
|---|---|---|
| libraryextension.com | An injected panel with "n of m copies" and one action | The panel is the hero and works; a row per branch; holds and waits are derived; no ratings or user counts |
| darkreader.org | Install links per browser, together | One button for the browser in use, two text links, no logos |
| tabliss.io | Short text column, a browser window beside it | The window holds someone else's page with the product inside it |
| privacybadger.org | The permission question answered near install | A sentence under the button, then a table of each piece of data |
| raindrop.io | White ground, text column, large product window, little else | No blobs or gradients |
| vimium.github.io | A free extension states facts and links its source | A closing section of four plain answers |

Rejected: a one-row headline over a full-width window (close to the headline, buttons and diagram template, and it pushes the branch rows under the fold), three icon cards, a question accordion.

## Colour

White ground, one green, the green of a copy that is on the shelf. It is spent on the install button, the slip's top rule and buttons, links, filled spines and the underline on the number the extension reads. Amber-brown appears once, for a shop that is broken. The demo shop has its own warm paper and near-black so it reads as another company's site.

| Pair | Ratio |
|---|---|
| ink on white / panel | 17.64 / 16.05 |
| muted on white / panel | 6.52 / 5.93 |
| green on white / panel / shop paper | 6.98 / 6.35 / 6.59 |
| white on green / hover | 6.98 / 10.02 |
| amber-brown on white | 6.80 |
| shop ink / shop muted on shop paper | 14.44 / 5.85 |
| cover lettering: tide / monsoon / market | 10.60 / 7.13 / 7.69 |
| control edge on white (needs 3) | 3.83 |

## Type

Merriweather Sans for the extension and its page, weights 400, 500, 600 and 700. It widens bold digits, so totals that must line up are set in the regular weight and columns use tabular figures. The demo shop is set in the reader's system serif (Georgia) on purpose: the slip should look like it came from somewhere else. The code excerpt uses the system monospace.

## Layout

One grid for the whole page: a 336px column that says what a thing is, and a wider column that shows it. The first view follows it (words left, window right), and so does every section (heading left, table or list right). There is no card grid.

## Elevation and shape

Two things float: the browser window (a long soft shadow) and the slip (a tighter one). Everything else is separated by a hairline or by space. 8px controls, 12px panels. The demo shop's buttons are nearly square, another sign that they are not ours.

## Motion

The slip slides down 8px once when it appears, in 0.28s, as an injected panel does. Nothing loops. Under reduced motion it does not move.

## One quiet decision

One spine for each copy: filled when it is on the shelf, outlined when it is out. "3 of 8" can then be seen as well as read. The spines are decoration to a screen reader; the count in words is the information.

## Imagery

No photographs, and no drawings standing in for them. Three book covers are set in type, each with its own arrangement: a framed title for the novel, centred rules for the weather book, a double rule for the stories. To use real covers, replace the cover element with an image of the same 210 by 316 proportion and check that you hold the right to show it.

## Components

- **Slip**: header with "Turn it off", a print block (total, a row per chosen branch, the queue line), an e-book block, one primary action, and a disclosure for branches and formats.
- **Toolbar icon**: green with a count badge when on, grey when off.
- **Read and keep table**: what, is it read, where it goes, is it kept.
- **Permission panel**: built from the same list as the shop table, so it cannot miss a site.
- **Status**: a dot and words. Never the dot alone.
- **Change log**: date with weekday, version, one sentence that names the fault or the shop.

## The data

One array of three books holds copies on shelf and owned per branch, one hold queue per title, and e-book licences, free licences and holds. A free licence and a queue cannot both exist, and a title with a print copy on any shelf has no print queue. Totals and the badge are sums over the chosen branches. An e-book wait is (holds + 1) / licences, rounded up, times three weeks. With nothing on your shelves, a copy is transferred in about three days if the system has more shelf copies than holds; otherwise the wait is (holds - copies on any shelf + 1) / copies owned, rounded up, times three weeks. A real extension would take these rules from its library.

## Responsive behaviour

From 1201px the window sits beside the words. Below that the words come first, in two columns down to 760px. When the window's page is narrower than 700px the slip stops floating and sits under the book. Below 640px tables become labelled records and the browser's tab strip goes. On a phone the page says the extension runs in desktop browsers only.

## Accessibility

Skip link, one h1, labelled tables, native checkboxes and disclosure, visible focus. The slip's figures are announced when they change. The toolbar button says whether it is on and what it counts. Escape closes the menu and the branch panel.

## Replace before shipping

Store links on the install buttons, the shop and library names and addresses, the repository and contact address, the licence line, the change log, and the sentence about what Chrome and Firefox will ask: check it against the prompt your own manifest produces. The ISBNs are made up, in the 979-9 range, which was not checked against the ISBN agency's table.

## Do and don't

Do keep the demo working, derive every number, and say what the permission would allow. Do list the shop that is broken. Do not add star ratings, user counts, a second accent, browser logos or a photograph behind the window.

The extension, the shops, the library, the books and the authors are invented. The branch names are places in Singapore, and the page says it is not connected with Singapore's public libraries.
