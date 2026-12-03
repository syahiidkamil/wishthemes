import type { APIRoute, GetStaticPaths } from "astro";
import { bundleFilePaths, serveFile } from "../../../lib/bundleFiles";

// Every file of a published theme bundle, served as-is under
// /theme-files/<slug>/<file> (index.html, components.html, design.md, ...).
export const getStaticPaths = (() => bundleFilePaths("themes")) satisfies GetStaticPaths;
export const GET: APIRoute = serveFile as APIRoute;
