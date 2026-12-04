# Exporting Reels to 1080 x 1920 MP4 (30 fps)

Every reel in `index.html` is driven deterministically by `window.renderAt(reelId, seconds)`. Passing `?export=<reelId>` mounts only that reel borderless at `(0, 0)` in its logical `540 x 960` canvas. Capturing with Playwright at `deviceScaleFactor: 2` produces exact `1080 x 1920` PNG frames ready for `ffmpeg`.

Available reel IDs and frame counts at 30 fps:

| Reel ID | Title | Duration | Frames (`0 .. N-1`) |
|---|---|---|---|
| `reel-drop` | 01 · Product teaser (Batch 14) | 12.0s | 360 |
| `reel-tip` | 02 · Kinetic type tip (3 Tests) | 10.0s | 300 |
| `reel-process` | 03 · Before & after (Wet Clay to Cone 9) | 14.0s | 420 |

## Step 1. Capture PNG frames with Playwright

Save this script as `render-reel.mjs` and run it with `node render-reel.mjs reel-drop` (requires `playwright` installed in your project):

```js
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const reelId = process.argv[2] ?? "reel-drop";
const fps = 30;
const outDir = resolve("frames", reelId);
mkdirSync(outDir, { recursive: true });

const pageUrl = `${pathToFileURL(resolve("index.html")).href}?export=${encodeURIComponent(reelId)}`;

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 540, height: 960 },
  deviceScaleFactor: 2,
});

await page.goto(pageUrl, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);

const totalFrames = await page.evaluate((id) => window.REELS[id].totalFrames, reelId);

for (let f = 0; f < totalFrames; f++) {
  await page.evaluate(([id, sec]) => window.renderAt(id, sec), [reelId, f / fps]);
  const filename = `frame_${String(f).padStart(4, "0")}.png`;
  await page.screenshot({ path: resolve(outDir, filename) });
}

await browser.close();
console.log(`Captured ${totalFrames} frames (1080x1920) to ${outDir}`);
```

## Step 2. Encode to MP4 with ffmpeg

Run `ffmpeg` on the captured frame sequence to produce a standard social-ready H.264 MP4 (`yuv420p` for full iOS, Android, Instagram Reels, and TikTok compatibility):

```sh
ffmpeg -y -framerate 30 -i frames/reel-drop/frame_%04d.png \
  -c:v libx264 -pix_fmt yuv420p -crf 18 -movflags +faststart \
  reel-drop-1080x1920.mp4
```

Verify the encoded stream dimensions and frame rate with `ffprobe`:

```sh
ffprobe -v error -select_streams v:0 \
  -show_entries stream=width,height,r_frame_rate,nb_frames,pix_fmt \
  -of default=noprint_wrappers=1 reel-drop-1080x1920.mp4
```

Expected output for `reel-drop`:

```text
width=1080
height=1920
pix_fmt=yuv420p
r_frame_rate=30/1
nb_frames=360
```
