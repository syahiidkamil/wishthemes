import type { APIRoute, GetStaticPaths } from "astro";
import { bundleZipPaths, serveZip } from "../../../lib/bundleFiles";

// The whole component folder as one download: /component-files/<slug>/bundle.zip.
export const getStaticPaths = (() => bundleZipPaths("components")) satisfies GetStaticPaths;
export const GET: APIRoute = serveZip as APIRoute;
