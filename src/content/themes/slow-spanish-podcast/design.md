---
version: alpha
name: "Slow Spanish Podcast / En el Colmado"
description: "A slow Spanish podcast from Santo Domingo where the transcript is the player: the line being read inks in word by word, every word opens its meaning in the page margin, and Dominican usage carries a dotted underline. One Noto Serif family, off-white paper and a single plum accent."

colors:
  bg: "#FCF9FA"
  on-bg: "#1F171C"
  surface: "#FFFFFF"
  on-surface: "#1F171C"
  panel: "#F5EDF1"
  on-panel: "#1F171C"
  mark: "#EBDDE4"
  on-mark: "#1F171C"
  ink: "#1F171C"
  read: "#463A42"
  muted: "#61545C"
  accent: "#762456"
  accent-deep: "#5A1A42"
  on-accent: "#FFFFFF"
  line: "#E8DDE2"
  edge: "#8E7F88"

fonts:
  font: '"Noto Serif", Georgia, "Times New Roman", serif'

typography:
  h1:
    fontFamily: "{fonts.font}"
    fontSize: 40px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.012em
  h2:
    fontFamily: "{fonts.font}"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: -0.008em
  transcript:
    fontFamily: "{fonts.font}"
    fontSize: 25px
    fontWeight: 400
    lineHeight: 1.56
  gloss-word:
    fontFamily: "{fonts.font}"
    fontSize: 30px
    fontWeight: 400
    lineHeight: 1.25
  body:
    fontFamily: "{fonts.font}"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.6
  ui:
    fontFamily: "{fonts.font}"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.4
  speaker:
    fontFamily: "{fonts.font}"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.3
  caption:
    fontFamily: "{fonts.font}"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5

rounded:
  word: 4px
  field: 8px
  line: 12px
  dialog: 16px
  pill: 999px

spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  section: 80px
  section-mobile: 56px

layout:
  maxWidth: 1280px
  pagePadding: 40px
  header: 68px
  player: 88px
  chapters: 196px
  transcript: 732px
  columnGap: 32px

components:
  line:
    padding: 10px 16px
    radius: "{rounded.line}"
    textColor: "{colors.read}"
  line-now:
    backgroundColor: "{colors.panel}"
    saidColor: "{colors.accent}"
    unsaidColor: "{colors.muted}"
    currentWord: "solid 2px underline in {colors.accent}"
  word-dominican:
    underline: "dotted 2px {colors.accent}"
  word-pressed:
    backgroundColor: "{colors.mark}"
  margin-note:
    borderTop: "1px solid {colors.ink}"
    wordColor: "{colors.accent}"
  player:
    height: "{layout.player}"
    backgroundColor: "{colors.surface}"
    playButton: "52px circle, {colors.accent} with {colors.on-accent}"
  button:
    height: 44px
    radius: "{rounded.pill}"
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
---

## Intent

A learner on a bus wants one thing: read the line while it is being said, and find out what a word
means without losing the place. So the transcript is the player. The page opens half a minute into
episode 42, on the line that holds the trap of the episode (`ahorita`, "in a while", which learners
take for "right now"), with its meaning already open beside it.

The one quiet decision: **the line inks in**. In the line being read, words already said turn plum,
the word being said is underlined, and words still to come stay grey. Nothing is hidden, so a reader
can run ahead or go back.

## Colour

| Token | Hex | Use | Measured |
|---|---|---|---|
| `bg` | `#FCF9FA` | page | |
| `ink` | `#1F171C` | headings, meanings | 16.8 on bg |
| `read` | `#463A42` | transcript lines not being read | 10.3 on bg |
| `muted` | `#61545C` | secondary text, unsaid words | 6.9 on bg, 6.2 on panel, 5.5 on mark |
| `accent` | `#762456` | said words, pressed things, links | 9.3 on bg, 8.5 on panel, white on it 9.7 |
| `panel` | `#F5EDF1` | the line being read | |
| `mark` | `#EBDDE4` | a pressed word, the unplayed rail | ink on it 13.4 |
| `edge` | `#8E7F88` | control borders, chapter ticks | 3.6 on bg (controls only) |
| `line` | `#E8DDE2` | hairlines (decoration only) | |

Plum is spent on what is being said and what can be pressed. There is no second accent, no gradient
and no coloured section.

## Type

Noto Serif for everything, loaded once with italic. The transcript is 25px (20px on phones) so a
short Spanish sentence stays on one line at 1440. Speaker names are italic. Times use tabular
figures (Noto Serif was measured: digits are tabular without asking). Sentence case throughout.
Spanish text carries `lang="es"`, so screen readers and the speech voice pronounce it as Spanish.

## Layout

- Above 1180px: chapters in the left margin (sticky), transcript in the middle (up to 732px), the
  word meaning in the right margin, **level with the line it came from** or as near as the screen
  allows. The player is fixed to the bottom.
- Up to 1180px: one column; chapters become a row; the meaning opens as a sheet above the player.
- Up to 640px: chapters become pills, the speaker sits above the line, the player takes two rows,
  and the line being read is still in the first view.
- Below the transcript: episodes (filtered by level and topic), show notes (the words of the
  episode), subscribe, membership, who makes it. Transcripts older than the newest four are labelled
  Members and open the join dialog.

## Elevation, shape, motion

Flat. Hairlines separate, and only the things that float (player, sheet, dialog, toast) cast a
shadow. Pills for buttons, 12px for the line being read. Motion is limited to the ink, the progress
fill and a smooth scroll that follows playback; it pauses for four seconds when the reader scrolls,
and is instant under `prefers-reduced-motion`.

## Data

One array, `LINES`, holds speaker, Spanish, English, seconds and any meaning that differs in that
line. Everything else is read from it: line start times, the total (3:33), chapter times, the length
at another speed, "In 7 lines" in a word's note and the "first said" times in the word table.
Chapters point at line indexes. Episode dates are counted back in weeks from Monday 14 December
2026. Lines split into words and known phrases (`un chin`, `ahora mismo`, `panes de agua`); a word
without a meaning logs a console error, which is the check to run after editing a line.

## Sound

There is no recording. When the browser has a Spanish voice, it reads the lines (`es-DO` first, then
a Latin American voice), the clock waits briefly if the voice is slower than the line, and the bar
says the voice stands in for the recording. Without a Spanish voice, or with the voice off, the
transcript runs the same. A real show replaces `sayLine` with an `<audio>` element and reads the
line timings from its transcript file.

## Language

The episode is Dominican Spanish at about level A2: `colmado`, `guagua`, `concho`, `motoconcho`,
`motor`, `ahorita`, `un chin`, `funda`, `guineo`, `tapón`, `pan de agua`, and the word order of
`¿Qué tú quieres?`. Standard spelling is kept; the quiet final s is described rather than written.
It was written without a Dominican reader: have one check it before using it to teach.

## Imagery

Two photographs, both lower on the page and none in the first view: a hanging scale with bananas, and
bunches of bananas under a thatched roof, both at a fruit stand in Las Terrenas (CC BY 4.0, see
`PHOTOS.md`). To replace them, use street-level photographs of where the episode happens, in hard
daylight, with no faces and no shop or brand names that could be read as the show's own.

## Components

Transcript line (earlier, being read, with English), word button (plain, Dominican, pressed), margin
note and phone sheet, player, chapter list, speed and level segmented choices, switch, topic select,
episode row and empty result, word table, feed field with copy, membership price and list, dialog,
toast. All are on `components.html`.

## Accessibility

- Words are buttons: Tab reaches the first word of each line, the left and right arrows move along
  it, Enter or Space opens the meaning. Escape closes the sheet and returns focus.
- Each line has a "Play from" button with its time. Space on the page plays and pauses.
- Pressing a word pauses playback, so the line does not move away while the meaning is read.
- The meaning region is announced politely; the menu, dialog and toast work by keyboard.
- The position slider states "0:20 of 3:33" to assistive technology.

## Do and don't

- Do keep every figure derived from the line array.
- Do mark only words that are really local; a dotted underline everywhere means nothing.
- Don't add a waveform, a microphone, a host portrait or a flag.
- Don't give the accent to decoration, or add a second typeface.
- Don't hide words that have not been said yet: reading ahead is how learners keep up.
