import type { APIRoute, GetStaticPaths } from "astro";
import { bundleZipPaths, serveZip } from "../../../lib/bundleFiles";

// The whole asset folder as one download: /asset-files/<slug>/bundle.zip.
export const getStaticPaths = (() => bundleZipPaths("assets")) satisfies GetStaticPaths;
export const GET: APIRoute = serveZip as APIRoute;
