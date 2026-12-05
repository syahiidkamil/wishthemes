Four small pixel-art effects for 2D games and playful interfaces: a spinning coin, a twinkling sparkle, a hit flash and a confetti burst, drawn on the same `32 x 32` cell, in the same 15-colour palette and with the same Deep Ink outline as Pip the Dispatch Courier on the coin, sparkle and flash (the confetti bits are too small for one), so they drop onto his tiles without a palette swap. One PNG sheet, one Aseprite JSON frame map with a tag per effect, a 4x copy for previews, and an animated preview. The coin is a plain blank disc with a raised rim and a small embossed diamond: no letters, no currency sign.

## Files

| File | Dimensions | Size | Role |
|---|---|---|---|
| `effects-sheet.png` | `256 x 128` | 2.0 KB | 1x transparent sprite sheet (8 columns x 4 rows of 32x32 cells). Use in game engines and CSS. |
| `effects-sheet.json` | 24 frames | 9.7 KB | Aseprite JSON Array frame map with `frames` rects, per-frame `duration` (ms), and `meta.frameTags`. |
| `effects-sheet-4x.png` | `1024 x 512` | 7.0 KB | Nearest-neighbour 4x transparent sheet for previews, documentation and high-DPI showcase embeds. |
| `preview.gif` | `800 x 244` | 72 KB | Seamless 2.4s loop of all four effects side by side at 4x scale. |
| `preview.webm` | `800 x 244` | 33 KB | VP9 WebM twin of `preview.gif`. |

## Animations

Each effect sits on its own row and starts at column 0 (`x = 0`), so engine frame tags and CSS `steps()` strips both work. Every effect's total time divides 2.4s evenly, so the preview loops without a seam.

| Tag | Row | Frames | Frame indices | Durations (ms) | Notes |
|---|---|---|---|---|---|
| `coin` | 0 (`y = 0`) | 6 | `0..5` | `100, 100, 100, 100, 100, 100` | A quarter turn out and back: face on, 36 degrees, 72 degrees, edge on, then the mirror of 72 and 36 as the other face returns. The rim thickness shows on the trailing side. Ochre and gold face, tanned leather rim, a cream highlight at the top left. |
| `sparkle` | 1 (`y = 32`) | 6 | `6..11` | `90, 90, 120, 120, 90, 90` | A four-point twinkle that grows from a small cross to a long-armed star with two satellite points, shrinks, and ends as three drifting dots. The star's centre stays on one pixel. |
| `flash` | 2 (`y = 64`) | 4 | `12..15` | `70, 110, 140, 280` | An impact: a small cream spark, an eight-point burst with a coral rim, the burst coming apart into eight spikes, then a handful of coral and oxblood shards drifting outward. Jagged and hard-edged. |
| `burst` | 3 (`y = 96`) | 8 | `16..23` | `80, 90, 100, 120, 140, 170, 220, 280` | A party-popper burst: 15 flat confetti bits fly out from a tight cluster under light gravity and thin out until a few are left near the bottom of the cell. Postbox red, coral, ochre, gold, steel and navy. |

## Palette (the courier's 15 colours)

The sheet uses 12 of the courier's 15 opaque colours plus transparency; nothing is added and alpha is only 0 or 255. Hexes are the same as Pip's sheet, so the two sheets can share one palette in an engine.

| Hex | Name | Role here | On `#F7F7F9` | On `#141418` |
|---|---|---|---|---|
| `#181425` | Deep Ink | the outer outline of coin, sparkle and flash | 16.8:1 | 1.02:1 |
| `#3b4b6b` | Courier Navy | a confetti colour | 8.2:1 | 2.1:1 |
| `#5f7ea1` | Sky Steel | a confetti colour | 3.9:1 | 4.4:1 |
| `#5c2829` | Oxblood Shadow | flash shards | 11.0:1 | 1.6:1 |
| `#a83234` | Postbox Red | confetti, shaded flash spikes | 6.2:1 | 2.8:1 |
| `#e05a47` | Signal Coral | flash burst, confetti | 3.4:1 | 5.0:1 |
| `#6e3c24` | Saddle Shadow | coin thickness | 8.4:1 | 2.0:1 |
| `#a65f32` | Tanned Leather | coin rim | 4.6:1 | 3.8:1 |
| `#d48c46` | Brass Ochre | coin shading, confetti | 2.6:1 | 6.7:1 |
| `#edb95e` | Sunlit Coat | coin face, sparkle, confetti | 1.7:1 | 10.2:1 |
| `#f7e29c` | Warm Cream | sparkle and flash highlights | 1.2:1 | 14.3:1 |
| `#f5f2e8` | Envelope Paper | the hottest centre of sparkle and flash | 1.05:1 | 16.4:1 |

The cream and gold shapes are very light, so on a light background it is the Deep Ink outline that separates them (16.8:1 on `#F7F7F9`). On a dark background the outline all but vanishes (1.02:1 on `#141418`) and the warm fills carry the shape (10 to 16:1). Confetti bits have no outline on purpose: they are two or three pixels each, and the saturated colours read on both. The sheet is not recolourable: change the palette in your engine's colour table, or swap a hue with a lookup.

## Plain HTML5 Canvas

Load `effects-sheet.png` and `effects-sheet.json`, switch image smoothing off, and step through the selected tag's frame durations:

```html
<canvas id="fx" width="128" height="128"></canvas>
<script type="module">
const canvas = document.getElementById('fx');
const ctx = canvas.getContext('2d');
ctx.imageSmoothingEnabled = false;

const [sheet, data] = await Promise.all([
  new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = 'effects-sheet.png';
  }),
  fetch('effects-sheet.json').then((r) => r.json()),
]);

const tag = data.meta.frameTags.find((t) => t.name === 'coin');
const frames = data.frames.slice(tag.from, tag.to + 1);
let index = 0;
let elapsed = 0;
let last = performance.now();

function tick(now) {
  elapsed += now - last;
  last = now;
  while (elapsed >= frames[index].duration) {
    elapsed -= frames[index].duration;
    index = (index + 1) % frames.length;
  }
  const { x, y, w, h } = frames[index].frame;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(sheet, x, y, w, h, 0, 0, 128, 128);
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
</script>
```

## Phaser 3

Phaser reads the Aseprite JSON Array format directly. Loop the coin, and play the one-shot effects once at the moment they happen:

```js
class EffectsScene extends Phaser.Scene {
  preload() {
    this.load.aseprite('fx', 'effects-sheet.png', 'effects-sheet.json');
  }

  create() {
    this.anims.createFromAseprite('fx');
    const coin = this.add.sprite(160, 120, 'fx').setScale(4);
    coin.texture.setFilter(Phaser.Textures.FilterMode.NEAREST);
    coin.play({ key: 'coin', repeat: -1 });

    // one-shots: play once, then remove the sprite
    this.input.on('pointerdown', (p) => {
      const hit = this.add.sprite(p.x, p.y, 'fx').setScale(4);
      hit.play('flash');
      hit.once('animationcomplete', () => hit.destroy());
    });
  }
}
```

Set `pixelArt: true` in the `Phaser.Game` config so the sprites stay crisp. Other engines read the same JSON through an Aseprite or TexturePacker importer or a short loader of your own. Godot has no built-in reader for it: use an Aseprite import add-on, or build a `SpriteFrames` resource from the frame rects with a script like the one in the courier set's usage notes.

## CSS `steps()` sprite

Each effect starts at column 0 of its own row, so any row animates with pure CSS and no JavaScript. CSS timing is uniform; the unequal per-frame durations in the JSON are for engines.

```html
<div class="fx fx--coin" role="img" aria-label="Spinning coin"></div>
```

```css
.fx {
  width: 32px;
  height: 32px;
  background-image: url("effects-sheet.png");
  background-repeat: no-repeat;
  background-size: 256px 128px;
  image-rendering: pixelated;
  transform: scale(4);
  transform-origin: top left;
}

.fx--coin    { background-position: 0 0;     animation: fx-6 0.6s steps(6) infinite; }
.fx--sparkle { background-position: 0 -32px; animation: fx-6 0.6s steps(6) infinite; }
.fx--flash   { background-position: 0 -64px; animation: fx-4 0.6s steps(4) infinite; }
.fx--burst   { background-position: 0 -96px; animation: fx-8 1.2s steps(8) infinite; }

@keyframes fx-4 { to { background-position-x: -128px; } }
@keyframes fx-6 { to { background-position-x: -192px; } }
@keyframes fx-8 { to { background-position-x: -256px; } }

@media (prefers-reduced-motion: reduce) {
  .fx { animation: none; }
}
```

## With Pip

The effects use the same `32 x 32` cell, the same palette and the same outline weight as the courier's sheet, so they can be drawn in the same layer and at the same scale. Unlike Pip's frames they are centred in the cell and do not sit on the `y = 31` sole line, so place an effect by its cell centre, not by its bottom edge. The coin fills most of its cell, so as an in-world pickup next to Pip draw it at half his scale (1x when Pip is drawn at 2x); the frames stay on whole pixels that way. A few pairings that work: the `sparkle` on a picked-up letter, the `coin` for a collected stamp, the `flash` at the courier's `hurt` frame, the `burst` when a delivery lands.

## Credits and method

The frames were drawn from written shape rules (an ellipse stack for the coin, polygon stars for the sparkle and the flash, a seeded scatter for the confetti), snapped to the 15-colour palette, outlined in Deep Ink and rendered at exact pixels with `sharp`: RGBA8888, nearest-neighbour 4x upscaling and no anti-aliasing. The animated preview was captured frame by frame in Chromium from `effects-sheet.png` and `effects-sheet.json` at 25 FPS (60 frames, an exact 2.4s loop) and encoded with `ffmpeg` (`palettegen` and `paletteuse` with `dither=none` for `preview.gif`, `libvpx-vp9` for `preview.webm`). No photograph and no person is shown, and no third-party artwork is included.
