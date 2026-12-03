import type { APIRoute, GetStaticPaths } from "astro";
import { bundleFilePaths, serveFile } from "../../../lib/bundleFiles";

// Every file of a published asset set, served as-is under
// /asset-files/<slug>/<file> (the SVGs and usage.md).
export const getStaticPaths = (() => bundleFilePaths("assets")) satisfies GetStaticPaths;
export const GET: APIRoute = serveFile as APIRoute;
