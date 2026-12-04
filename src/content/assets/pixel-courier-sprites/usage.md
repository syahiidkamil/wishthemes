Pip the Dispatch Courier is an original 32x32 pixel-art platformer character: a rooftop messenger in a peaked navy cap with a brass pin, a trailing postbox-red scarf, a waxed ochre rain coat, and a stuffed leather mail satchel holding wax-sealed letters. Every grounded frame shares an exact foot sole baseline on row `y = 31` (the bottom pixel of the 32x32 cell), so switching animations never pops vertically on a tilemap. Light comes consistently from the top-left, with 1-frame-lagged secondary motion on the satchel and flowing cloth motion on the scarf.

## Files

| File | Dimensions | Size | Role |
|---|---|---|---|
| `courier-sheet.png` | `256 x 160` | 3.3 KB | 1x transparent sprite sheet (8 columns x 5 rows of 32x32 cells). Use in game engines and CSS. |
| `courier-sheet.json` | 24 frames | 9.9 KB | Aseprite JSON Array frame map with `frames` rects, per-frame `duration` (ms), and `meta.frameTags`. |
| `courier-sheet-4x.png` | `1024 x 640` | 11.9 KB | Nearest-neighbour 4x transparent sheet for previews, documentation, and high-DPI showcase embeds. |
| `preview.gif` | `800 x 244` | 158.8 KB | Seamless 2.4s loop showing all five animations side by side at 4x scale. |
| `preview.webm` | `800 x 244` | 40.9 KB | VP9 WebM twin of `preview.gif` for lightweight web playback. |

## Animations

Each animation occupies its own row on the 8 x 5 grid, starting at column 0 (`x = 0`), so both engine frame tags and CSS `steps()` strips work cleanly.

| Tag | Row | Frames | Frame indices | Durations (ms) | Notes |
|---|---|---|---|---|---|
| `idle` | 0 (`y = 0`) | 4 | `0..3` | `220, 180, 220, 180` | 1px breathing dip, sub-pixel coat and cap highlight shift, 1-frame-lagged satchel settle, gentle scarf sway. |
| `run` | 1 (`y = 32`) | 8 | `4..11` | `80, 70, 80, 70, 80, 70, 80, 70` | Full bipedal sprint cycle (contact, squash, passing, airborne lift for both legs) with streaming scarf wave and bouncing satchel. |
| `jump` | 2 (`y = 64`) | 4 | `12..15` | `120, 140, 120, 220` | Rise, tucked apex, fall with upward-streaming scarf and lifted cap, and compressed landing squash. |
| `hurt` | 3 (`y = 96`) | 2 | `16..17` | `140, 260` | Sharp backward recoil with wince and coral impact burst, followed by braced stagger recovery. |
| `toss` | 4 (`y = 128`) | 6 | `18..23` | `100, 100, 70, 90, 100, 140` | Signature parcel toss: reach into satchel, draw wax-sealed envelope, whip throw with curved smear arc, release, follow-through, settle. |

## Palette (15 colours)

One limited hue-shifted palette of 15 opaque colours plus transparency. Shadows shift cool toward indigo-plum; highlights shift warm toward cream.

| Hex | Name | Role |
|---|---|---|
| `#181425` | Deep Ink | Outer silhouette outline and eyes |
| `#2a2c44` | Night Slate | Trousers shadow, cap visor underside |
| `#3b4b6b` | Courier Navy | Peaked cap body, trousers midtone |
| `#5f7ea1` | Sky Steel | Cap crown and visor top-left highlight |
| `#5c2829` | Oxblood Shadow | Scarf underside, dark mouth accent |
| `#a83234` | Postbox Red | Scarf body, cap piping, letter wax seal |
| `#e05a47` | Signal Coral | Scarf highlight, hurt impact burst |
| `#6e3c24` | Saddle Shadow | Satchel and boot shadow, strap, interior creases |
| `#a65f32` | Tanned Leather | Satchel body, boots, chestnut hair |
| `#d48c46` | Brass Ochre | Coat shadow, leather highlight, warm smear inner edge |
| `#edb95e` | Sunlit Coat | Waxed rain coat midtone, brass badge |
| `#f7e29c` | Warm Cream | Coat top-left highlight, buckle glint, smear glow |
| `#c48b6e` | Skin Shadow | Cheek shadow, rear hand |
| `#f0be99` | Skin Light | Lit face, front hand |
| `#f5f2e8` | Envelope Paper | Dispatch envelope, luminous smear leading edge |

## Plain HTML5 Canvas

Load `courier-sheet.png` and `courier-sheet.json`, disable image smoothing, and step through the selected tag's frame durations:

```html
<canvas id="courier" width="128" height="128"></canvas>
<script type="module">
const canvas = document.getElementById('courier');
const ctx = canvas.getContext('2d');
ctx.imageSmoothingEnabled = false;

const [sheet, data] = await Promise.all([
  new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = 'courier-sheet.png';
  }),
  fetch('courier-sheet.json').then((r) => r.json()),
]);

const tag = data.meta.frameTags.find((t) => t.name === 'run');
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

## Phaser 3 (JSON plus sheet)

Phaser 3 reads the Aseprite JSON Array format directly with `load.aseprite()` and `anims.createFromAseprite()`:

```js
class CourierScene extends Phaser.Scene {
  preload() {
    this.load.aseprite('courier', 'courier-sheet.png', 'courier-sheet.json');
  }

  create() {
    this.anims.createFromAseprite('courier');

    const pip = this.add.sprite(240, 180, 'courier');
    pip.setScale(4);
    pip.texture.setFilter(Phaser.Textures.FilterMode.NEAREST);
    pip.play({ key: 'run', repeat: -1 });
  }
}
```

Set `pixelArt: true` in your `Phaser.Game` config so sprites stay crisp across camera movement and scaling.

## Godot 4 (JSON plus sheet)

Load `courier-sheet.png` and `courier-sheet.json` into a `SpriteFrames` resource in GDScript (using nearest-neighbour texture filtering on your `AnimatedSprite2D`):

```gdscript
extends AnimatedSprite2D

func _ready() -> void:
	texture_filter = CanvasItem.TEXTURE_FILTER_NEAREST
	sprite_frames = _load_aseprite_json(
		"res://assets/courier-sheet.png",
		"res://assets/courier-sheet.json"
	)
	play("run")

func _load_aseprite_json(sheet_path: String, json_path: String) -> SpriteFrames:
	var tex: Texture2D = load(sheet_path)
	var data: Dictionary = JSON.parse_string(FileAccess.get_file_as_string(json_path))
	var frames_list: Array = data["frames"]
	var sf := SpriteFrames.new()
	sf.remove_animation("default")

	for tag in data["meta"]["frameTags"]:
		var anim_name: String = tag["name"]
		sf.add_animation(anim_name)
		sf.set_animation_speed(anim_name, 10.0)
		sf.set_animation_loop(anim_name, anim_name in ["idle", "run"])
		for i in range(int(tag["from"]), int(tag["to"]) + 1):
			var entry: Dictionary = frames_list[i]
			var rect: Dictionary = entry["frame"]
			var atlas := AtlasTexture.new()
			atlas.atlas = tex
			atlas.region = Rect2(rect["x"], rect["y"], rect["w"], rect["h"])
			# Relative duration against 100ms base (10 FPS)
			var rel_dur := float(entry["duration"]) / 100.0
			sf.add_frame(anim_name, atlas, rel_dur)

	return sf
```

## CSS `steps()` sprite

Because each animation starts at column 0 on its own row, you can animate any row with pure CSS `steps()` and zero JavaScript. Scale cleanly with `transform: scale(4)` and `image-rendering: pixelated`:

```html
<div class="courier courier--run" role="img" aria-label="Pixel-art courier running"></div>
```

```css
.courier {
  width: 32px;
  height: 32px;
  background-image: url("courier-sheet.png");
  background-repeat: no-repeat;
  background-size: 256px 160px;
  image-rendering: pixelated;
  transform: scale(4);
  transform-origin: top left;
}

.courier--idle {
  background-position: 0 0;
  animation: courier-4 0.8s steps(4) infinite;
}

.courier--run {
  background-position: 0 -32px;
  animation: courier-8 0.6s steps(8) infinite;
}

.courier--jump {
  background-position: 0 -64px;
  animation: courier-4 0.6s steps(4) infinite;
}

.courier--hurt {
  background-position: 0 -96px;
  animation: courier-2 0.4s steps(2) infinite;
}

.courier--toss {
  background-position: 0 -128px;
  animation: courier-6 0.6s steps(6) infinite;
}

@keyframes courier-2 { to { background-position-x: -64px; } }
@keyframes courier-4 { to { background-position-x: -128px; } }
@keyframes courier-6 { to { background-position-x: -192px; } }
@keyframes courier-8 { to { background-position-x: -256px; } }

@media (prefers-reduced-motion: reduce) {
  .courier { animation: none; }
}
```

## Method

Every frame was drawn in code as an explicit 32x32 pixel grid mapped strictly to the 15-colour palette, then rendered at exact pixels with `sharp` (RGBA8888, nearest-neighbour 4x upscaling, zero anti-aliasing). No generated images or external prompts were used; the full generator script is kept in the lane scratch directory so any frame can be edited pixel by pixel and re-rendered deterministically. The animated preview was captured frame by frame in Playwright directly from `courier-sheet.png` and `courier-sheet.json` at 25 FPS (60 frames, exact 2.4s loop) and encoded with `ffmpeg` (`palettegen` + `paletteuse` with `dither=none` for `preview.gif`, and `libvpx-vp9` for `preview.webm`).

## Design notes and references

| Source | The one pattern taken | How this set changes it |
|---|---|---|
| Pixel Adventure by Pixel Frog (`https://pixelfrog-assets.itch.io/pixel-adventure-1`) | Deep indigo-dark outer silhouette outline and top-left key light for readability across light and dark tile backgrounds | Uses a human-proportioned courier with peaked cap, trailing scarf, and leather satchel instead of mascot creatures, with tinted interior creases |
| Slynyrd Pixelblog #8: Intro to Animation (`https://www.slynyrd.com/blog/2018/8/19/pixelblog-8-intro-to-animation`) | 4-frame idle combining subtle 1px breathing with out-of-phase secondary cloth motion | Pairs 1-frame-lagged satchel settle with a 4-phase scarf breeze and sub-pixel highlight shifts on coat and cap |
| Saint11 Pixel Art Tutorials (`https://saint11.art/blog/pixel-art-tutorials/`) | Variable millisecond frame durations and a bright curved smear arc on the active release frame followed by settle frames | Applies the smear-and-settle cadence to a 6-frame parcel-toss dispatch action with warm ochre inner backing so the smear reads on light and dark grounds |
| GrafxKid Sprite Pack 2 (`https://grafxkid.itch.io/sprite-pack-2`) and Sweetie 16 (`https://lospec.com/palette-list/sweetie-16`) | Hue-shifted ramps and clean pixel clusters free of noisy orphan pixels | Builds an original 15-colour maritime-postal palette around courier navy, waxed ochre, saddle leather, and postbox red |
| Endesga 16 Palette (`https://lospec.com/palette-list/endesga-16`) | Bridged 5-step warm earth ramp sharing shadow, leather, ochre, and highlight swatches | Pairs the bridged leather-to-coat ramp with separate 3-step navy and postbox-red ramps |
| A platformer in the forest by Buch (`https://opengameart.org/content/a-platformer-in-the-forest`) | Distinct 4-stage jump breakdown (rise, apex, fall, land) and punchy recoil hurt frames | Expands to 32x32 with fluttering scarf wind physics on fall, expressive eyes, and an 8-frame sprint cycle |
| Kenney Pixel Platformer (`https://kenney.nl/assets/pixel-platformer`) | Strict shared ground-contact baseline across grounded frames | Locks every grounded boot sole to row `y = 31` and lays each animation on its own horizontal row for CSS `steps()` |
