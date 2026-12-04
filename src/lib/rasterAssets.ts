import { readFile } from "node:fs/promises";
import { basename, extname, resolve } from "node:path";
import sharp from "sharp";
import { bundleDir } from "./bundleFiles";
import { formatOf } from "./assetFormats";

// Reads a raster asset set for its detail page: each image's pixel size (the
// stage shows sprites at 1x and scales them by whole numbers), and each JSON
// frame map, so a sprite sheet can play in the page. A malformed map fails the
// build here, the way an SVG without a viewBox does in svgAssets.ts.

export interface ImageFile {
  name: string;
  format: string;
  /** Pixel size; for an animated GIF, the size of one frame. */
  width: number;
  height: number;
  /** More than one frame (an animated GIF or WebP). */
  animated: boolean;
}

/** One frame of a sprite sheet, in sheet pixels, ready for the player. */
export interface Frame {
  /** Where the frame sits on the sheet. */
  x: number;
  y: number;
  w: number;
  h: number;
  /** Where the trimmed frame sits inside its untrimmed box. */
  offsetX: number;
  offsetY: number;
  /** The untrimmed box (equals w and h when the exporter did not trim). */
  sourceW: number;
  sourceH: number;
  /** Milliseconds this frame stays on screen. */
  duration: number;
}

export interface FrameMap {
  /** The JSON file's name. */
  name: string;
  /** The sheet it describes: meta.image, else the JSON's own base name. */
  image: string;
  frames: Frame[];
}

/** Aseprite's default when a frame has no duration (100 ms, 10 fps). */
const DEFAULT_FRAME_MS = 100;

export async function readImageFiles(slug: string, names: string[]): Promise<ImageFile[]> {
  return Promise.all(
    names.map(async (name) => {
      const meta = await sharp(resolve(bundleDir("assets", slug), name)).metadata();
      const width = meta.width ?? 0;
      const height = meta.pageHeight ?? meta.height ?? 0;
      if (!(width > 0 && height > 0)) throw new Error(`${slug}/${name}: could not read its pixel size`);
      return { name, format: formatOf(name), width, height, animated: (meta.pages ?? 1) > 1 };
    })
  );
}

const isNum = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
const isRect = (r: any, wh: boolean) =>
  r && typeof r === "object" && isNum(r.w) && isNum(r.h) && r.w > 0 && r.h > 0 && (wh || (isNum(r.x) && isNum(r.y)));

/**
 * One exporter frame record -> Frame. Aseprite and TexturePacker both write
 * `frame: { x, y, w, h }`, optional `trimmed` / `spriteSourceSize` /
 * `sourceSize`, and Aseprite adds `duration`.
 */
function toFrame(raw: any, where: string): Frame {
  if (!isRect(raw?.frame, false)) throw new Error(`${where}: needs frame { x, y, w, h }`);
  if (raw.rotated === true) {
    throw new Error(`${where}: rotated frames are not supported; export the sheet without rotation`);
  }
  const { x, y, w, h } = raw.frame;
  const trimmed = raw.trimmed === true && isRect(raw.spriteSourceSize, false) && isRect(raw.sourceSize, true);
  const duration = raw.duration === undefined ? DEFAULT_FRAME_MS : raw.duration;
  if (!isNum(duration) || duration <= 0) throw new Error(`${where}: duration must be a positive number of ms`);
  return {
    x,
    y,
    w,
    h,
    offsetX: trimmed ? raw.spriteSourceSize.x : 0,
    offsetY: trimmed ? raw.spriteSourceSize.y : 0,
    sourceW: trimmed ? raw.sourceSize.w : w,
    sourceH: trimmed ? raw.sourceSize.h : h,
    duration,
  };
}

/**
 * Parses the set's JSON frame maps. `frames` may be a hash keyed by frame
 * name (Aseprite's and TexturePacker's "hash" export, played in key order)
 * or an array (their "array" export). Every frame must lie on its sheet.
 */
export async function readFrameMaps(slug: string, names: string[], images: ImageFile[]): Promise<FrameMap[]> {
  return Promise.all(
    names.map(async (name) => {
      const where = `${slug}/${name}`;
      let data: any;
      try {
        data = JSON.parse(await readFile(resolve(bundleDir("assets", slug), name), "utf8"));
      } catch (err) {
        throw new Error(`${where} is not valid JSON: ${(err as Error).message}`);
      }
      const raw = Array.isArray(data?.frames)
        ? data.frames
        : data?.frames && typeof data.frames === "object"
          ? Object.values(data.frames)
          : undefined;
      if (!raw?.length) {
        throw new Error(`${where} needs a non-empty "frames" (the Aseprite / TexturePacker frame map shape)`);
      }
      const image =
        typeof data.meta?.image === "string" && data.meta.image
          ? basename(data.meta.image)
          : basename(name, extname(name)) + ".png";
      const sheet = images.find((i) => i.name === image);
      if (!sheet) throw new Error(`${where}: meta.image "${image}" is not one of the set's image files`);
      const frames = raw.map((f: unknown, i: number) => toFrame(f, `${where} frame ${i}`));
      frames.forEach((f: Frame, i: number) => {
        if (f.x < 0 || f.y < 0 || f.x + f.w > sheet.width || f.y + f.h > sheet.height) {
          throw new Error(`${where} frame ${i} lies outside ${image} (${sheet.width}x${sheet.height})`);
        }
      });
      return { name, image, frames };
    })
  );
}
