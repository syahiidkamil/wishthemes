A small isometric studio for a hero: a desk with a monitor, a pile of books and a mug, a swivel chair on a rug, a bookshelf, a floor lamp, a plant and a pouf, all on a tiled floor slab. It is the scene-sized sibling of the Isometric Workspace Objects set and is built the same way: modelled in three.js and rendered in the same corner view, with the same two lights and the same six matte clay colours, as a transparent PNG with no background. The chair is turned toward the monitor and the drawer pedestal is in plain sight. Every object is also its own transparent PNG, and the eleven files stack back into the scene, apart from a few antialiased pixels where objects meet.

## Files

`scene.png` is the whole studio. The eleven object files are cropped tight, each with its own soft contact shadow baked into the alpha channel, and are drawn in the order of the table below. Place each file at the offset shown, on a `1200 x 900` canvas, and you get `scene.png` back.

| File | Pixels | Size | Offset on the canvas (x, y) | Draw order |
|---|---|---|---|---|
| `scene.png` | `1200 x 900` | 269 KB | the whole scene | |
| `scene-600.png` | `600 x 450` | 103 KB | the whole scene at half size, for cards and small heroes | |
| `floor-slab.png` | `746 x 470` | 101 KB | `241, 242` | 1 |
| `rug.png` | `363 x 214` | 14 KB | `348, 371` | 2 |
| `desk.png` | `374 x 313` | 34 KB | `301, 189` | 3 |
| `monitor.png` | `83 x 119` | 8 KB | `366, 191` | 4 |
| `books.png` | `75 x 59` | 6 KB | `473, 213` | 5 |
| `mug.png` | `43 x 53` | 5 KB | `395, 301` | 6 |
| `bookshelf.png` | `206 x 268` | 30 KB | `745, 202` | 7 |
| `chair.png` | `157 x 193` | 24 KB | `432, 329` | 8 |
| `floor-plant.png` | `198 x 225` | 27 KB | `207, 286` | 9 |
| `pouf.png` | `140 x 127` | 16 KB | `582, 527` | 10 |
| `floor-lamp.png` | `109 x 316` | 13 KB | `884, 196` | 11 |

The monitor, books and mug stand on the desk, so they come right after it and before the chair, which is in front of the desk. The shadows are part of each file, so an object keeps its grounding when you move it onto a different floor, a card or a plain page.

## Camera, light and material

All eleven objects share one rig, set up with the angles, lights and colours of the Isometric Workspace Objects, so a laptop, a coffee cup or a headset from that set can sit in this studio:

- **Camera:** true isometric orthographic projection, `45 deg` azimuth and `arctan(1 / sqrt(2))` or `35.264 deg` elevation. The three axes are foreshortened equally, so the drawer fronts, the book spines and the rug border stay legible.
- **Lighting:** one warm directional key light (`#FFF7EC`) from the upper left front, one cool directional fill light (`#D8E6F7`) from the lower right back, and a soft neutral studio softbox environment map for bevel highlights.
- **Material:** matte architectural clay and satin polymer, with brushed graphite metal on legs, stems and the monitor foot. Every box edge is bevelled. Unlike the icons it has no procedural micro-grain.
- **Contact shadow:** one broad soft pool thrown to the lower right plus one tight pass under the footprint, in the dark navy sampled from the shipped icons (`#0B111A`), built from each object's projected floor footprint and baked into the alpha channel. Objects on the desk carry a smaller shadow.
- **Nothing readable:** the monitor shows plain rounded rectangles and the books have no lettering, so the scene works in any interface language.

## Colours

Six colours, the same hexes as the Isometric Workspace Objects, so the two sets mix on one page:

| Name | Hex | Where it appears | On `#F7F7F9` | On `#141418` |
|---|---|---|---|---|
| Alabaster Clay | `#F4F1EB` | desk top, shelf, chair back, mug, lamp shade, slab sides | 1.05:1 | 16.3:1 |
| Warm Sand | `#CFC0AA` | floor tiles, desk pedestal, rug field (lifted a tenth in lightness) | 1.67:1 | 10.3:1 |
| Deep Slate | `#333B49` | monitor, rug border, lamp base, books | 10.5:1 | 1.63:1 |
| Cool Graphite | `#6D7788` | desk legs, chair base, lamp stem, pouf | 4.23:1 | 4.06:1 |
| Studio Sage | `#568A72` | plant leaves, a book, monitor blocks | 3.72:1 | 4.61:1 |
| Kiln Terracotta | `#D85A3A` | the one accent: chair seat, drawer face, pot, lamp rims | 3.61:1 | 4.76:1 |

Measured on the shipped files, the opaque pixels of every object sit within a colour distance of 18 (CIE Lab) of one of these hexes for 82 to 100 percent of their area; the mean distance is 3 to 13. Shading moves the rest.

On a light page the alabaster shapes have almost no edge of their own (1.05:1 against `#F7F7F9`), and what separates them is the baked shadow, the tiles under them and the darker objects around them. On a white page the scene still reads; on a warm or tinted section it reads better.

## As an image

```html
<img
  src="/img/scene.png"
  srcset="/img/scene-600.png 600w, /img/scene.png 1200w"
  sizes="(min-width: 960px) 600px, 90vw"
  width="1200"
  height="900"
  alt="A small studio with a desk, monitor, chair, bookshelf, floor lamp, plant and pouf on a tiled floor"
  loading="lazy"
  decoding="async"
>
```

## As separate layers

Every file is positioned in percent of the canvas, so the stack scales with its container:

```css
.studio { position: relative; aspect-ratio: 4 / 3; max-width: 1200px; }
.studio img { position: absolute; display: block; height: auto; }
```

```html
<div class="studio" role="img" aria-label="A small studio with a desk, monitor, chair, bookshelf, floor lamp, plant and pouf on a tiled floor">
  <img src="floor-slab.png" alt="" style="left:20.083%;top:26.889%;width:62.167%">
  <img src="rug.png" alt="" style="left:29%;top:41.222%;width:30.25%">
  <img src="desk.png" alt="" style="left:25.083%;top:21%;width:31.167%">
  <img src="monitor.png" alt="" style="left:30.5%;top:21.222%;width:6.917%">
  <img src="books.png" alt="" style="left:39.417%;top:23.667%;width:6.25%">
  <img src="mug.png" alt="" style="left:32.917%;top:33.444%;width:3.583%">
  <img src="bookshelf.png" alt="" style="left:62.083%;top:22.444%;width:17.167%">
  <img src="chair.png" alt="" style="left:36%;top:36.556%;width:13.083%">
  <img src="floor-plant.png" alt="" style="left:17.25%;top:31.778%;width:16.5%">
  <img src="pouf.png" alt="" style="left:48.5%;top:58.556%;width:11.667%">
  <img src="floor-lamp.png" alt="" style="left:73.667%;top:21.778%;width:9.083%">
</div>
```

Rendered in Chromium at `1200 x 900`, this stack matches `scene.png` to within 2 levels per channel (premultiplied) in every one of the 1,080,000 pixels. Because the layers are separate you can animate them: lift the chair a few pixels on hover, fade the lamp in, or slide the monitor for a parallax. Leave the slab and rug alone and move only what stands on them.

## Accessibility

- Beside a heading that already names the product, set `alt=""` (or `aria-hidden="true"` on the wrapper).
- When the scene carries meaning on its own, describe it: "A small studio with a desk, monitor, chair, bookshelf, floor lamp, plant and pouf on a tiled floor". On the layered version put `role="img"` and the label on the wrapper and keep the layer images `alt=""`.
- Separate objects used alone: `desk.png` "Plain office desk with a drawer pedestal", `chair.png` "Swivel chair with a terracotta seat", `bookshelf.png` "Low open bookshelf", `floor-lamp.png` "Floor lamp with a drum shade", `floor-plant.png` "Leafy plant in a terracotta pot", `monitor.png` "Desktop monitor", `books.png` "Stack of three books", `mug.png` "Mug with a terracotta band", `rug.png` "Rectangular floor rug", `pouf.png` "Round graphite pouf", `floor-slab.png` "Tiled floor slab".

## Tips

- Show `scene.png` at up to `1200px` wide on a 2x display and up to `600px` on a 1x display; use `scene-600.png` below that. Smaller than about `300px` the monitor and the books lose their detail, so use one object instead.
- The pieces are made to be rearranged. Use `floor-slab.png`, `rug.png` and one or two objects for a smaller scene, or reuse `desk.png`, `chair.png` and `floor-plant.png` as feature-card art.
- The objects match the Isometric Workspace Objects set, so a laptop, a coffee cup or a headset from that set can sit on this desk. Match their scale to the desk (about a quarter of the desk's width for a laptop) and keep the shadow.

## Method

The studio is one three.js (`v0.170.0`) scene driven from headless Chromium through Playwright, with no AI image generation. The slab, tiles, rug, desk, chair seat, bookshelf, books and monitor are built from bevelled `RoundedBoxGeometry`; the pot, lamp base, pouf, chair back and mug from `LatheGeometry`; the leaves from extruded, bent and smoothed outlines; the lamp shade and rims from `CylinderGeometry` and `TorusGeometry`. The monitor's screen is a canvas texture of plain rounded rectangles. Each object was rendered alone through the same camera at `2400 x 1800` with a transparent background and downsampled with `sharp` (`lanczos3`) to `1200 x 900`; the contact shadows were built in code from each object's projected floor footprint, and the layers were composited in painter's order. A render with every object visible differs from the stack in 121 pixels of 1,080,000 by more than 24 levels: 118 of them on object outlines or where two objects meet, and 3 in flat areas. No third-party textures or models were used. No photograph and no person is shown.
