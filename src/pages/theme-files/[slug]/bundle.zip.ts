import type { APIRoute, GetStaticPaths } from "astro";
import { bundleZipPaths, serveZip } from "../../../lib/bundleFiles";

// The whole theme folder as one download: /theme-files/<slug>/bundle.zip.
export const getStaticPaths = (() => bundleZipPaths("themes")) satisfies GetStaticPaths;
export const GET: APIRoute = serveZip as APIRoute;
