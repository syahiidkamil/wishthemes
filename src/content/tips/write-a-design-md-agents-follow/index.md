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

An AI coding agent rebuilds a look from what you write down, and it fills every gap with the most common answer. "Clean, modern, minimal" gets you the default page everyone has seen. A `design.md` that works leaves no gaps: exact token values, a full type scale, spacing as numbers, components with states, rules it can test, and a working page to check against.

![The components sheet of Ferrule CRM, the CRM dashboard theme, with colour tokens named by job and their hex values](cover.png)

## Two layers: values and reasons

The catalog uses the open DESIGN.md format from Google's `design.md` repository. A YAML front matter block holds the tokens (colours, typography, radii, spacing, components) and is normative; the Markdown below says how to apply them.

Tokens alone tell an agent that `ink-3` is `#626B7D`; they do not tell it which panels `ink-3` may sit on, or why it exists at all. Prose alone gives it adjectives. [Ferrule CRM](/themes/crm-dashboard)'s file states the contract in its first paragraph: the front matter is normative and equals the CSS custom properties in `index.html`. In the HTML, `--accent` really is `#1F4FD6`.

## Colours named by job, with every value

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

## A type scale with nothing left out

For each text style, give the family with its fallbacks, the size, weight, line height and letter spacing, and name it by role. Ferrule has thirteen named styles, from `page-title` (22px, 700, 28px line) through `body` (14px, 400, 20px line) to `caption` (12px, 400, 16px line). Then come the rules numbers cannot carry: hierarchy comes from weight and three inks, not from many sizes; tabular figures wherever money, counts or dates sit in a column; and do not track Public Sans tighter than about -0.02em, because the semibold starts to clot. Only someone who looked at the rendered page would know that last one.

## Spacing and layout as numbers

"Generous whitespace" means nothing to a model. Numbers do. Ferrule's `spacing` and `layout` groups give a 28px gutter, a 12px gap, a 244px sidebar, a 60px top bar, 212px board columns, a 560px drawer, and the breakpoints where things change: the sidebar becomes a drawer below 1024px, table rows stack into cards below 640px. Its Responsive section even says which table column goes first.

## Components with their states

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

## Rules the agent can test itself against

A Do and don't section is where taste becomes checkable. Good rules are specific enough that a reviewer could point at a violation. From the catalog:

- "Do keep orange for primary actions and the single 'you are here' marker. If something else wants to be orange, it should be ink." ([Lacet](/themes/mobile-app-landing))
- "Don't add sizes between 15 and 19px, or a fourth ink." (Ferrule CRM)
- "Do keep one primary button per view; everything else is secondary or a text link." ([Vang & Holm](/themes/real-estate-agency-site))
- "Don't type a number into the markup that something else on the page could contradict." (Ferrule CRM)

Tell an agent to "keep it consistent" instead, and it will agree, then ignore you.

## Say what may change, and what is missing

Agents adapting a theme need to know where the edges are. Lacet ends with an Adaptation boundaries section in three parts: what is safe to change (the brand, copy, prices, the accent hue as long as ink on it stays at 4.5:1), what to keep (one accent with two roles, phones drawn as HTML rather than images, numbers in tabular figures), and what the theme does not include (sign in, route detail, the app itself). Vang & Holm's says the same kind of thing: this is a home page, and listing detail and search results with a map are not included.

That last part prevents a quiet failure. Without it, an agent asked for a listing page invents one in a style that half matches; with it, the agent reuses the existing cards and forms.

## The page is the ground truth

Ship a working page beside the file and tell the agent which one wins. In every catalog theme, `index.html` is the full design and `design.md` documents it. [Crossfoot](/themes/accounting-dashboard)'s file even records what measuring found: its stronger rule line is 1.64:1 on paper, so control edges take a darker token. When the agent is unsure, it can open the page and read the computed style rather than guess.

The spec's lint command (`npx @google/design.md lint DESIGN.md`) catches broken token references and checks contrast. Run it after every edit.

## A short checklist

| Section | It must contain |
|---|---|
| Front matter | Every colour, type style, radius, spacing value and component, with real values |
| Intent | Who uses it, what they came to do, the direction in a few words |
| Colour | What each colour means, dark values, a measured contrast table |
| Typography | Family and why, sizes by role, figure style, limits |
| Layout and responsive | Widths, gutters, breakpoints, what changes at each |
| Components | Every component with its states and keyboard behaviour |
| Do and don't | Specific, checkable rules |
| Adaptation boundaries | Safe to change, keep, not included |

Then hand it over with one sentence: "Read `design.md` and open `index.html` before writing any UI; use only the tokens in the front matter, and check your work against the Do and don't list."
