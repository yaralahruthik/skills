import type { APIRoute } from "astro";
import { site } from "../site";

// Crawlers are always let in. Pages that must stay out of search say so with a
// noindex tag, and a crawler has to read the page to see it.
export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL("/sitemap-index.xml", site.url).href}\n`);
