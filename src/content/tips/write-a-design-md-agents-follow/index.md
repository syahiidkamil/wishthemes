---
title: "Write a design.md your coding agent will follow"
description: "What a design.md needs so an AI coding agent rebuilds a look faithfully: real token values, a type scale, components with states, rules and limits."
date: "2026-12-05"
tags: ["design-md", "ai-agents", "design-tokens", "documentation"]
themes: ["crm-dashboard", "mobile-app-landing", "real-estate-agency-site", "accounting-dashboard"]
cover: "cover.png"
sources:
  - title: "DESIGN.md format specification (google-labs-code/design.md)"
    url: "https://github.com/google-labs-code/design.md"
---

You hand your coding agent a design file and ask for a settings page. It comes back in the right blue, with a grey you never chose, buttons 4px taller than yours, and a hover state you never designed. Everything it got wrong was something the file left out, so the agent filled the gap with the most common answer.

A `design.md` that works leaves no gaps: exact token values, a full type scale, spacing as numbers, components with states, rules it can test, and a working page to check against.

![The components sheet of Ferrule CRM, the CRM dashboard theme, with colour tokens named by job and their hex values](cover.png)

## A token stores a value; the file says when to use it

The catalog uses the open DESIGN.md format from Google's `design.md` repository. A YAML front matter block holds the tokens (colours, typography, radii, spacing, components) and is normative; the Markdown below says how to apply them.

A token stores a value: `ink-3` is `#626B7D`. The prose around it says when to use it: which panels `ink-3` may sit on, and why it exists. Prose alone gives an agent adjectives; tokens alone give it values with no rules. [Ferrule CRM](/themes/crm-dashboard)'s file states the contract in its first paragraph: the front matter is normative and equals the CSS custom properties in `index.html`. In the HTML, `--accent` really is `#1F4FD6`.

## Name colours by job and give every value

Name colours for what they do, not what they look like. An agent told "use blue-600" will use it everywhere. An agent told "`accent` means state or data" has a rule to follow.

An excerpt from Ferrule's front matter:

```yaml
colors:
  surface-3: "#EEF0F4"
  line: "#E4E7EC"
  line-control: "#858D9C"
  ink-3: "#626B7D"
  accent: "#1F4FD6"
  on-accent: "#FFFFFF"
  accent-soft: "#EBF0FD"
  on-accent-soft: "#1A44BD"
```

Notice the pairs. Every fill that carries text has an `on-` partner, so the agent never has to guess what goes on top. Notice also `line` versus `line-control`: one is a hairline that only separates, the other is the edge of a checkbox and is dark enough to find. The prose adds the dark values and a measured contrast table for every text and ground pair. An agent that sees "`ink-3` on `surface-3`: 4.70" knows that pairing was checked.

## Give every text style all its properties

For each text style, give the family with its fallbacks, the size, weight, line height and letter spacing, and name it by role. Ferrule has thirteen named styles, from `page-title` (22px, 700, 28px line) through `body` (14px, 400, 20px line) to `caption` (12px, 400, 16px line). Then come the rules numbers cannot carry: hierarchy comes from weight and three inks, not from many sizes; tabular figures wherever money, counts or dates sit in a column; and do not track Public Sans tighter than about -0.02em, because the semibold starts to clot. Only someone who looked at the rendered page would know that last one.

## Write spacing and layout as numbers

"Generous whitespace" means nothing to a model. Numbers do. Ferrule's `spacing` and `layout` groups give a 28px gutter, a 12px gap, a 244px sidebar, a 60px top bar, 212px board columns, a 560px drawer, and the breakpoints where things change: the sidebar becomes a drawer below 1024px, table rows stack into cards below 640px. Its Responsive section even says which table column goes first.

## Describe each component with its states

A button is not one thing. It is a resting state, hover, focus, pressed and disabled, and an agent will invent whichever ones you leave out. Describe each component from tokens, and include the states:

```yaml
components:
  table-row:
    backgroundColor: "{colors.surface}"
    hoverBackground: "{colors.surface-2}"
    selectedBackground: "{colors.accent-soft}"
    dividerColor: "{colors.line}"
    rowHeight: 60px
  focus-ring:
    color: "{colors.accent}"
    width: 2px
    offset: 2px
```

Only `backgroundColor` and `width` are on the spec's list of component properties; the rest are Ferrule's own. The spec writes a state as its own entry, such as `table-row-hover`, and says tools should accept unknown properties with a warning. An agent reads either form; other tools read the spec's.

The references in curly braces matter: a component built from tokens changes when the token changes, and an agent cannot sneak a new grey in. Behaviour goes in prose. Ferrule spells out the board's keyboard model: arrow keys move between cards, Space lifts one, left and right move it, Space drops, Escape cancels, and every move is announced.

## Write rules a reviewer could check

A Do and don't section is where taste becomes checkable. Good rules are specific enough that a reviewer could point at a violation. From the catalog:

- "Do keep orange for primary actions and the single 'you are here' marker. If something else wants to be orange, it should be ink." ([Lacet](/themes/mobile-app-landing))
- "Don't add sizes between 15 and 19px, or a fourth ink." (Ferrule CRM)
- "Do keep one primary button per view; everything else is secondary or a text link." ([Vang & Holm](/themes/real-estate-agency-site))
- "Don't type a number into the markup that something else on the page could contradict." (Ferrule CRM)

Tell an agent to "keep it consistent" instead, and it will agree, then ignore you.

## Say what may change and what is not included

Agents adapting a theme need to know where the edges are. Lacet ends with an Adaptation boundaries section in three parts: what is safe to change (the brand, copy, prices, the accent hue as long as ink on it stays at 4.5:1), what to keep (one accent with two roles, phones drawn as HTML rather than images, numbers in tabular figures), and what the theme does not include (sign in, route detail, the app itself). Vang & Holm's says the same kind of thing: this is a home page, and listing detail and search results with a map are not included.

That last part prevents a quiet failure. Without it, an agent asked for a listing page invents one in a style that half matches; with it, the agent reuses the existing cards and forms.

## Ship the page and say that it wins

Ship a working page beside the file and tell the agent which one wins. In every catalog theme, `index.html` is the full design and `design.md` documents it. [Crossfoot](/themes/accounting-dashboard)'s file even records what measuring found: its stronger rule line is 1.64:1 on paper, so control edges take a darker token. When the agent is unsure, it can open the page and read the computed style rather than guess.

The spec's lint command (`npx @google/design.md lint DESIGN.md`) catches broken token references and checks contrast. Run it after every edit.

## Test your file against one component

Pick one component on your page, say a secondary button on hover. Search your `design.md` for it. Can you find its background, text colour, radius, padding and hover state as values, not adjectives? If you had to open the CSS to answer, so will your agent, and it will guess instead.

When the file passes, hand it over with one sentence: "Read `design.md` and open `index.html` before writing any UI; use only the tokens in the front matter, and check your work against the Do and don't list."
