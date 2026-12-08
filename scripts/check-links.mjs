// Link check over the built site. Internal links must resolve; external links
// are checked too but only reported (other sites go down without warning).
// Pages still in tests/pending-pages.json are allowed to be missing until built.
import { check } from 'linkinator';
import { readFileSync } from 'node:fs';

const pending = new Set(JSON.parse(readFileSync(new URL('../tests/pending-pages.json', import.meta.url))).pages);
const norm = (u) => '/' + u.replace(/^(\.\/|dist\/|\/)+/, '').replace(/\/?(index\.html)?$/, '');

const result = await check({ path: 'index.html', serverRoot: 'dist', recurse: true, retry: true, timeout: 15000 });
const broken = result.links.filter((l) => l.state === 'BROKEN');
const isExternal = (u) => /^https?:\/\//.test(u);
const internal = broken.filter((l) => !isExternal(l.url) && !pending.has(norm(l.url)));
const external = broken.filter((l) => isExternal(l.url));
for (const l of external) console.warn(`external (report only): ${l.status} ${l.url}`);
for (const l of internal) console.error(`BROKEN: ${l.status} ${l.url} (linked from ${l.parent})`);
console.log(`checked ${result.links.length} links: ${internal.length} broken internal, ${external.length} external not reachable`);
process.exit(internal.length ? 1 : 0);
