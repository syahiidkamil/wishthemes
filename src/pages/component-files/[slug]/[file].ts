import type { APIRoute, GetStaticPaths } from "astro";
import { bundleFilePaths, serveFile } from "../../../lib/bundleFiles";

// Every file of a published component, served as-is under
// /component-files/<slug>/<file> (index.html, component.md, ...).
export const getStaticPaths = (() => bundleFilePaths("components")) satisfies GetStaticPaths;
export const GET: APIRoute = serveFile as APIRoute;
