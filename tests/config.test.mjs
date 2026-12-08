// Headers, redirects and robots live as files. These tests guard them.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { DIST, read } from './helpers.mjs';

const headers = read(`${DIST}_headers`);
const redirects = read(`${DIST}_redirects`);
const pending = new Set(JSON.parse(readFileSync(new URL('./pending-pages.json', import.meta.url))).pages);

test('security headers are set for every path', () => {
  const block = headers.split(/\n(?=\/)/).find((b) => b.startsWith('/*'));
  for (const h of ['Strict-Transport-Security: max-age=', 'Content-Security-Policy:', 'X-Frame-Options: DENY', 'X-Content-Type-Options: nosniff', 'Referrer-Policy:', 'Permissions-Policy:']) {
    assert.ok(block.includes(h), `missing ${h}`);
  }
});

test('content security policy stays strict', () => {
  const csp = headers.match(/Content-Security-Policy: (.+)/)[1];
  assert.ok(!csp.includes("'unsafe-inline'"), 'unsafe-inline is not allowed');
  assert.ok(!csp.includes("'unsafe-eval'"), 'unsafe-eval is not allowed');
  assert.match(csp, /frame-ancestors 'none'/);
});

test('redirects: valid lines, 301 only, no duplicates, targets exist', () => {
  const seen = new Set();
  for (const line of redirects.split('\n').filter((l) => l.trim() && !l.startsWith('#'))) {
    const [from, to, code] = line.trim().split(/\s+/);
    assert.equal(code, '301', `${from} is not a 301`);
    assert.ok(!seen.has(from), `duplicate source ${from}`);
    seen.add(from);
    const target = to === '/' ? `${DIST}index.html` : `${DIST}${to.slice(1)}/index.html`;
    assert.ok(existsSync(target) || pending.has(to), `redirect target ${to} is not a page`);
  }
});

test('robots.txt and noindex agree with the build', () => {
  const robots = read(`${DIST}robots.txt`);
  const home = read(`${DIST}index.html`);
  const closed = robots.includes('Disallow: /\n');
  assert.equal(home.includes('noindex'), closed, 'robots.txt and the robots meta tag disagree');
  assert.equal(read(`${DIST}_headers`).includes('X-Robots-Tag: noindex'), closed, 'X-Robots-Tag and robots.txt disagree');
});

test('sitemap exists', () => assert.ok(existsSync(`${DIST}sitemap-index.xml`)));
