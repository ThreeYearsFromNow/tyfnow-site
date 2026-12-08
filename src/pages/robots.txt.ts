import type { APIRoute } from 'astro';
import site from '../content/site.json';
import { isIndexable } from '../lib/indexing.mjs';

// Search and AI crawlers are welcome on the live site. Previews and anything
// before launch are closed to all crawlers.
export const GET: APIRoute = () => {
  const body = isIndexable()
    ? `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap-index.xml\n`
    : `User-agent: *\nDisallow: /\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
