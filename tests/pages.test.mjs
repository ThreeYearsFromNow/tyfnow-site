// Rules every built page must meet. Run after `npm run build`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { htmlFiles, read, rel, text, all } from './helpers.mjs';

const pages = htmlFiles();
const titles = new Map();

test('there are built pages', () => assert.ok(pages.length > 0));

for (const file of pages) {
  const html = read(file);
  const page = rel(file);

  test(`${page}: language is en-GB`, () => assert.match(html, /<html lang="en-GB"/));

  test(`${page}: exactly one h1`, () => assert.equal(all(html, /<h1[\s>]/g).length, 1));

  test(`${page}: has a title, description and canonical`, () => {
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    assert.ok(title, 'missing <title>');
    assert.match(html, /<meta name="description" content="[^"]{50,170}">/, 'description missing or not 50–170 characters');
    if (!page.includes('404')) assert.match(html, /<link rel="canonical" href="https:\/\/www\.threeyearsfromnow\.com[^"]*">/);
    if (!page.includes('404')) {
      assert.ok(!titles.has(title), `title also used on ${titles.get(title)}`);
      titles.set(title, page);
    }
  });

  test(`${page}: no inline scripts or styles (the content security policy blocks them)`, () => {
    for (const [tag] of all(html, /<script(?![^>]*\bsrc=)(?![^>]*application\/ld\+json)[^>]*>/g)) assert.fail(`inline script: ${tag}`);
    assert.ok(!/<style[\s>]/.test(html), 'inline <style> block');
    assert.ok(!/\sstyle="/.test(html), 'inline style attribute');
  });

  test(`${page}: headlines never end with a full stop`, () => {
    // Exception (CLAUDE.md): the homepage hero h1 is two full sentences.
    for (const [, inner] of all(html, /<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/g)) {
      if (/^\/?index\.html$/.test(page) && /^Operate like a lean business\./.test(text(inner))) continue;
      assert.ok(!text(inner).endsWith('.'), `headline ends with a full stop: "${text(inner)}"`);
    }
  });

  test(`${page}: no placeholder copy`, () => {
    assert.ok(!/lorem ipsum|\[IMAGE\]|\[VIDEO|TODO|TBC\b/i.test(text(html)), 'placeholder text found');
  });

  test(`${page}: every image has alt text`, () => {
    for (const [tag] of all(html, /<img\b[^>]*>/g)) assert.match(tag, /\balt="[^"]*"/, `img without alt: ${tag}`);
  });

  test(`${page}: no named agencies or contractors, no American Express`, () => {
    const banned = /\b(Krow|McCann|Nick Hastings|Tim Robertson|Simon Neal|Phillip Nuveen|Zach Caldwell|Joseph Mangat|Daniel Yim|DOOB|American Express|Amex)\b/i;
    assert.ok(!banned.test(text(html)), `banned name found: ${text(html).match(banned)?.[0]}`);
  });
}
