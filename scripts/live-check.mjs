// Weekly check of the live site. Reports only: it never changes anything.
// Checks status of every sitemap URL, security headers, robots.txt, sitemap
// and that structured data parses. Writes a summary for the GitHub run page.
import { appendFileSync, readFileSync } from 'node:fs';

const site = JSON.parse(readFileSync(new URL('../src/content/site.json', import.meta.url)));
const out = [];
const fail = [];
const log = (line) => { out.push(line); console.log(line); };

if (!site.launched) {
  log('Site not launched yet (site.json "launched": false). Nothing to check.');
} else {
  const base = site.url;
  const robots = await (await fetch(`${base}/robots.txt`)).text();
  if (/Disallow: \/\s*$/m.test(robots)) fail.push('robots.txt blocks the whole site');
  if (!robots.includes('Sitemap:')) fail.push('robots.txt has no Sitemap line');

  const index = await (await fetch(`${base}/sitemap-index.xml`)).text();
  const maps = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const urls = [];
  for (const m of maps) urls.push(...[...(await (await fetch(m)).text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((x) => x[1]));
  if (!urls.length) fail.push('sitemap lists no pages');

  const need = ['strict-transport-security', 'content-security-policy', 'x-frame-options', 'x-content-type-options'];
  for (const u of urls) {
    const res = await fetch(u, { redirect: 'manual' });
    if (res.status !== 200) fail.push(`${u} returned ${res.status}`);
    for (const h of need) if (!res.headers.get(h)) fail.push(`${u} missing ${h}`);
    if (res.headers.get('x-robots-tag')?.includes('noindex')) fail.push(`${u} is noindex`);
    const html = await res.text();
    for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      try { JSON.parse(json); } catch { fail.push(`${u} has structured data that does not parse`); }
    }
  }
  log(`Checked ${urls.length} pages on ${base}.`);
}

for (const f of fail) log(`PROBLEM: ${f}`);
if (!fail.length) log('All checks passed.');
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `## Weekly live check\n\n${out.map((l) => `- ${l}`).join('\n')}\n`);
process.exit(fail.length ? 1 : 0);
