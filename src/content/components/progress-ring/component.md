# Progress ring

A circular gauge for one number: how far a task has got (an upload, an import, a course), or how full
something is (storage, a quota). It has three sizes, an indeterminate mode for work of unknown length, and
states for complete, failed and paused. Its value is always available as text and to assistive technology;
colour only reinforces it.

**Use it** for one value that matters at a glance and sits beside a caption: a card, a list row, a toast, a
settings page.

**Do not use it** when:

- You have several values to compare, or a value that changes over time. That is a bar chart or a sparkline.
- The task has steps people should see by name. That is a stepper or a checklist, with the ring (if at all)
  as a summary.
- The page needs to show progress of many items at once. A table with a bar per row scans faster than a grid
  of rings.
- The value is a rating or a score out of a few points. Use text.

## Behaviour

No APG pattern for a ring; the semantics are the ARIA `progressbar` and `meter` roles. The APG meter pattern
is the closest.

Which one:

- **`progressbar`** (the default) is for a task that moves toward an end: an upload at 64%, an import. Without
  `aria-valuenow` it is indeterminate.
- **`meter`** (`data-kind="meter"`) is for a measure within a known range that can go up and down and has no
  end: storage used, quota, battery. It never becomes "complete", and it can pass thresholds
  (`data-warn`, `data-crit`) that change its colour and its words.

If the number reaches an end and stops, use a progressbar. If it just sits somewhere on a scale, use a meter.

What must work:

- `role` and `aria-label` on the gauge, with `aria-valuemin`, `aria-valuemax`, `aria-valuenow` and a sentence
  in `aria-valuetext` ("64 percent, 30.7 of 48 megabytes uploaded"). The figure inside is not read twice: a
  progressbar's children are presentational.
- Determinate and indeterminate (`aria-valuenow` removed). With reduced motion the indeterminate arc stands
  still and the medium and large rings say "Working".
- Empty draws no arc at all, not a dot.
- A progressbar that reaches its end is complete by itself: green, a tick, "Done". Failed and paused are set by
  the host: red with an alert mark, grey with a pause mark; the arc stays where it stopped.
- A meter takes `data-warn` and `data-crit` as percentages: amber and red, with `data-warn-text` and
  `data-crit-text` as the words ("Nearly full"). The words are spoken as well as shown: they are added to the
  end of `aria-valuetext` and of the announcement, whether the sentence is the host's own or built from the
  figure ("84 percent, 84.2 of 100 gigabytes used, Nearly full"). A host sentence that already contains the
  words is left as it is. Back under the threshold the words go.
- A meter must always have a value, so a meter given none (`setValue(null)`) is drawn as an unknown amount and
  exposed as an indeterminate `progressbar`, and the change is announced. It becomes a `meter` again, with
  its band, as soon as a value arrives. With no value the spoken text and the announcement are the label and
  a word for why there is no figure ("Storage used, checking"), not the label alone; the word is "Checking"
  for a meter and "Working" for a progress bar, or your own in `data-unknown-text`. A host's `data-valuetext`
  still wins. The second line ("of 100 GB") is dropped while a meter has no figure, since it would describe
  a number that is not there; the same word shows inside the ring where the larger rings show one (reduced
  motion).
- One polite live message when the state or the band changes. A moving figure is never announced.
- Three sizes: 32, 72 and 128px.

## Anatomy

```
div.wt-ring[data-wt-ring]               the host's element; the script fills it
│   data-kind="meter"                    progressbar is the default
│   data-size="sm|md|lg"                 md is the default
│   data-value="64"                      omit for indeterminate; data-min and data-max default to 0 and 100
│   data-unit="percent"                  adds % to the figure and "percent" to the spoken value
│   data-label="Upload progress"         the accessible name
│   data-valuetext="..."                 the spoken sentence; otherwise "64 percent"
│   data-sub="of 48 MB"                  second line inside the large ring
│   data-state="error|paused"            complete is derived from the value
│   data-warn / data-crit                meter thresholds, in percent
│   data-warn-text / data-crit-text      words for the band
│   data-unknown-text="Checking"         the word when there is no value (Working for a progress bar)
├─ div.wt-ring__gauge[role=progressbar|meter]
│  ├─ svg.wt-ring__svg                   track and arc, aria-hidden
│  └─ span.wt-ring__center               glyph, figure, cue word and second line
└─ div.wt-ring__sr[role=status]          the live region, beside the gauge, not inside it
```

## States

| State | What shows | How to reach it |
|---|---|---|
| Determinate | Arc from 12 o'clock, clockwise, with the figure in the middle | `data-value` or `setValue` |
| Empty | Track only, "0%" | Value at the minimum |
| Complete | Green arc, a tick (and "Done" on the large ring) | Value at the maximum, progressbar only |
| Error | Red arc where it stopped, an alert mark, "Failed" on the large ring | `setState("error")` |
| Paused | Grey arc, a pause mark, "Paused" on the large ring | `setState("paused")` |
| Indeterminate | A quarter arc that turns; "Working" and no turning with reduced motion | No value |
| Meter, warning | Amber arc, the warning words | Past `data-warn` |
| Meter, critical | Red arc, the critical words | Past `data-crit` |

## Tokens it reads

`--wt-surface-2` (the track), `--wt-accent` (the arc), `--wt-success` (complete), `--wt-danger` (failed,
critical), `--wt-warning` (warning), `--wt-muted` (paused, the second line), `--wt-text` (the figure),
`--wt-font`, `--wt-space`, `--wt-duration` (the arc eases to a new value over it).

It reads nothing else. `--wt-bg`, `--wt-border` and `--wt-focus` are not used: the ring takes no focus.

## Keyboard

None. The ring is a read-only status and is not a Tab stop. Controls beside it (Pause, Cancel, Retry) are
the host's own buttons.

## Accessibility notes

- **Name and value.** The gauge has `aria-label`, `aria-valuenow` and `aria-valuetext`. Write the text as a
  sentence a person would say; the figure alone ("64") says little.
- **Live region.** One `role="status"` per ring, polite. It speaks when the state or the meter band changes
  ("Complete", "Failed at 38 percent", "84 percent, Nearly full" on reaching the warning band) and stays silent when
  the figure moves within a state, so a ring updating every 200ms does not talk. It also stays quiet on load.
- **Indeterminate.** Role `progressbar` without `aria-valuenow`. If it may last more than a few seconds, say
  what is happening in the caption. This is also what a meter becomes while it has no value: `meter` needs a
  `aria-valuenow`, `progressbar` does not.
- **Not by colour alone.** Complete, error and paused each have a mark and a word ("Done", "Failed",
  "Paused"), and the spoken value names the state. Meter bands change the words, not just the hue.
- **Reduced motion.** The turning arc stops, the cue word appears, and the arc no longer eases (`--wt-duration`
  is 0).
- **Contrast.** The arc colours on `--wt-bg`: accent 6.1:1, success 5.3:1, danger 6.5:1, warning 5.9:1 in
  light; 8.1, 9.1, 7.2 and 9.3 in dark. On the track (`--wt-surface-2`) the lowest is success at 4.5:1 in
  light. The figure (`--wt-text`) is 17.2:1 and the second line (`--wt-muted`) 6.0:1.
- **Forced colours.** The track takes `GrayText` and the arc `Highlight`.

## How to lift it into a page

1. Copy the CSS between `/* component: start */` and `/* component: end */` in the `<style>` block.
2. Copy the one `div` between `<!-- component: start -->` and `<!-- component: end -->` and set its
   attributes. The script builds the inside. Drop the icon comment if you remove the tick, alert and pause
   marks.
3. Copy the script between `/* component: start */` and `/* component: end */`. It starts every
   `[data-wt-ring]` and keeps the instance on the element as `el.wtRing`.
4. Define the Plain Stock tokens on `:root`, or map them to yours, and set `--wt-font: inherit`.
5. Put the caption in your own markup beside the ring. The specimen's controls and the fake upload are not
   part of the component.

```js
const ring = document.querySelector("#upload-ring").wtRing;

ring.setValue(72, { valuetext: "72 percent, 34.6 of 48 megabytes uploaded" });
ring.setValue(null);                                  // back to indeterminate
ring.setState("error", { valuetext: "Failed at 72 percent, the connection dropped" });
ring.setState("ready");                               // clears error or paused
```

Event, bubbling from the ring: `wt-ring:change` with `detail.value`, `detail.percent`, `detail.state` and
`detail.band`.

## Known limits

- One value. There are no stacked segments or concentric rings.
- The ring is a fixed size (32, 72 or 128px). Override `--ring-size` on the element for another, though the
  stroke is a proportion of it, and the figure and second line are tuned to the three sizes.
- The figure is a percentage or the raw value; formatting beyond that (a duration, a currency) is done by
  putting your text in the caption and in `data-valuetext`.
- The small ring shows no figure and, with reduced motion, no cue word; the host's caption must say what is
  happening.
- Complete is derived only for a progressbar that reaches `data-max`; a meter never completes.
- Arc easing uses a CSS transition on `stroke-dashoffset`, which every current browser supports.
