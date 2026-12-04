Twelve isometric 3D studio objects from a small product team's working world: a laptop open to a code editor, a three-bay tabletop server rack, a sprint kanban board, a ceramic coffee mug on a coaster, a flip desk calendar, an architectural padlock, a four-bar chart block, a pair of speech bubbles, a tabbed project folder, a fluted terracotta desk plant, an over-ear call headset on its stand, and a sealed shipping parcel. Made for product landing pages, feature grids, onboarding cards and documentation headers.

## Files

Every object ships as a transparent PNG in three square sizes (`512`, `256` and `128` px), plus a `1600 x 1200` overview sheet (`preview.png`).

| Object | 512 px | 256 px | 128 px | Use it at |
|---|---|---|---|---|
| `laptop` | `laptop-512.png` (103.7 KB) | `laptop-256.png` (41.2 KB) | `laptop-128.png` (15.6 KB) | 64 to 256 px wide |
| `server-rack` | `server-rack-512.png` (73.7 KB) | `server-rack-256.png` (29.0 KB) | `server-rack-128.png` (11.8 KB) | 64 to 256 px wide |
| `kanban-board` | `kanban-board-512.png` (89.7 KB) | `kanban-board-256.png` (33.8 KB) | `kanban-board-128.png` (13.5 KB) | 64 to 256 px wide |
| `coffee-cup` | `coffee-cup-512.png` (96.2 KB) | `coffee-cup-256.png` (37.9 KB) | `coffee-cup-128.png` (14.7 KB) | 64 to 256 px wide |
| `calendar` | `calendar-512.png` (75.3 KB) | `calendar-256.png` (29.3 KB) | `calendar-128.png` (12.2 KB) | 64 to 256 px wide |
| `padlock` | `padlock-512.png` (80.3 KB) | `padlock-256.png` (30.2 KB) | `padlock-128.png` (11.6 KB) | 64 to 256 px wide |
| `chart-block` | `chart-block-512.png` (68.4 KB) | `chart-block-256.png` (27.1 KB) | `chart-block-128.png` (11.2 KB) | 64 to 256 px wide |
| `chat-bubble` | `chat-bubble-512.png` (77.1 KB) | `chat-bubble-256.png` (31.0 KB) | `chat-bubble-128.png` (12.1 KB) | 64 to 256 px wide |
| `folder` | `folder-512.png` (62.7 KB) | `folder-256.png` (25.5 KB) | `folder-128.png` (10.6 KB) | 64 to 256 px wide |
| `desk-plant` | `desk-plant-512.png` (106.3 KB) | `desk-plant-256.png` (39.0 KB) | `desk-plant-128.png` (14.0 KB) | 64 to 256 px wide |
| `headset` | `headset-512.png` (107.6 KB) | `headset-256.png` (41.1 KB) | `headset-128.png` (15.6 KB) | 64 to 256 px wide |
| `package` | `package-512.png` (55.9 KB) | `package-256.png` (22.4 KB) | `package-128.png` (9.5 KB) | 64 to 256 px wide |
| Overview sheet | `preview.png` (`1600 x 1200`, 366.5 KB) | | | Catalog preview |

## Camera, lighting and material

All twelve objects share one calibrated 3D studio rig so they sit side by side without drift:

- **Camera:** true isometric orthographic projection (`45 deg` azimuth, `arctan(1 / sqrt(2))` or `35.264 deg` elevation). Equal foreshortening along all three axes keeps keyboards, mug openings, parcel seams and top vents legible.
- **Lighting:** one warm studio directional key light (`#FFF7EC`) from upper-left-front, one cool directional fill light (`#D8E6F7`) from lower-right-back, and a soft neutral studio softbox environment map for bevel highlights.
- **Contact shadow:** one feathered multi-pass Gaussian contact shadow generated directly from each object's resting footprint on `y = 0`, baked cleanly into the PNG alpha channel.
- **Material language:** matte architectural clay and smooth satin polymer with subtle procedural micro-grain, paired with brushed graphite metal on hardware rings, stand posts and the padlock shackle.

## Colours

All twelve objects are built from six colours so the set holds together on warm light, neutral white and dark slate UI surfaces:

| Name | Hex | Role |
|---|---|---|
| Alabaster Clay | `#F4F1EB` | Primary light shells, ceramic mug, calendar pages, laptop unibody, shipping labels and headset housing. |
| Warm Sand | `#CFC0AA` | Structural backing, coasters, kraft parcel, folder shell, easel board and date tiles. |
| Deep Slate | `#333B49` | Technical dark surfaces: editor screen, keyboard tray, server core, padlock casing, headset cushions and barcode bars. |
| Cool Graphite | `#6D7788` | Mid-tone hardware details, drive bays, keycaps, metallic binding rings and padlock shackle. |
| Studio Sage | `#568A72` | Calm secondary colour for botanical foliage, reply bubble, done cards, folder divider and active server LEDs. |
| Kiln Terracotta | `#D85A3A` | The one focal accent: terracotta pot, calendar header, active sprint card, peak chart bar, priority seal and acoustic ring. |

## As an image

Use `srcset` so standard displays load the smallest sharp size and high-DPI displays pull the 2x or 3x PNG:

```html
<img
  src="/img/laptop-128.png"
  srcset="/img/laptop-128.png 128w, /img/laptop-256.png 256w, /img/laptop-512.png 512w"
  sizes="128px"
  width="128"
  height="128"
  alt=""
  loading="lazy"
  decoding="async"
>
```

For feature cards up to `256px` wide on retina screens, point `src` at the `-256.png` file and include `-512.png` in `srcset`.

## Accessibility

- Used as decoration beside a card heading that already states the feature, set `alt=""` so screen readers skip the image.
- When an icon carries meaning on its own (for example inside an empty state or diagram), write a plain description of the object:
  - `laptop`: "Open laptop showing a dark code editor"
  - `server-rack`: "Three-bay tabletop server rack with status lights"
  - `kanban-board`: "Angled three-column kanban board on a desk stand"
  - `coffee-cup`: "Ceramic coffee mug with terracotta band on a coaster"
  - `calendar`: "Flip desk calendar on a wedge stand"
  - `padlock`: "Closed charcoal padlock with brushed metal shackle"
  - `chart-block`: "Four stepped chart bars with a rising trend line"
  - `chat-bubble`: "Two overlapping rounded speech bubbles"
  - `folder`: "Standing archival folder with specification sheets inside"
  - `desk-plant`: "Potted green desk plant in a fluted terracotta planter"
  - `headset`: "Over-ear studio call headset with boom mic on a desk stand"
  - `package`: "Taped shipping parcel with barcode label and priority seal"
- None of the icons contain readable text, so they work across any interface language without translation.

## Tips

- All twelve icons are optically framed to the same visual scale inside their square bounds. Give every card in a row the same image width and height and the twelve objects line up cleanly.
- Because the soft contact shadow lives in the alpha channel, each icon drops straight onto off-white (`#FAF9F6`), pure white (`#FFFFFF`) or dark slate (`#1B2028`) surfaces with no box edge.
- Avoid displaying a `-512.png` wider than `320px` on a 2x display or `512px` on a 1x display. For small UI icons under `48px`, use a flat stroke icon instead of a 3D raster.

## Production method

Every file in this set (all 36 individual PNGs and `preview.png`) was modelled and rendered in real 3D using Three.js (`v0.170.0`) inside headless Chromium via Playwright, with no AI image generation. Each object was built from bevelled extrusions, `RoundedBoxGeometry`, `LatheGeometry`, `TubeGeometry` and smooth subdivided parametric leaf meshes, rendered at `1024 x 1024` with a transparent alpha channel and downsampled with Sharp (`lanczos3`) to `512`, `256` and `128` px. No third-party textures or models were used.

## Research references

Six real 3D and isometric icon libraries were captured and studied before designing this set.

| Source | The one pattern taken | How this set changes it |
|---|---|---|
| Isometricon (`https://isometricon.com/`) | Generous tile breathing room paired with a tight, soft ground contact shadow directly beneath each object | Locks all twelve objects to one product-team world, one orthographic camera and one six-colour palette instead of mixed prompt styles |
| 3dicons (`https://3dicons.co/explore`) | Chunky bevelled geometry on every corner so edges catch light cleanly and stay legible at 128 px | Uses one strict isometric angle across every icon instead of mixed tilts, matte clay instead of glossy rainbow plastic, and desk objects instead of startup cliches |
| Thiings (`https://www.thiings.co/things`) | Tactile satin-matte clay shading with warm bounce light and small functional physical accents (binding rings, rounded buttons) | Aligns every object to one shared isometric camera and restrained palette rather than per-icon angles and unrelated colours |
| Icons8 Isometric Color (`https://icons8.com/icons/isometric`) | Shared 30-degree isometric ground-plane alignment across rectangular objects so a grid reads as one engineered system | Replaces flat vector-extruded shading and bright primary hues with physically lit bevelled 3D meshes in muted architectural tones |
| Icons8 3D Fluency (`https://icons8.com/icons/3d-fluency`) | Macro-silhouette discipline: each object reads from its two or three largest volumes first so details survive small UI sizes | Uses true isometric 3D projection and grounded shadows instead of front-facing 2.5D tiles and multi-hue saturation |
| Shapefest (`https://www.shapefest.com/`) | Studio softbox material separation between chalky matte clay, satin polymer and brushed dark slate | Applies that physical material restraint to twelve functional workspace objects rather than monochrome geometric primitives |

**Looked at, nothing taken:** `https://wannathis.one/` (packaging and device photo mockups rather than isometric icons), `https://craftwork.design/` (UI kit marketplace home; `/catalog/3d/` returned "Category Not Found"), `https://vertex.im/` (abstract metallic spheres rather than workspace icons), `https://icons8.com/illustrations/style--3d-business` (full-body 3D character scenes), `https://isometric.online/` (parked domain for sale).

**Could not research:** `https://iconscout.com/3d-illustrations` (HTTP 403), `https://wannathis.one/3d-icons` (HTTP 404), `https://www.getillustrations.com/3d-icons` (HTTP 404), `https://www.shapefest.com/packs/isometric-building-blocks` (HTTP 404), `https://wannathis.one/illustrations` (infinite-scroll catalog timed out during full-page capture; skipped).
