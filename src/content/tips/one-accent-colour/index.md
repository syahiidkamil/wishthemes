---
title: "One accent colour, and where it goes"
description: "Give your page one accent colour with one job, keep it off everything else, and the action that matters becomes the first thing people find."
date: "2026-12-05"
tags: ["colour", "accent", "landing", "dashboard"]
themes: ["mobile-app-landing", "crm-dashboard", "real-estate-agency-site", "hotel-software-landing", "photographer-portfolio"]
cover: "cover.png"
---

Pick one accent colour, write down what it means, and spend it in a handful of places. Everything else on the page is ink, grey and the ground. When the accent shows up on every heading, icon and badge, it stops meaning anything, and the button you most want pressed sinks into the crowd.

![The first screen of Lacet, the mobile app landing theme: a pale grey-green page where orange appears only on the Get the app button, the dot in the logo and the marker on the elevation profile](cover.png)

## Why one is enough

On a page made of neutrals, a single saturated colour is the loudest thing on screen. The eye goes there before it reads a word. That is the whole trick, and it only works while the colour is scarce. Each extra use is one more thing competing for that first glance. Add a second accent and the page now has two answers to "where do I look?", which is the same as having none.

Restraint keeps a page legible without making it dull. The themes below have plenty of colour; they are calm because they are strict about one.

## Two ways to spend it

There are two honest patterns, and the catalog uses both.

**The accent is the action.** The primary button wears the accent, and the accent appears in very few other places, so the button is the brightest object on screen.

[Lacet](/themes/mobile-app-landing), a landing page for a hut-to-hut walking app, uses signal orange (`#F2611D`). Its `design.md` gives the accent exactly two roles: primary actions, and one data highlight, the "you are here" marker. On the rendered page that means the Get the app button in the header (and its twin in the phone menu), the Get the yearly pass button in pricing, the marker on the elevation profile, the map and the arrival timeline, and a small dot in the logo. On a page nearly 8,000 pixels tall, that is the whole list. Even the App Store and Google Play buttons in the hero are dark ink, so the orange in the header has no rival.

[Ferrule CRM](/themes/crm-dashboard) does the same inside an app. Cobalt (`#1F4FD6`) means "state or data": the New deal button, the current nav item, the selected period, the focus ring, checked boxes, the column you are dropping a card into, and the ramp of the five pipeline stages. Status gets its own small colours and only where someone has to act: red for overdue and lost, amber for a deal stuck more than 14 days, green for won.

**The action is ink, and the accent is a marker.** The primary button is near-black, which is the most legible button there is on a pale page or over a photograph. The accent is kept for a meaning.

[Vang & Holm](/themes/real-estate-agency-site), an estate agency site, takes its brick red (`#C73B23`) from the brick in its own street photographs. It marks what is new or yours: the New this week chip on a listing, a saved heart, the Saved counter once it holds a home, and the dot before the hero label. Free valuation and Show 4 homes are navy ink. The theme's own rule is blunt: if the red spreads to buttons, it stops meaning anything.

[Fanlight](/themes/hotel-software-landing), a booking engine for small hotels, makes its pine green (`#2C5A49`) carry an argument. The site's own buttons, Start free trial among them, are ink. Pine lives inside the product pictures, where it marks the booking that came direct: the confirmation dot, the selected dates, the "direct" bars in the room calendar. The product's own small controls in those pictures (a Send button, the Unread badges) use it too, as a real interface would. The `design.md` sums it up in five words: green is money you kept.

| Theme | Accent | Where it goes | Where it never goes |
|---|---|---|---|
| [Lacet](/themes/mobile-app-landing) | Signal orange `#F2611D` | Primary buttons, the "you are here" marker, a logo dot | Text of any kind, store buttons |
| [Ferrule CRM](/themes/crm-dashboard) | Cobalt `#1F4FD6` | Primary button, current nav, selection, focus, stage ramp | Status (overdue, stuck, won), decoration, gradients |
| [Vang & Holm](/themes/real-estate-agency-site) | Brick `#C73B23` | New chip, saved heart and counter, hero dot | Buttons, headings, prices |
| [Fanlight](/themes/hotel-software-landing) | Pine `#2C5A49` | Direct bookings and small controls, inside the product pictures | The site's own buttons, decoration |

## And sometimes none

[Tove Brandel](/themes/photographer-portfolio), a photographer's portfolio, has no accent at all. Availability is an ink dot, the current nav link an ink underline, the chosen chip an ink border. The only hue in the interface is the error red, and it shows up only when a field is wrong. On a page made of photographs, the photographs are the colour, and anything else would argue with them.

## How to decide where yours goes

You can do this in ten minutes with your current page open.

1. **Write the meaning in one sentence.** "Orange means do this now." "Brick means new or saved." If you cannot write the sentence, you have a decoration, not an accent.
2. **List every place it appears.** Search your CSS for the hex value and the variable name. Anything on the list that does not fit the sentence goes back to ink or grey.
3. **Choose the button pattern.** If your accent is dark enough to carry white text, the first pattern is simple. If it is light (orange, yellow, mint), measure the label: white on Lacet's orange is 3.23:1 and fails, so its labels are dark ink at 4.94:1. Or use the second pattern and keep the button ink.
4. **Keep status colours apart.** Red, amber and green mean something already. Do not let your accent double as one of them, and keep them small.
5. **Do the squint test.** Blur a screenshot, or step back from the screen until you cannot read it. The first coloured thing you see should be the thing you want clicked.
6. **One primary button per view.** Everything else is a secondary button or a text link.

## Telling your coding agent

Agents spread colour. Ask for "a modern landing page" and the accent ends up on icons, headings, card borders and three buttons per section. Put the rule where the agent will read it before it writes any markup, in your `design.md` or your prompt:

```text
Accent: #F2611D. It has two jobs and no others:
1. the fill of the primary button (one per view, label in ink #10261C)
2. the "you are here" marker in charts and maps
Never use the accent for text, icons, headings, borders or backgrounds.
Status colours (error, warning, success) are separate tokens.
```

Each of the five themes above states its accent's job in its own `design.md`. Open one of the five above, read the rule, then search the page for the hex value. Seeing how few hits there are is the fastest way to learn how little colour a page needs.
